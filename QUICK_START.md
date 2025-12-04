# Nexus AI - Quick Start Guide

## System Status

This system now has 3 layers ready:
1. ✅ **Frontend** - React UI running on `localhost:3004`
2. ✅ **Backend** - Express API ready to run on `localhost:3001`
3. ⚠️ **Database** - PostgreSQL (needs setup)
4. ⚠️ **LLM** - Open-source or cloud-based (needs integration)

---

## Getting Started (5 minutes)

### Step 1: Start the Frontend (Already Running)
```bash
# The frontend should already be running at localhost:3004
# If not, run:
cd c:\Users\brayd\Downloads\bw-global-adv-nexus-ai\ \(1\)
npm run dev
```

### Step 2: Start the Backend (NEW)
```bash
# Terminal 2 - Install backend dependencies
cd c:\Users\brayd\Downloads\bw-global-adv-nexus-ai\ \(1\)\backend
npm install

# Then start the server
npm start
```

The backend will start on `http://localhost:3001` and show:
```
╔════════════════════════════════════════════════════════════╗
║         NEXUS AI BACKEND - Development Server              ║
╚════════════════════════════════════════════════════════════╝

Server running at: http://localhost:3001
```

### Step 3: Verify Connection
```bash
# In a new terminal or browser, test the backend:
curl http://localhost:3001/api/health

# Should return:
{
  "status": "ok",
  "message": "Nexus AI Backend is running",
  "timestamp": "2024-XX-XXTXX:XX:XX.XXXZ",
  "version": "0.1.0-dev"
}
```

---

## Available Backend Endpoints

### Health Check
```bash
GET http://localhost:3001/api/health
```
Response: Backend status

### Historical Data
```bash
GET http://localhost:3001/api/historical/VNM?startYear=2020&endYear=2024
```
Response: Country data (GDP, FDI, incentives, etc.)

### World Bank Real Data
```bash
GET http://localhost:3001/api/external/worldbank/VNM/NY.GDP.MKTP.CD
```
Response: Real World Bank indicator data

### Agent Analysis
```bash
POST http://localhost:3001/api/agents/analyze

Body:
{
  "organizationProfile": {
    "country": "VNM",
    "industry": "Electronics Manufacturing"
  },
  "query": "How to expand operations?",
  "agentsToActivate": ["historical", "government", "banking", "market"]
}
```
Response: Multi-agent synthesis

### Custom Data Upload
```bash
POST http://localhost:3001/api/custom-data

Body:
{
  "dataType": "market_survey",
  "country": "VNM",
  "year": 2024,
  "metrics": {
    "laborCost": 150,
    "turnover": 8,
    "skillsAvailable": "high"
  },
  "source": "user_input"
}
```

### Skill Level Detection
```bash
POST http://localhost:3001/api/user/detect-skill-level

Body:
{
  "answers": {
    "organizationName": "TechCorp",
    "revenueBand": "100_million",
    "investmentStructure": {
      "equity": 30,
      "debt": 70
    },
    "customData": true
  }
}
```
Response: Detected skill level + interface recommendations

---

## Next Steps

### Phase 1: Basic Integration (Today)
- [ ] Backend running on localhost:3001
- [ ] Frontend can call `/api/health`
- [ ] Error messages no longer show "white page"
- [ ] User interface responds to test queries

### Phase 2: Real Data (This Week)
- [ ] Connect World Bank API
- [ ] Fetch Vietnam, India historical data
- [ ] Populate database with real economic indicators
- [ ] Test agent responses with real data

### Phase 3: LLM Integration (Next Week)
- [ ] Install Ollama (open-source) OR configure OpenAI/Claude
- [ ] Connect agent services to LLM
- [ ] Test multi-agent synthesis
- [ ] Generate evidence-based analysis

### Phase 4: Skill Adaptation (Week 2)
- [ ] Beginner interface (4 questions, guided)
- [ ] Intermediate interface (8 questions, options)
- [ ] Advanced interface (custom, full data)
- [ ] Expert interface (full API access)

### Phase 5: Scale to 100+ Years (Weeks 3-4)
- [ ] Add IMF data (1945-2025)
- [ ] Add ILO labor data (1950-2025)
- [ ] Add UN Comtrade (1960-2025)
- [ ] Add government incentive history (1920-2025)
- [ ] Verify data consistency

---

## File Structure

```
c:\Users\brayd\Downloads\bw-global-adv-nexus-ai (1)\
├── components/                     # React UI components (68 files)
│   ├── MainCanvas.tsx             # Main workflow
│   ├── ErrorBoundary.tsx          # Error handling (NEW)
│   ├── Gateway.tsx                # Entry point
│   └── ...
├── services/                       # Business logic
│   ├── multiAgentOrchestrator.ts  # Agent coordination (DESIGNED)
│   ├── comprehensiveHistoricalRepository.ts  # Data model (DESIGNED)
│   ├── adaptiveSkillLevelSystem.ts # User adaptation (DESIGNED)
│   ├── apiService.ts              # Frontend-to-backend (NEW)
│   ├── engine.ts                  # Analysis engine
│   ├── geminiService.ts           # LLM integration
│   └── ...
├── hooks/                          # React hooks
├── backend/                        # NEW - Backend server
│   ├── index.js                   # Express server (NEW)
│   ├── package.json               # Dependencies (NEW)
│   └── .env                       # Configuration (CREATE THIS)
├── package.json                   # Frontend dependencies
├── vite.config.ts                 # Frontend build
├── tailwind.config.js             # Styling
└── ARCHITECTURE_BLUEPRINT.md      # Development guide
```

---

## Troubleshooting

### "Backend not responding"
```bash
# Check if port 3001 is in use
netstat -ano | findstr :3001

# If port is in use, kill it:
taskkill /PID <PID> /F

# Or use a different port:
PORT=3002 npm start
```

### "Cannot find module 'express'"
```bash
# Install backend dependencies
cd backend
npm install
```

### "CORS errors"
Backend already has CORS enabled. If still seeing errors:
- Ensure frontend is at `localhost:3004`
- Ensure backend is at `localhost:3001`
- Check `REACT_APP_API_URL` environment variable

### "White page error in frontend"
- ErrorBoundary component is installed
- Should now show "Initializing..." or error message
- Check browser console (F12) for details
- Check backend is running (`curl http://localhost:3001/api/health`)

---

## What's Working Now

✅ Frontend UI (6-step workflow)
✅ Error handling (ErrorBoundary)
✅ Backend API skeleton (6 endpoints)
✅ Mock data responses
✅ Skill level detection
✅ Custom data acceptance

## What Needs Work

❌ Database connection (PostgreSQL)
❌ Real data feeds (World Bank, IMF, ILO)
❌ LLM integration (agents need language model)
❌ Multi-agent orchestration (agents designed but not executing)
❌ Skill-level UI (logic designed but not in UI)
❌ 100+ year historical data

---

## Configuration

Create `backend/.env`:
```
PORT=3001
NODE_ENV=development
REACT_APP_API_URL=http://localhost:3001

# Future: Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=nexus_ai
DB_USER=postgres
DB_PASSWORD=

# Future: LLM
LLM_TYPE=ollama
LLM_MODEL=llama2
LLM_API_URL=http://localhost:11434

# Future: External APIs
WORLD_BANK_API=https://api.worldbank.org/v2
IMF_API_KEY=
ANTHROPIC_API_KEY=
OPENAI_API_KEY=
```

---

## Architecture Overview

```
┌─────────────────┐
│  Frontend       │
│  React 19.2    │
│ :3004          │
└────────┬────────┘
         │ axios calls
         ↓
┌─────────────────┐
│  Backend API    │
│  Express.js    │ 
│ :3001          │
├─────────────────┤
│ Routes:         │
│ /health         │
│ /historical     │
│ /agents/analyze │
│ /custom-data    │
└────────┬────────┘
         │ queries
         ↓
┌─────────────────┐
│  Services       │
│  (Currently)    │
│  Mock data      │
└─────────────────┘
         │ (future)
         ↓
┌─────────────────────────┐
│ Multi-Agent System      │
│ (6 agents - designed)   │
└────────┬────────────────┘
         │ LLM calls
         ↓
┌─────────────────────────┐
│ LLM / AI Models         │
│ (Ollama or Cloud)       │
└────────┬────────────────┘
         │ analysis
         ↓
┌─────────────────────────┐
│ Historical Data         │
│ (PostgreSQL)            │
│ 100+ years              │
│ 9 data sources          │
└─────────────────────────┘
```

---

## Success Criteria for Today

- [ ] Backend starts without errors on `localhost:3001`
- [ ] Frontend can call `/api/health` and get response
- [ ] No more "white page" errors
- [ ] User sees helpful error message if backend is down
- [ ] Both frontend (:3004) and backend (:3001) running simultaneously

Then proceed to Phase 2 (real data integration) and Phase 3 (LLM integration).

---

**Last Updated:** Session 11
**Status:** Backend skeleton ready, awaiting Phase 1 verification
