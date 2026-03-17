# ManufactureOS - Specification Document

## 1. Project Overview

**Project Name:** ManufactureOS  
**Type:** Web Application (Industrial Operations Dashboard)  
**Core Functionality:** Agentic AI platform for Indonesian IKM Otomotif (Tier 2 automotive suppliers) to manage production, quality control, and K3 (occupational safety) operations with AI-powered orchestration.  
**Target Users:** Factory managers, production supervisors, quality control staff, and K3 officers at Indonesian small-medium manufacturing enterprises.

---

## 2. UI/UX Specification

### Layout Structure

**Navigation:**
- Fixed left sidebar (280px width) with navigation items
- Collapsible on mobile (hamburger menu)

**Page Sections:**
- Header: Logo, factory selector, notifications, user profile
- Main Content: Dashboard grid with cards
- AI Orchestrator Panel: Visual representation of agent coordination

**Responsive Breakpoints:**
- Mobile: < 768px (stacked layout, hidden sidebar)
- Tablet: 768px - 1024px (condensed sidebar)
- Desktop: > 1024px (full layout)

### Visual Design

**Color Palette:**
- Primary: `#0D9488` (Teal-600 - industrial reliability)
- Secondary: `#1E293B` (Slate-800 - dark professional)
- Accent: `#F59E0B` (Amber-500 - alerts/warnings)
- Success: `#10B981` (Emerald-500)
- Danger: `#EF4444` (Red-500)
- Background: `#0F172A` (Slate-900)
- Card Background: `#1E293B` (Slate-800)
- Text Primary: `#F8FAFC` (Slate-50)
- Text Secondary: `#94A3B8` (Slate-400)

**Typography:**
- Font Family: "IBM Plex Sans" (headings), "IBM Plex Mono" (data/numbers)
- Headings: 24px (h1), 20px (h2), 16px (h3)
- Body: 14px
- Small: 12px

**Spacing System:**
- Base unit: 4px
- Card padding: 24px
- Grid gap: 24px
- Section margin: 32px

**Visual Effects:**
- Card shadows: `0 4px 6px -1px rgba(0, 0, 0, 0.3)`
- Border radius: 12px (cards), 8px (buttons), 6px (inputs)
- Subtle glow on active AI agents: `0 0 20px rgba(13, 148, 136, 0.4)`
- Gradient accents on key metrics

### Components

**1. Sidebar Navigation**
- Logo and app name
- Navigation items with icons:
  - Dashboard (home)
  - Produksi (Production)
  - Kualitas (Quality)
  - K3 (Safety)
  - Laporan (Reports)
  - Pengaturan (Settings)
- Active state: teal left border, teal text

**2. AI Orchestrator Panel**
- Central hub visualization showing connected agents
- Agent cards: Production Agent, Quality Agent, K3 Agent, Audit Agent
- Connection lines showing data flow
- Real-time status indicators (active/idle/warning)

**3. Production Dashboard Cards**
- Daily Production Target vs Actual (with progress ring)
- Current Shift Status
- Production Line Status (4 lines)
- AI Insights Alert Box

**4. Quality Control Cards**
- Defect Rate Gauge (Toyota SQAM aligned: < 0.1% target)
- Recent Defects Table
- Quality Trend Chart (7 days)
- Root Cause Analysis Prompt

**5. K3 (Safety) Dashboard**
- Safety Score (0-100)
- Incident Log (last 30 days)
- PPE Compliance Check
- Emergency Drill Schedule
- Hazard Reports

**6. Daily Summary Panel**
- AI-generated morning briefing
- Key metrics summary
- Action items for today

---

## 3. Functionality Specification

### Core Features

**1. AI Orchestrator Dashboard**
- Visual display of 4 specialist agents:
  - **Production Agent**: Monitors production lines, predicts delays
  - **Quality Agent**: Tracks defects, analyzes root causes (SQAM aligned)
  - **K3 Agent**: Safety monitoring, PPE compliance, incident tracking
  - **Audit Agent**: Prepares documentation, ensures compliance
- Real-time agent status updates
- Task queue visualization

**2. Production Monitoring**
- Production target vs actual tracking
- OEE (Overall Equipment Effectiveness) display
- Shift management
- Line status (Running/Idle/Maintenance/Down)
- AI-generated production insights

**3. Quality Control (Toyota SQAM)**
- Defect tracking with categories:
  - Dimensional, Surface, Material, Assembly
- PPM (Parts Per Million) calculation
- SQAM grading display (A/B/C/D)
- Pareto chart for defect categories
- Corrective action tracking

**4. K3 Features (MVP)**
- Safety score calculation
- Incident reporting form
- PPE compliance checklist
- Hazard identification logging
- Safety meeting scheduler
- Emergency contact directory

**5. AI-Powered Features**
- Daily automatic summary generation
- Production barrier detection with recommendations
- Smart audit preparation (document checklist)
- Anomaly detection alerts

### User Interactions

- Click navigation items to switch views
- Hover on agent cards to see details
- Click "Generate Ringkasan" for AI summary
- Fill forms for incident/hazard reports
- View detailed breakdowns in expandable cards

### Data Handling

- Mock data for demonstration
- Local state management with React hooks
- Simulated real-time updates

---

## 4. Acceptance Criteria

1. ✅ Application loads without errors
2. ✅ Navigation between all 5 main sections works
3. ✅ AI Orchestrator displays 4 agent cards with status
4. ✅ Production dashboard shows target vs actual metrics
5. ✅ Quality section displays defect rate aligned to SQAM
6. ✅ K3 section shows safety score and incident log
7. ✅ Daily summary panel displays AI-generated content
8. ✅ Responsive layout works on mobile/tablet/desktop
9. ✅ All colors match specification exactly
10. ✅ IBM Plex fonts load correctly
