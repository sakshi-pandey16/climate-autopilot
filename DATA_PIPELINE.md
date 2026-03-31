# Data Pipeline Design

## Pipeline Overview

```
┌─────────────┐
│   SENSORS   │ → Raw data (1-15 min intervals)
└──────┬──────┘
       │
┌──────▼──────┐
│  INGESTION  │ → MQTT broker, data validation
└──────┬──────┘
       │
┌──────▼──────┐
│ PROCESSING  │ → Cleaning, aggregation, feature engineering
└──────┬──────┘
       │
┌──────▼──────┐
│   STORAGE   │ → TimescaleDB (time-series), S3 (raw)
└──────┬──────┘
       │
┌──────▼──────┐
│  ANALYTICS  │ → ML models, digital twin, dashboards
└─────────────┘
```

## 1. Data Ingestion Layer

### Sensor Data Collection

**MQTT Topics Structure:**
```
campus/{building_id}/{floor}/{room}/{sensor_type}/{metric}

Examples:
campus/building1/floor2/room201/energy/consumption
campus/building1/floor2/room201/temperature/value
campus/building1/floor2/room201/occupancy/count
```

**Message Format (JSON):**
```json
{
  "timestamp": "2024-02-25T10:30:00Z",
  "sensor_id": "temp_b1_f2_r201",
  "value": 23.5,
  "unit": "celsius",
  "quality": 0.98,
  "metadata": {
    "battery": 85,
    "signal_strength": -45
  }
}
```

### Data Validation Rules

```python
class DataValidator:
    def validate(self, message):
        checks = [
            self.check_timestamp_recent(message),  # Within 5 minutes
            self.check_value_range(message),       # Physical limits
            self.check_rate_of_change(message),    # Not too sudden
            self.check_sensor_health(message),     # Battery, signal
            self.check_data_completeness(message)  # All fields present
        ]
        return all(checks)
    
    def check_value_range(self, message):
        ranges = {
            'temperature': (10, 45),  # Celsius
            'humidity': (0, 100),     # Percentage
            'energy': (0, 10000),     # Watts
            'occupancy': (0, 100)     # Count
        }
        sensor_type = message['sensor_id'].split('_')[0]
        min_val, max_val = ranges.get(sensor_type, (None, None))
        return min_val <= message['value'] <= max_val
```

### Ingestion Performance
- Throughput: 10,000 messages/second
- Latency: <100ms (sensor to database)
- Reliability: 99.9% delivery guarantee
- Backpressure: Queue up to 1M messages

## 2. Data Processing Layer

### Stream Processing (Apache Kafka Streams)

```python
class StreamProcessor:
    def process_stream(self, stream):
        return (stream
            .filter(lambda msg: self.validate(msg))
            .map(lambda msg: self.clean(msg))
            .group_by(lambda msg: msg['sensor_id'])
            .window(tumbling_window(minutes=15))
            .aggregate(lambda msgs: self.aggregate(msgs))
            .map(lambda agg: self.engineer_features(agg))
        )
    
    def clean(self, message):
        # Handle missing values
        if message['value'] is None:
            message['value'] = self.interpolate(message['sensor_id'])
        
        # Remove outliers (3-sigma rule)
        if self.is_outlier(message['value'], message['sensor_id']):
            message['value'] = self.median_filter(message['sensor_id'])
        
        return message
    
    def aggregate(self, messages):
        return {
            'mean': np.mean([m['value'] for m in messages]),
            'min': np.min([m['value'] for m in messages]),
            'max': np.max([m['value'] for m in messages]),
            'std': np.std([m['value'] for m in messages]),
            'count': len(messages)
        }
```

### Feature Engineering

```python
class FeatureEngineer:
    def engineer_features(self, data):
        features = {}
        
        # Time-based features
        features['hour'] = data['timestamp'].hour
        features['day_of_week'] = data['timestamp'].dayofweek
        features['is_weekend'] = data['timestamp'].dayofweek >= 5
        features['is_holiday'] = self.check_holiday(data['timestamp'])
        
        # Lag features
        features['lag_1h'] = self.get_lag(data, hours=1)
        features['lag_24h'] = self.get_lag(data, hours=24)
        features['lag_7d'] = self.get_lag(data, days=7)
        
        # Rolling statistics
        features['rolling_mean_24h'] = self.rolling_mean(data, hours=24)
        features['rolling_std_24h'] = self.rolling_std(data, hours=24)
        
        # Derived features
        features['energy_per_occupant'] = data['energy'] / max(data['occupancy'], 1)
        features['thermal_comfort'] = self.calculate_pmv(data['temp'], data['humidity'])
        
        # Cyclical encoding
        features['hour_sin'] = np.sin(2 * np.pi * data['hour'] / 24)
        features['hour_cos'] = np.cos(2 * np.pi * data['hour'] / 24)
        
        return features
```

### Data Quality Monitoring

```python
class DataQualityMonitor:
    def monitor(self, data):
        metrics = {
            'completeness': self.check_completeness(data),
            'accuracy': self.check_accuracy(data),
            'consistency': self.check_consistency(data),
            'timeliness': self.check_timeliness(data),
            'validity': self.check_validity(data)
        }
        
        if any(m < 0.95 for m in metrics.values()):
            self.alert_data_quality_issue(metrics)
        
        return metrics
    
    def check_completeness(self, data):
        expected_count = self.get_expected_count(data['time_range'])
        actual_count = len(data)
        return actual_count / expected_count
```

## 3. Data Storage Layer

### TimescaleDB Schema

```sql
-- Hypertable for time-series data
CREATE TABLE sensor_data (
    time TIMESTAMPTZ NOT NULL,
    sensor_id TEXT NOT NULL,
    value DOUBLE PRECISION,
    unit TEXT,
    quality DOUBLE PRECISION,
    metadata JSONB
);

SELECT create_hypertable('sensor_data', 'time');

-- Indexes for fast queries
CREATE INDEX idx_sensor_id ON sensor_data (sensor_id, time DESC);
CREATE INDEX idx_time ON sensor_data (time DESC);

-- Continuous aggregates for pre-computed rollups
CREATE MATERIALIZED VIEW sensor_data_hourly
WITH (timescaledb.continuous) AS
SELECT
    time_bucket('1 hour', time) AS hour,
    sensor_id,
    AVG(value) as avg_value,
    MIN(value) as min_value,
    MAX(value) as max_value,
    STDDEV(value) as std_value
FROM sensor_data
GROUP BY hour, sensor_id;

-- Retention policy (keep raw data for 90 days)
SELECT add_retention_policy('sensor_data', INTERVAL '90 days');

-- Compression (compress data older than 7 days)
ALTER TABLE sensor_data SET (
    timescaledb.compress,
    timescaledb.compress_segmentby = 'sensor_id'
);
SELECT add_compression_policy('sensor_data', INTERVAL '7 days');
```

### Data Lake (S3)

```
s3://campus-climate-data/
├── raw/
│   ├── year=2024/
│   │   ├── month=02/
│   │   │   ├── day=25/
│   │   │   │   ├── building1_sensors.parquet
│   │   │   │   └── building2_sensors.parquet
├── processed/
│   ├── features/
│   │   └── energy_features_2024-02.parquet
│   └── aggregates/
│       └── daily_summary_2024-02.parquet
└── models/
    ├── energy_forecaster_v1.pkl
    └── hvac_agent_v2.pkl
```

### Storage Optimization

```python
# Parquet with compression
df.to_parquet(
    's3://bucket/path/data.parquet',
    compression='snappy',
    partition_cols=['year', 'month', 'day']
)

# Result: 10x compression vs CSV
# 1GB CSV → 100MB Parquet
```

## 4. Data Access Layer

### Query API

```python
class DataAccessLayer:
    def get_energy_consumption(self, building_id, start_time, end_time):
        query = """
        SELECT time, AVG(value) as energy
        FROM sensor_data
        WHERE sensor_id LIKE %s
          AND time BETWEEN %s AND %s
        GROUP BY time_bucket('15 minutes', time)
        ORDER BY time
        """
        return self.db.execute(query, (f'energy_{building_id}%', start_time, end_time))
    
    def get_occupancy_pattern(self, room_id, day_of_week):
        query = """
        SELECT
            EXTRACT(HOUR FROM time) as hour,
            AVG(value) as avg_occupancy
        FROM sensor_data
        WHERE sensor_id = %s
          AND EXTRACT(DOW FROM time) = %s
        GROUP BY hour
        ORDER BY hour
        """
        return self.db.execute(query, (f'occupancy_{room_id}', day_of_week))
```

### Caching Strategy

```python
class CacheManager:
    def __init__(self):
        self.redis = Redis(host='localhost', port=6379)
        self.ttl = {
            'real_time': 60,      # 1 minute
            'hourly': 3600,       # 1 hour
            'daily': 86400        # 1 day
        }
    
    def get_cached(self, key, query_func, cache_type='hourly'):
        cached = self.redis.get(key)
        if cached:
            return json.loads(cached)
        
        result = query_func()
        self.redis.setex(key, self.ttl[cache_type], json.dumps(result))
        return result
```

## 5. Data Governance

### Privacy & Compliance

```python
class PrivacyManager:
    def anonymize_data(self, data):
        # Remove PII
        data = data.drop(columns=['user_id', 'name', 'email'])
        
        # Aggregate to room-level (not individual)
        data = data.groupby(['building', 'floor', 'room']).agg({
            'energy': 'sum',
            'occupancy': 'mean'
        })
        
        # Add noise for differential privacy
        data['energy'] += np.random.laplace(0, 0.1, len(data))
        
        return data
```

### Data Lineage Tracking

```python
class LineageTracker:
    def track(self, data_id, transformation):
        lineage = {
            'data_id': data_id,
            'source': transformation['source'],
            'transformation': transformation['type'],
            'timestamp': datetime.now(),
            'parameters': transformation['params'],
            'output': transformation['output']
        }
        self.db.insert('data_lineage', lineage)
```

## 6. Data Pipeline Monitoring

### Metrics Tracked

```python
class PipelineMonitor:
    def collect_metrics(self):
        return {
            'ingestion_rate': self.get_messages_per_second(),
            'processing_latency': self.get_avg_latency(),
            'error_rate': self.get_error_percentage(),
            'data_quality_score': self.get_quality_score(),
            'storage_usage': self.get_storage_gb(),
            'query_performance': self.get_avg_query_time()
        }
    
    def alert_if_anomaly(self, metrics):
        thresholds = {
            'ingestion_rate': (100, 10000),  # messages/sec
            'processing_latency': (0, 1000),  # ms
            'error_rate': (0, 0.01),          # 1%
            'data_quality_score': (0.95, 1.0)
        }
        
        for metric, (min_val, max_val) in thresholds.items():
            if not (min_val <= metrics[metric] <= max_val):
                self.send_alert(metric, metrics[metric])
```

### Performance Benchmarks

| Stage | Throughput | Latency | Resource Usage |
|-------|------------|---------|----------------|
| Ingestion | 10K msg/s | <100ms | 2 CPU cores |
| Processing | 5K msg/s | <500ms | 4 CPU cores |
| Storage Write | 50K rows/s | <50ms | 8GB RAM |
| Query (simple) | 1K qps | <100ms | 4GB RAM |
| Query (complex) | 100 qps | <1s | 8GB RAM |

---

*Data pipeline designed for real-time processing, scalability, and reliability.*
