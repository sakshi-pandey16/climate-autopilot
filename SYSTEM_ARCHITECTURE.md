# System Architecture: Campus Climate Autopilot

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     CAMPUS PHYSICAL LAYER                        │
│  [Sensors] [Actuators] [Smart Meters] [IoT Devices] [Cameras]  │
└────────────────────────┬────────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────────┐
│                    EDGE COMPUTING LAYER                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐       │
│  │ Building │  │ Building │  │ Building │  │ Behavior │       │
│  │ Agent 1  │  │ Agent 2  │  │ Agent N  │  │  Agent   │       │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘       │
│  [Raspberry Pi 4 / Jetson Nano - 5W each]                      │
└────────────────────────┬────────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────────┐
│                   CAMPUS COORDINATION LAYER                      │
│  ┌────────────────────────────────────────────────────────┐    │
│  │         Master Optimization Agent (Cloud/Edge)         │    │
│  │  - Multi-agent coordination                            │    │
│  │  - Global optimization                                 │    │
│  │  - Conflict resolution                                 │    │
│  └────────────────────────────────────────────────────────┘    │
└────────────────────────┬────────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────────┐
│                    DIGITAL TWIN LAYER                            │
│  ┌────────────────────────────────────────────────────────┐    │
│  │  Physics-Based Simulation + Data-Driven Calibration    │    │
│  │  - Thermal dynamics  - Electrical load                 │    │
│  │  - Fluid flow        - Occupancy patterns              │    │
│  └────────────────────────────────────────────────────────┘    │
└────────────────────────┬────────────────────────────────────────┘
                         │
┌────────────────────────▼────────────────────────────────────────┐
│                    APPLICATION LAYER                             │
│  [Web Dashboard] [Mobile App] [API] [Alerts] [Reports]         │
└─────────────────────────────────────────────────────────────────┘
```

## Detailed Component Architecture

### 1. Physical Layer

**Sensors (Per Building):**
- Energy meters: 1 per floor (15-min granularity)
- Temperature/Humidity: 1 per room
- Occupancy: PIR sensors + camera-based counting
- Water flow meters: 1 per major pipeline
- Air quality: CO2, PM2.5, VOC sensors
- Light sensors: Ambient light measurement

**Actuators:**
- Smart thermostats (HVAC control)
- Smart switches (lighting control)
- Motorized valves (water control)
- Smart plugs (appliance control)

**Communication:**
- Protocol: MQTT over WiFi/LoRaWAN
- Frequency: 1-15 minute intervals
- Bandwidth: <1 Mbps per building

### 2. Edge Computing Layer

**Hardware per Building:**
```
Device: Raspberry Pi 4 (4GB RAM) or Jetson Nano
Power: 5W average
Cost: ₹4,000-8,000
Storage: 64GB SD card
Connectivity: WiFi + Ethernet
```

**Software Stack:**
```
OS: Ubuntu 20.04 ARM64
Runtime: Python 3.9 + TensorFlow Lite
Models: Quantized INT8 (2-5MB each)
Database: SQLite (local cache)
Message Queue: Mosquitto MQTT
```

**Edge Agent Responsibilities:**
- Real-time sensor data collection
- Local inference (<50ms latency)
- Anomaly detection
- Autonomous control decisions
- Data aggregation and compression
- Offline operation capability

### 3. Campus Coordination Layer

**Master Agent (Cloud/Hybrid):**
```
Deployment: AWS EC2 t3.medium or on-premise server
Responsibilities:
- Aggregate data from all edge agents
- Global optimization across buildings
- Model training and updates
- Long-term forecasting
- Scenario simulation
- Federated learning coordination
```

**Communication Protocol:**
```
Edge → Cloud: Compressed telemetry every 5 minutes
Cloud → Edge: Model updates every 24 hours
Emergency: Real-time alerts via WebSocket
```

### 4. Digital Twin Layer

**Components:**
```
3D Visualization: Unity3D WebGL
Physics Engine: Custom thermal/electrical models
Data Integration: Real-time sensor sync
Simulation Engine: Fast-forward time simulation
Scenario Testing: What-if analysis
```

**Update Frequency:**
- Real-time: Sensor data (1-15 min)
- Hourly: Model calibration
- Daily: Long-term predictions
- On-demand: Scenario simulations

### 5. Application Layer

**Web Dashboard:**
- Framework: React + TypeScript
- Visualization: D3.js, Recharts
- Real-time: WebSocket updates
- Hosting: Vercel/Netlify

**Mobile App:**
- Framework: React Native
- Features: Alerts, nudges, leaderboards
- Platforms: iOS + Android

**API:**
- Framework: FastAPI
- Authentication: JWT tokens
- Rate limiting: 1000 req/hour
- Documentation: OpenAPI/Swagger

## Data Flow Architecture

```
Sensors → Edge Agent → Local Processing → MQTT Broker
                              ↓
                    Local Decision (if urgent)
                              ↓
                    Cloud Aggregation (periodic)
                              ↓
                    Master Agent Processing
                              ↓
            ┌─────────────────┼─────────────────┐
            ↓                 ↓                 ↓
    Model Training    Digital Twin Update    Analytics
            ↓                 ↓                 ↓
    Edge Model Push   Simulation Ready    Dashboard Update
```

## Network Architecture

```
Campus Network Topology:

Internet
    │
    ├─── Cloud Services (AWS/Azure)
    │    ├─── Master Agent
    │    ├─── Database (TimescaleDB)
    │    ├─── Model Training Pipeline
    │    └─── Web Application
    │
Campus LAN
    │
    ├─── Building 1 Edge Device (192.168.1.10)
    │    └─── Sensors (MQTT)
    │
    ├─── Building 2 Edge Device (192.168.1.11)
    │    └─── Sensors (MQTT)
    │
    └─── Building N Edge Device (192.168.1.1N)
         └─── Sensors (MQTT)
```

## Security Architecture

**Edge Layer:**
- Encrypted MQTT (TLS 1.3)
- Local firewall rules
- Read-only sensor access
- Signed model updates

**Cloud Layer:**
- VPC isolation
- API authentication (OAuth 2.0)
- Role-based access control
- Encrypted data at rest (AES-256)
- Audit logging

**Data Privacy:**
- No PII collection
- Anonymized behavioral data
- GDPR-compliant data retention
- On-premise deployment option

## Scalability Design

**Horizontal Scaling:**
- Add edge devices per building (linear scaling)
- Master agent can handle 1000+ edge devices
- Database sharding by campus/building

**Vertical Scaling:**
- Edge: Upgrade to Jetson Xavier (30W, 10x performance)
- Cloud: Auto-scaling EC2 instances
- Database: TimescaleDB clustering

**Performance Targets:**
- Edge inference: <50ms
- Cloud aggregation: <5 seconds
- Dashboard load: <2 seconds
- Simulation: 1 week in 30 seconds

## Deployment Architecture

**Phase 1: Pilot (1 Building)**
```
Hardware: 1 edge device + 20 sensors
Cost: ₹50,000
Timeline: 2 weeks
```

**Phase 2: Campus (10 Buildings)**
```
Hardware: 10 edge devices + 200 sensors
Cost: ₹4,00,000
Timeline: 2 months
```

**Phase 3: Multi-Campus (100 Buildings)**
```
Hardware: 100 edge devices + 2000 sensors
Cost: ₹35,00,000
Timeline: 6 months
```

## Disaster Recovery

**Edge Layer:**
- Local data cache (7 days)
- Automatic reconnection
- Offline operation mode

**Cloud Layer:**
- Daily backups (S3)
- Multi-region deployment
- 99.9% uptime SLA

**Failover:**
- Edge → Cloud failure: Continue local operation
- Cloud → Edge failure: Use cached models
- Complete failure: Manual override available

---

*Architecture designed for reliability, scalability, and sustainability.*
