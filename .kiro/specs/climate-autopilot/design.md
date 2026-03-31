# Design Document: Climate Autopilot – AI-Powered Sustainability Control System

## Overview

Climate Autopilot is a multi-page React web application that serves as an AI-powered sustainability control system for campus environments. It provides real-time monitoring, AI-driven recommendations, digital twin simulation, and behavioral engagement tools across 11 dedicated pages, all wrapped in a dark futuristic UI with neon green/blue glassmorphism aesthetics.

The application is built with React (functional components + hooks), React Router for client-side navigation, and a component-driven architecture that maximizes reusability. All data is mock/simulated on the frontend with no backend dependency, making it fully self-contained and immediately runnable.

The system targets sustainability managers and campus users who need a unified command center to monitor energy, water, and waste metrics, interact with AI recommendations, simulate scenarios via a digital twin, and track behavioral impact — all from a single cohesive interface.

## Architecture

```mermaid
graph TD
    A[App Entry - main.tsx] --> B[Router - BrowserRouter]
    B --> C[PublicRoute - /login]
    B --> D[ProtectedLayout - /dashboard, /energy, etc.]
    D --> E[Sidebar Navigation]
    D --> F[Top Navbar]
    D --> G[AI Control Panel]
    D --> H[Page Outlet]
    H --> H1[Dashboard]
    H --> H2[Energy]
    H --> H3[Water]
    H --> H4[Waste]
    H --> H5[Digital Twin]
    H --> H6[Behavioral]
    H --> H7[Analytics]
    H --> H8[Impact]
    H --> H9[AI Decisions]
    H --> H10[Chatbot]
    G --> I[AppState Context]
    I --> H1
    I --> H2
    I --> H5
```

## Sequence Diagrams

### Login Flow

```mermaid
sequenceDiagram
    participant U as User
    participant LP as LoginPage
    participant AC as AuthContext
    participant R as Router

    U->>LP: Enter email + password
    U->>LP: Click Login
    LP->>AC: setAuthenticated(true)
    AC-->>LP: auth state updated
    LP->>R: navigate('/dashboard')
    R-->>U: Dashboard rendered
```

### AI Recommendation Apply Flow

```mermaid
sequenceDiagram
    participant U as User
    participant ADP as AIDecisionPage
    participant AC as AppContext
    participant R as Router

    U->>ADP: Click Apply on recommendation
    ADP->>AC: applyRecommendation(id)
    AC-->>ADP: state updated
    ADP->>R: navigate(recommendation.targetRoute)
    R-->>U: Target page rendered with updated values
```

### Digital Twin Simulation Flow

```mermaid
sequenceDiagram
    participant U as User
    participant DTP as DigitalTwinPage
    participant S as LocalState

    U->>DTP: Adjust Energy slider
    DTP->>S: setEnergyLevel(value)
    S-->>DTP: re-render with computed output
    U->>DTP: Adjust Water slider
    DTP->>S: setWaterLevel(value)
    S-->>DTP: re-render with computed output
```

### Download Report Flow

```mermaid
sequenceDiagram
    participant U as User
    participant P as AnyPage
    participant B as BlobAPI

    U->>P: Click Download Report
    P->>B: new Blob([reportContent], {type: 'text/plain'})
    B-->>P: blob URL created
    P->>P: anchor.click() triggers download
    P-->>U: File downloaded to device
```

## Components and Interfaces

### Component: Sidebar

**Purpose**: Persistent left-side navigation across all authenticated pages.

**Interface**:
```typescript
interface SidebarProps {
  currentPath: string
}

interface NavItem {
  label: string
  path: string
  icon: string  // emoji or icon identifier
}
```

**Responsibilities**:
- Render all 10 authenticated route links
- Highlight active route
- Provide logout action

---

### Component: TopNavbar

**Purpose**: Top bar showing page title, user info, and global actions.

**Interface**:
```typescript
interface TopNavbarProps {
  pageTitle: string
  onDownloadReport: () => void
}
```

**Responsibilities**:
- Display current page title
- Trigger report download
- Show user avatar/name

---

### Component: AIControlPanel

**Purpose**: Floating or docked panel showing AI system status, visible on all authenticated pages.

**Interface**:
```typescript
interface AIControlPanelProps {
  status: 'active' | 'idle' | 'optimizing'
  lastAction: string
  onToggle: () => void
}
```

**Responsibilities**:
- Display AI status indicator
- Show last AI action taken
- Allow toggling AI autopilot on/off

---

### Component: Card

**Purpose**: Glassmorphism container for metric display and content grouping.

**Interface**:
```typescript
interface CardProps {
  title?: string
  value?: string | number
  unit?: string
  trend?: 'up' | 'down' | 'neutral'
  children?: React.ReactNode
  className?: string
}
```

**Responsibilities**:
- Render titled metric cards
- Show trend indicators
- Act as generic content wrapper

---

### Component: Graph

**Purpose**: Visual bar/line chart using div-based rendering (no external chart library required).

**Interface**:
```typescript
interface GraphProps {
  data: DataPoint[]
  label: string
  color?: string  // defaults to neon green
  height?: number
}

interface DataPoint {
  label: string
  value: number
  maxValue?: number
}
```

**Responsibilities**:
- Render proportional bar charts
- Display labels and values
- Support neon color theming

---

### Component: Button

**Purpose**: Reusable styled button with variant support.

**Interface**:
```typescript
interface ButtonProps {
  label: string
  onClick: () => void
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost'
  disabled?: boolean
  icon?: string
}
```

**Responsibilities**:
- Render themed buttons
- Handle click delegation
- Support disabled state and hover effects

---

### Context: AppContext

**Purpose**: Global state shared across all pages for metrics, AI state, and auth.

**Interface**:
```typescript
interface AppState {
  isAuthenticated: boolean
  energyUsage: number          // kWh
  waterUsage: number           // liters
  co2Saved: number             // kg
  aiStatus: 'active' | 'idle' | 'optimizing'
  appliedRecommendations: string[]
  setAuthenticated: (val: boolean) => void
  optimizeEnergy: () => void
  applyRecommendation: (id: string, targetRoute: string) => void
}
```

## Data Models

### Model: AIRecommendation

```typescript
interface AIRecommendation {
  id: string
  title: string
  description: string
  impact: 'high' | 'medium' | 'low'
  category: 'energy' | 'water' | 'waste' | 'behavioral'
  targetRoute: string
  applied: boolean
}
```

**Validation Rules**:
- `id` must be unique across all recommendations
- `targetRoute` must match a valid app route
- `impact` must be one of the three defined levels

---

### Model: ChatMessage

```typescript
interface ChatMessage {
  id: string
  sender: 'user' | 'ai'
  text: string
  timestamp: Date
}
```

**Validation Rules**:
- `sender` must be either 'user' or 'ai'
- `text` must be non-empty string

---

### Model: LeaderboardEntry

```typescript
interface LeaderboardEntry {
  rank: number
  name: string
  department: string
  score: number
  badge: string
}
```

---

### Model: DigitalTwinState

```typescript
interface DigitalTwinState {
  energyLevel: number    // 0–100 slider value
  waterLevel: number     // 0–100 slider value
  computedOutput: {
    energySaved: number  // kWh derived from energyLevel
    waterSaved: number   // liters derived from waterLevel
    co2Reduction: number // kg derived from both
  }
}
```

## Folder Structure

```
src/
├── components/
│   ├── Sidebar.tsx
│   ├── TopNavbar.tsx
│   ├── AIControlPanel.tsx
│   ├── Card.tsx
│   ├── Graph.tsx
│   └── Button.tsx
├── context/
│   └── AppContext.tsx
├── pages/
│   ├── LoginPage.tsx
│   ├── DashboardPage.tsx
│   ├── EnergyPage.tsx
│   ├── WaterPage.tsx
│   ├── WastePage.tsx
│   ├── DigitalTwinPage.tsx
│   ├── BehavioralPage.tsx
│   ├── AnalyticsPage.tsx
│   ├── ImpactPage.tsx
│   ├── AIDecisionPage.tsx
│   └── ChatbotPage.tsx
├── layouts/
│   └── MainLayout.tsx
├── utils/
│   └── downloadReport.ts
├── styles/
│   └── theme.css
├── App.tsx
└── main.tsx
```

## Key Functions with Formal Specifications

### Function: optimizeEnergy()

```typescript
function optimizeEnergy(): void
```

**Preconditions:**
- `energyUsage > 0`
- `aiStatus !== 'optimizing'`

**Postconditions:**
- `energyUsage` is reduced by 10–20% (random within range)
- `co2Saved` increases proportionally
- `aiStatus` transitions to `'optimizing'` then back to `'active'` after 1.5s

**Loop Invariants:** N/A

---

### Function: applyRecommendation(id, targetRoute)

```typescript
function applyRecommendation(id: string, targetRoute: string): void
```

**Preconditions:**
- `id` exists in the recommendations list
- `targetRoute` is a valid route string
- Recommendation with `id` has `applied === false`

**Postconditions:**
- Recommendation with `id` has `applied === true`
- `appliedRecommendations` array contains `id`
- Router navigates to `targetRoute`

**Loop Invariants:** N/A

---

### Function: generateMockAIResponse(userMessage)

```typescript
function generateMockAIResponse(userMessage: string): string
```

**Preconditions:**
- `userMessage` is a non-empty string

**Postconditions:**
- Returns a non-empty string response
- Response is selected from a keyword-matched response map or a default fallback
- No mutation of input

**Loop Invariants:** N/A

---

### Function: downloadReport(content, filename)

```typescript
function downloadReport(content: string, filename: string): void
```

**Preconditions:**
- `content` is a non-empty string
- `filename` is a valid filename string (non-empty, no path separators)

**Postconditions:**
- A Blob is created with `content` as text/plain
- An anchor element is programmatically clicked to trigger browser download
- No state mutations

**Loop Invariants:** N/A

---

### Function: computeDigitalTwinOutput(energyLevel, waterLevel)

```typescript
function computeDigitalTwinOutput(
  energyLevel: number,
  waterLevel: number
): { energySaved: number; waterSaved: number; co2Reduction: number }
```

**Preconditions:**
- `energyLevel` ∈ [0, 100]
- `waterLevel` ∈ [0, 100]

**Postconditions:**
- `energySaved = energyLevel * 2.5` (kWh)
- `waterSaved = waterLevel * 15` (liters)
- `co2Reduction = (energySaved * 0.4) + (waterSaved * 0.001)` (kg)
- All output values are non-negative

**Loop Invariants:** N/A

## Algorithmic Pseudocode

### Main App Routing Algorithm

```pascal
ALGORITHM initializeApp
INPUT: none
OUTPUT: rendered React application

BEGIN
  context ← createAppContext(initialState)
  
  RENDER BrowserRouter
    RENDER AppContext.Provider WITH context
      ROUTE "/" → REDIRECT TO "/login"
      ROUTE "/login" → RENDER LoginPage
      
      IF context.isAuthenticated THEN
        ROUTE "/dashboard" → RENDER MainLayout WITH DashboardPage
        ROUTE "/energy"    → RENDER MainLayout WITH EnergyPage
        ROUTE "/water"     → RENDER MainLayout WITH WaterPage
        ROUTE "/waste"     → RENDER MainLayout WITH WastePage
        ROUTE "/digital-twin" → RENDER MainLayout WITH DigitalTwinPage
        ROUTE "/behavioral"   → RENDER MainLayout WITH BehavioralPage
        ROUTE "/analytics"    → RENDER MainLayout WITH AnalyticsPage
        ROUTE "/impact"       → RENDER MainLayout WITH ImpactPage
        ROUTE "/ai-decisions" → RENDER MainLayout WITH AIDecisionPage
        ROUTE "/chatbot"      → RENDER MainLayout WITH ChatbotPage
      ELSE
        ALL PROTECTED ROUTES → REDIRECT TO "/login"
      END IF
    END AppContext.Provider
  END BrowserRouter
END
```

### Chatbot Response Algorithm

```pascal
ALGORITHM generateMockAIResponse(userMessage)
INPUT: userMessage: String
OUTPUT: response: String

BEGIN
  lowerMsg ← toLowerCase(userMessage)
  
  responseMap ← {
    "energy"     → "Energy optimization is running. Current savings: 23%.",
    "water"      → "Water usage is 12% below baseline. Leak sensors nominal.",
    "waste"      → "Recycling rate at 67%. Suggest increasing organic bin capacity.",
    "co2"        → "CO₂ reduction this month: 1,240 kg. On track for annual target.",
    "temperature"→ "HVAC autopilot maintaining 22°C across all zones.",
    "solar"      → "Solar panels generating 4.2 kW. Battery at 78% capacity.",
    "report"     → "Generating sustainability report... Download available shortly."
  }
  
  FOR each keyword IN responseMap.keys DO
    IF lowerMsg CONTAINS keyword THEN
      RETURN responseMap[keyword]
    END IF
  END FOR
  
  RETURN "I'm analyzing your query. Based on current campus data, all systems are operating within optimal parameters."
END
```

**Preconditions:** userMessage is non-empty
**Postconditions:** Returns non-empty string; no side effects
**Loop Invariants:** All previously checked keywords did not match

### Energy Optimization Algorithm

```pascal
ALGORITHM optimizeEnergy(currentUsage)
INPUT: currentUsage: Number (kWh)
OUTPUT: optimizedUsage: Number (kWh)

BEGIN
  ASSERT currentUsage > 0
  
  reductionFactor ← randomBetween(0.10, 0.20)
  optimizedUsage ← currentUsage * (1 - reductionFactor)
  
  ASSERT optimizedUsage < currentUsage
  ASSERT optimizedUsage > 0
  
  RETURN optimizedUsage
END
```

**Preconditions:** `currentUsage > 0`
**Postconditions:** `optimizedUsage < currentUsage` and `optimizedUsage > 0`

## Example Usage

```typescript
// AppContext usage in a page component
const { energyUsage, optimizeEnergy, aiStatus } = useAppContext()

// Optimize button handler
const handleOptimize = () => {
  optimizeEnergy()  // updates global state, triggers re-render
}

// Apply AI recommendation
const handleApply = (rec: AIRecommendation) => {
  applyRecommendation(rec.id, rec.targetRoute)
  // navigates to rec.targetRoute automatically
}

// Download report
const handleDownload = () => {
  downloadReport(
    `Climate Autopilot Report\nEnergy: ${energyUsage} kWh\nCO2 Saved: ${co2Saved} kg`,
    'climate-report.txt'
  )
}

// Digital twin computation
const output = computeDigitalTwinOutput(energySlider, waterSlider)
// output.energySaved, output.waterSaved, output.co2Reduction
```

## Correctness Properties

1. Authentication gate: For all routes except `/login`, if `isAuthenticated === false`, the user is redirected to `/login` and no protected content is rendered.

2. Optimize idempotency bound: After calling `optimizeEnergy()`, `energyUsage` is strictly less than its previous value, and `co2Saved` is strictly greater than its previous value.

3. Recommendation apply once: For all recommendations `r`, `applyRecommendation(r.id)` can only transition `r.applied` from `false` to `true`; calling it again when `r.applied === true` has no effect.

4. Digital twin output bounds: For all `energyLevel ∈ [0,100]` and `waterLevel ∈ [0,100]`, `computeDigitalTwinOutput` returns non-negative values for all three output fields.

5. Chatbot non-empty response: For all non-empty `userMessage` strings, `generateMockAIResponse` returns a non-empty string.

6. Download side-effect isolation: `downloadReport` does not mutate any React state or context; it only interacts with the browser's Blob/anchor APIs.

7. Route completeness: Every `NavItem` in the Sidebar has a corresponding `<Route>` definition in the router, and every route has exactly one page component assigned.

## Error Handling

### Scenario 1: Unauthenticated Access

**Condition**: User navigates directly to a protected route without logging in
**Response**: `ProtectedRoute` wrapper detects `isAuthenticated === false` and renders `<Navigate to="/login" />`
**Recovery**: User logs in and is redirected to `/dashboard`

---

### Scenario 2: Invalid Slider Value (Digital Twin)

**Condition**: Slider value falls outside [0, 100] due to programmatic manipulation
**Response**: `computeDigitalTwinOutput` clamps input values: `Math.max(0, Math.min(100, value))`
**Recovery**: Output computed from clamped value; no error thrown

---

### Scenario 3: Empty Chat Input

**Condition**: User submits empty string in chatbot input
**Response**: Submit handler checks `message.trim() === ''` and returns early without adding message
**Recovery**: Input field remains focused; no state change

---

### Scenario 4: Download API Unavailable

**Condition**: Browser does not support `URL.createObjectURL`
**Response**: `downloadReport` catches the error and falls back to `alert('Report content: ...')` showing content inline
**Recovery**: User can manually copy the displayed content

## Testing Strategy

### Unit Testing Approach

Test pure utility functions in isolation:
- `computeDigitalTwinOutput` with boundary values (0, 50, 100) and edge cases
- `generateMockAIResponse` with keyword matches, partial matches, and no-match inputs
- `downloadReport` with mock Blob/anchor APIs

### Property-Based Testing Approach

**Property Test Library**: fast-check

Key properties to test:
- `computeDigitalTwinOutput(e, w)` always returns non-negative values for any `e, w ∈ [0, 100]`
- `generateMockAIResponse(msg)` always returns a non-empty string for any non-empty `msg`
- Applying a recommendation twice results in the same state as applying it once

### Integration Testing Approach

- Login flow: fill form → click login → assert navigation to `/dashboard`
- Energy optimize: click Optimize → assert `energyUsage` decreases in context
- AI Decision apply: click Apply → assert recommendation marked applied + navigation occurs
- Chatbot: type message → submit → assert AI response appears in message list

## Performance Considerations

- All data is mock/in-memory; no network requests means zero latency concerns
- Graph component uses CSS-based bars (no canvas/WebGL) keeping bundle size minimal
- Context re-renders are scoped: only components consuming changed context values re-render
- Lazy loading can be applied to page components via `React.lazy()` if bundle size grows

## Security Considerations

- Authentication is mock (no real credentials validated); in production, replace with JWT/OAuth
- No sensitive data is stored; all state is ephemeral in React context (lost on refresh)
- Download content is plain text generated client-side; no server data exposure
- Route protection via `ProtectedRoute` wrapper prevents unauthorized page rendering

## Dependencies

| Package | Purpose |
|---|---|
| `react` + `react-dom` | Core UI framework |
| `react-router-dom` | Client-side routing |
| `typescript` | Type safety |
| `vite` | Build tool and dev server |

No external chart libraries, UI component libraries, or backend dependencies required.
