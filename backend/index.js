/**
 * BACKEND STARTER - EXPRESS.JS
 * 
 * This is a minimal Node.js/Express backend to start the server architecture.
 * Copy this to: backend/index.js
 * 
 * Install dependencies first:
 * npm install express cors dotenv axios
 * 
 * Run with:
 * node index.js
 */

const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3004;

// Middleware
app.use(cors());
app.use(express.json());

// ============================================================
// HEALTH CHECK - Test if backend is working
// ============================================================
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Nexus AI Backend is running',
    timestamp: new Date().toISOString(),
    version: '0.1.0-dev'
  });
});

// ============================================================
// HISTORICAL DATA - Get country profile
// ============================================================
app.get('/api/historical/:country', async (req, res) => {
  const { country } = req.params;
  const { startYear, endYear } = req.query;

  try {
    // For now, return mock data
    // In production, this would query PostgreSQL
    res.json({
      country,
      years: [2020, 2021, 2022, 2023, 2024],
      gdp: [320, 340, 360, 380, 400],
      gdpGrowth: [2.1, 2.3, 2.5, 3.1, 3.5],
      fdi: [2000, 2200, 2400, 2600, 2800],
      governmentIncentives: [
        {
          year: 2023,
          type: 'Tax Holiday',
          sector: 'Manufacturing',
          successRate: 82
        }
      ],
      status: 'mock_data'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================================
// WORLD BANK DATA - Real external API call
// ============================================================
app.get('/api/external/worldbank/:country/:indicator', async (req, res) => {
  const { country, indicator } = req.params;

  try {
    // Example: /api/external/worldbank/VNM/NY.GDP.MKTP.CD
    const response = await axios.get(
      `https://api.worldbank.org/v2/country/${country}/indicators/${indicator}?format=json`
    );

    res.json({
      country,
      indicator,
      data: response.data,
      source: 'World Bank API',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
      hint: 'Check country code (e.g., VNM) and indicator ID (e.g., NY.GDP.MKTP.CD)'
    });
  }
});

// ============================================================
// AGENT SYSTEM - Orchestrate analysis
// ============================================================
app.post('/api/agents/analyze', async (req, res) => {
  const { organizationProfile, query, agentsToActivate } = req.body;

  try {
    // For MVP, return mock agent responses
    const responses = {
      historical: {
        agentType: 'historical',
        confidence: 85,
        findings: [
          'Similar pattern found in ' + organizationProfile.country,
          'Historical precedent shows 18-24 month timeline',
          'Success factors from similar cases identified'
        ],
        recommendations: [
          'Apply success factors from [case study]',
          'Avoid failure modes from [similar case]',
          'Timeline based on historical data'
        ]
      },
      government: {
        agentType: 'government',
        confidence: 90,
        findings: [
          'Government offers tax incentives for ' + organizationProfile.industry,
          'Infrastructure support available',
          'Policy stability: High'
        ],
        recommendations: [
          'Engage government investment office',
          'Negotiate incentives that mirror [similar company]',
          'Time entry to fiscal year opportunity'
        ]
      }
    };

    res.json({
      query,
      synthesis: {
        primaryInsight: 'Analysis completed',
        confidenceLevel: 85,
        historicalPatterns: {
          similarCases: 12,
          successRate: 78,
          timeline: '18-24 months'
        },
        responses,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================================
// CUSTOM DATA - Accept user-provided data
// ============================================================
app.post('/api/custom-data', async (req, res) => {
  const { dataType, country, year, metrics, source } = req.body;

  try {
    // In production, would validate and store in database
    res.json({
      status: 'received',
      message: 'Custom data accepted and will be integrated',
      received: {
        dataType,
        country,
        year,
        metricsCount: Object.keys(metrics || {}).length,
        source
      },
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================================
// SKILL LEVEL DETECTION
// ============================================================
app.post('/api/user/detect-skill-level', (req, res) => {
  const { answers } = req.body;

  let score = 0;
  if (answers.organizationName) score += 10;
  if (answers.revenueBand && answers.revenueBand !== 'not_sure') score += 15;
  if (answers.investmentStructure && typeof answers.investmentStructure === 'object') score += 30;
  if (answers.customData) score += 25;

  const level =
    score > 70 ? 'expert' : score > 50 ? 'advanced' : score > 25 ? 'intermediate' : 'beginner';

  res.json({
    detectedLevel: level,
    score,
    recommendedInterface: level,
    nextSteps: [
      `Detected as ${level} user`,
      'Adapting questions and complexity...',
      'Loading appropriate report templates...'
    ]
  });
});

// ============================================================
// ERROR HANDLING
// ============================================================
app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    path: req.path,
    availableEndpoints: [
      'GET /api/health',
      'GET /api/historical/:country',
      'GET /api/external/worldbank/:country/:indicator',
      'POST /api/agents/analyze',
      'POST /api/custom-data',
      'POST /api/user/detect-skill-level'
    ]
  });
});

// ============================================================
// START SERVER
// ============================================================
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════════╗
║         NEXUS AI BACKEND - Development Server              ║
╚════════════════════════════════════════════════════════════╝

Server running at: http://localhost:${PORT}

Available endpoints:
  ✓ GET  /api/health
  ✓ GET  /api/historical/:country
  ✓ GET  /api/external/worldbank/:country/:indicator
  ✓ POST /api/agents/analyze
  ✓ POST /api/custom-data
  ✓ POST /api/user/detect-skill-level

Frontend connected at: http://localhost:3004

Status: Ready for integration
Data: Currently using mock data
LLM: Not yet integrated
Database: Not yet configured

Next steps:
  1. Connect frontend to backend (axios calls)
  2. Set up PostgreSQL database
  3. Implement LLM integration (Ollama/OpenAI)
  4. Populate historical data feeds

═══════════════════════════════════════════════════════════════
  `);
});

module.exports = app;
