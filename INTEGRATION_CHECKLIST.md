/**
 * INTEGRATION CHECKLIST
 * 
 * This file tracks what needs to be done to connect frontend to backend
 * Update this as you make progress
 */

## IMMEDIATE (Today - 30 minutes)

### Backend Setup
- [ ] Navigate to `backend/` folder
- [ ] Run `npm install` (installs express, cors, axios, dotenv)
- [ ] Run `npm start` (starts server on port 3001)
- [ ] Verify in browser: `http://localhost:3001/api/health`
- [ ] See green "ok" status message

### Frontend Verification
- [ ] Frontend still running on `http://localhost:3004`
- [ ] No white page errors
- [ ] ErrorBoundary component showing helpful messages

### Connection Test
- [ ] Open browser DevTools (F12)
- [ ] Go to Console tab
- [ ] Copy and run:
```javascript
fetch('http://localhost:3001/api/health')
  .then(r => r.json())
  .then(d => console.log('SUCCESS:', d))
  .catch(e => console.error('FAILED:', e))
```
- [ ] Should see "SUCCESS" with backend info

---

## PHASE 1: Basic Integration (This Week)

### 1. Update Gateway.tsx (Entry Point)
```typescript
// Add this to the component:
const [backendConnected, setBackendConnected] = useState(false);

useEffect(() => {
  apiService.checkBackendHealth()
    .then(connected => {
      setBackendConnected(connected);
      if (!connected) {
        console.warn('Backend not connected');
      }
    });
}, []);

// Show status in UI
<div className="backend-status">
  Backend: {backendConnected ? '✓ Connected' : '✗ Not connected'}
</div>
```

### 2. Update MainCanvas.tsx
When user selects "Start Analysis", call backend:
```typescript
const handleStartAnalysis = async () => {
  const analysis = await apiService.runAnalysis({
    organizationProfile: userInput,
    query: userQuery,
    agentsToActivate: ['historical', 'government', 'market']
  });
  
  setAnalysisResults(analysis);
  // Display results to user
};
```

### 3. Update CommandCenter.tsx
Add backend query capability:
```typescript
const handleQuery = async (query: string) => {
  const results = await apiService.runAnalysis({
    organizationProfile: currentOrg,
    query: query
  });
  
  updateDashboard(results);
};
```

### 4. Test with Mock Data
Backend is already returning mock data, so:
- [ ] Run analysis in UI
- [ ] Check browser network tab (DevTools → Network)
- [ ] See POST to `http://localhost:3001/api/agents/analyze`
- [ ] See response with mock agent data

### 5. Verify No Errors
- [ ] Console should show no CORS errors
- [ ] No 404 errors
- [ ] Response status 200

---

## PHASE 2: Real Data Integration (Next Week)

### 1. World Bank Data Connection
```typescript
// In backend/index.js, the endpoint already exists:
GET /api/external/worldbank/:country/:indicator

// Test it:
http://localhost:3001/api/external/worldbank/VNM/NY.GDP.MKTP.CD

// Common indicators:
NY.GDP.MKTP.CD     - GDP (current USD)
NY.GDP.MKTP.KD.ZS  - GDP growth (%)
BX.KLT.DINV.CD     - FDI inflow (USD)
NY.EXP.CAPM.KD     - Export value
NY.IMP.CAPM.KD     - Import value
```

### 2. Populate Historical Data
- [ ] Call World Bank API for Vietnam (1990-2024)
- [ ] Call for India (1990-2024)
- [ ] Call for other target countries
- [ ] Store in PostgreSQL (when ready)

### 3. Update Backend Response
Currently returning mock, update to:
```typescript
app.get('/api/historical/:country', async (req, res) => {
  // Query PostgreSQL for real data
  const data = await db.query(
    'SELECT * FROM historical_data WHERE country = $1',
    [country]
  );
  
  res.json(data);
});
```

---

## PHASE 3: LLM Integration (Week 2)

### 1. Install Ollama (Open-Source Option)
```bash
# Download from https://ollama.ai/
# Or use cloud provider (OpenAI, Anthropic, Google)
```

### 2. Start Ollama
```bash
ollama serve
# Pulls llama2 model automatically first time
```

### 3. Test LLM Locally
```bash
curl http://localhost:11434/api/generate -d '{
  "model": "llama2",
  "prompt": "What are the main factors for successful business expansion?"
}'
```

### 4. Update Backend Agents
Currently agents return mock data. When LLM ready:
```typescript
// In multiAgentOrchestrator.ts
async analyzeWithLLM(context: string): Promise<Analysis> {
  const response = await axios.post('http://localhost:11434/api/generate', {
    model: 'llama2',
    prompt: this.buildPrompt(context),
    stream: false
  });
  
  return this.parseResponse(response.data);
}
```

### 5. Test Agent Responses
- [ ] Run analysis in frontend
- [ ] Should see agent responses grounded in historical data
- [ ] Should cite precedents and patterns

---

## PHASE 4: Multi-Agent Orchestration (Week 2)

### 1. Implement All 6 Agents
Currently designed, not running:
- [ ] HistoricalPatternAgent (find similar cases)
- [ ] GovernmentPolicyAgent (analyze incentives)
- [ ] BankingFinanceAgent (financing patterns)
- [ ] CorporateStrategyAgent (corporate expansion patterns)
- [ ] MarketDynamicsAgent (competitive landscape)
- [ ] RiskAssessmentAgent (failure modes)

### 2. Create Agent Orchestrator
```typescript
// Coordinate all agents in parallel
const responses = await Promise.all([
  historicalAgent.analyze(context),
  governmentAgent.analyze(context),
  bankingAgent.analyze(context),
  corporateAgent.analyze(context),
  marketAgent.analyze(context),
  riskAgent.analyze(context)
]);

const synthesis = synthesizeResponses(responses);
return synthesis;
```

### 3. Test Multi-Agent Analysis
- [ ] Run query with all agents active
- [ ] Should take 2-5 seconds per query
- [ ] Should return synthesized recommendations
- [ ] Should cite multiple agents and sources

---

## PHASE 5: Skill-Level Adaptation (Week 3)

### 1. Detect User Skill Level
```typescript
// User fills out questionnaire
const skillLevel = await apiService.detectSkillLevel(answers);
// Returns: 'beginner' | 'intermediate' | 'advanced' | 'expert'
```

### 2. Adapt UI by Skill Level
- [ ] **Beginner**: Show 4 simple questions, guided workflow
- [ ] **Intermediate**: Show 8 questions with options
- [ ] **Advanced**: Show technical questions, expect custom data
- [ ] **Expert**: No questions, full API access

### 3. Adapt Reports by Skill Level
- [ ] **Beginner**: Simple summary, success stories
- [ ] **Intermediate**: Detailed analysis, options
- [ ] **Advanced**: Technical detail, sensitivity analysis
- [ ] **Expert**: Raw agent responses, full data access

### 4. Custom Data Input Scaffolding
- [ ] Beginner: Simple text fields
- [ ] Intermediate: Structured data entry
- [ ] Advanced: CSV upload, formulas
- [ ] Expert: Direct database access

---

## PHASE 6: Historical Depth (Weeks 3-4)

### 1. Add IMF Data (1945-2025)
- [ ] Connect IMF API
- [ ] Fetch historical rates, inflation, unemployment
- [ ] Store in database

### 2. Add ILO Labor Data (1950-2025)
- [ ] Connect ILO API
- [ ] Fetch wage data, employment, skills
- [ ] Store in database

### 3. Add UN Comtrade (1960-2025)
- [ ] Connect UN Comtrade API
- [ ] Fetch trade flows, tariffs
- [ ] Store in database

### 4. Add Government Incentive History (1920-2025)
- [ ] Research government archives
- [ ] Compile incentive programs from historical records
- [ ] Store in database

### 5. Verify 100+ Years of Data
- [ ] Vietnam: 1920-2024 (104 years)
- [ ] India: 1947-2024 (77 years)
- [ ] Singapore: 1965-2024 (59 years)
- [ ] Bangladesh: 1971-2024 (53 years)
- [ ] Other countries: minimum 50 years

---

## Testing Checklist

### Backend Health
- [ ] `curl http://localhost:3001/api/health` returns ok
- [ ] Server starts without errors
- [ ] No port conflicts (3001 available)

### Frontend Integration
- [ ] No CORS errors in console
- [ ] API calls show in DevTools Network tab
- [ ] Responses contain expected data structure
- [ ] Errors handled gracefully

### Data Accuracy
- [ ] World Bank data matches official sources
- [ ] Historical dates align with real events
- [ ] Numbers in reasonable ranges (no outliers)
- [ ] Country codes standardized (ISO 3166)

### User Experience
- [ ] No white page errors
- [ ] Loading spinners show during analysis
- [ ] Error messages are helpful
- [ ] Results display properly formatted

### Performance
- [ ] Backend responds within 2 seconds (mock data)
- [ ] LLM agent responses within 5 seconds
- [ ] Frontend doesn't freeze during analysis
- [ ] Can handle 10+ concurrent users

---

## Deployment Preparation

### Pre-Production
- [ ] Environment variables configured
- [ ] Error logging set up
- [ ] Database credentials secured
- [ ] LLM API keys protected
- [ ] Rate limiting implemented

### Production Checklist
- [ ] HTTPS/SSL certificates
- [ ] Docker containerization
- [ ] Load balancing configured
- [ ] Database backups automated
- [ ] Monitoring and alerting set up
- [ ] API documentation complete

---

## Success Metrics

### Week 1 Complete When:
✓ Backend running on localhost:3001
✓ Frontend calling backend without errors
✓ Mock data responding correctly
✓ No white page errors

### Week 2 Complete When:
✓ Real World Bank data loading
✓ LLM integrated and responding
✓ All 6 agents executing
✓ Synthesis producing coherent output

### Week 3 Complete When:
✓ Skill levels detected and adapted
✓ UI changes based on user level
✓ Custom data upload working
✓ Reports formatting correctly

### Week 4 Complete When:
✓ 100+ years of historical data present
✓ Multiple countries covered (Vietnam, India, Singapore, Bangladesh)
✓ System handles complex queries
✓ Ready for user testing

---

## Questions for User

When ready to proceed:

1. **Should we start Phase 1 today?**
   - Just need to run `npm install && npm start` in backend/
   - Takes ~5 minutes
   
2. **Which country should be Phase 2 focus?**
   - Currently showing Vietnam, India examples
   - Can expand to any country with World Bank data
   
3. **LLM preference?**
   - Open-source (Ollama + Llama-2): Free, runs locally
   - Cloud-based (OpenAI GPT-4, Anthropic Claude): More powerful, costs money
   - Hybrid: Use both
   
4. **Timeline?**
   - Full 5-phase delivery: 8-10 weeks
   - MVP (Phase 1-2): 2 weeks
   - Acceptable for user testing?

5. **Who will test?**
   - Internal team first?
   - Real users (beginners-experts)?
   - Specific industries?

---

## Next Meeting Agenda

1. Verify backend starts successfully
2. Confirm Phase 1 checklist complete
3. Decide on Phase 2 priorities
4. Set timeline expectations
5. Plan Phase 3+ with team

---

**Last Updated:** After Backend Creation
**Status:** Ready for Phase 1 implementation
**Blocker:** User confirmation to proceed
