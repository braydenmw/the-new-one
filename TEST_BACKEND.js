/**
 * TEST BACKEND CONNECTIVITY
 * 
 * Run this from browser console to test backend
 * Copy entire block and paste into DevTools Console (F12)
 */

// ============================================================
// TEST 1: Check if backend is running
// ============================================================
console.log('🔍 TEST 1: Checking backend health...');

fetch('http://localhost:3001/api/health')
  .then(response => response.json())
  .then(data => {
    console.log('✅ BACKEND CONNECTED');
    console.log('Status:', data.status);
    console.log('Message:', data.message);
    console.log('Version:', data.version);
    console.log('Timestamp:', data.timestamp);
  })
  .catch(error => {
    console.error('❌ BACKEND NOT RUNNING');
    console.error('Error:', error.message);
    console.log('💡 Fix: npm start in backend/ folder');
  });

// ============================================================
// TEST 2: Fetch historical data (mock)
// ============================================================
setTimeout(() => {
  console.log('\n🔍 TEST 2: Fetching historical data...');
  
  fetch('http://localhost:3001/api/historical/VNM')
    .then(response => response.json())
    .then(data => {
      console.log('✅ HISTORICAL DATA RETRIEVED');
      console.log('Country:', data.country);
      console.log('Years:', data.years);
      console.log('GDP:', data.gdp);
      console.log('FDI:', data.fdi);
    })
    .catch(error => {
      console.error('❌ FAILED TO GET HISTORICAL DATA');
      console.error('Error:', error.message);
    });
}, 1000);

// ============================================================
// TEST 3: Run agent analysis (mock)
// ============================================================
setTimeout(() => {
  console.log('\n🔍 TEST 3: Running agent analysis...');
  
  fetch('http://localhost:3001/api/agents/analyze', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      organizationProfile: {
        name: 'TestCorp',
        country: 'VNM',
        industry: 'Electronics Manufacturing'
      },
      query: 'How should we expand to Vietnam?',
      agentsToActivate: ['historical', 'government', 'market']
    })
  })
    .then(response => response.json())
    .then(data => {
      console.log('✅ AGENT ANALYSIS COMPLETED');
      console.log('Query:', data.query);
      console.log('Synthesis:', data.synthesis);
      console.log('Responses:', data.synthesis.responses);
    })
    .catch(error => {
      console.error('❌ AGENT ANALYSIS FAILED');
      console.error('Error:', error.message);
    });
}, 2000);

// ============================================================
// TEST 4: Detect skill level (mock)
// ============================================================
setTimeout(() => {
  console.log('\n🔍 TEST 4: Detecting user skill level...');
  
  fetch('http://localhost:3001/api/user/detect-skill-level', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      answers: {
        organizationName: 'TechCorp',
        revenueBand: '100_million',
        investmentStructure: {
          equity: 30,
          debt: 70
        },
        customData: true
      }
    })
  })
    .then(response => response.json())
    .then(data => {
      console.log('✅ SKILL LEVEL DETECTED');
      console.log('Detected Level:', data.detectedLevel);
      console.log('Score:', data.score);
      console.log('Recommended Interface:', data.recommendedInterface);
    })
    .catch(error => {
      console.error('❌ SKILL LEVEL DETECTION FAILED');
      console.error('Error:', error.message);
    });
}, 3000);

// ============================================================
// TEST 5: Submit custom data
// ============================================================
setTimeout(() => {
  console.log('\n🔍 TEST 5: Submitting custom data...');
  
  fetch('http://localhost:3001/api/custom-data', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      dataType: 'market_survey',
      country: 'VNM',
      year: 2024,
      metrics: {
        laborCost: 150,
        turnover: 8,
        skillsAvailable: 'high'
      },
      source: 'user_input'
    })
  })
    .then(response => response.json())
    .then(data => {
      console.log('✅ CUSTOM DATA ACCEPTED');
      console.log('Status:', data.status);
      console.log('Message:', data.message);
      console.log('Received:', data.received);
    })
    .catch(error => {
      console.error('❌ CUSTOM DATA SUBMISSION FAILED');
      console.error('Error:', error.message);
    });
}, 4000);

// ============================================================
// SUMMARY
// ============================================================
setTimeout(() => {
  console.log('\n' + '='.repeat(60));
  console.log('TEST SUMMARY');
  console.log('='.repeat(60));
  console.log('If all tests passed: ✅ Backend is working');
  console.log('If any failed: ❌ Check backend is running');
  console.log('\nBackend should be running on: http://localhost:3001');
  console.log('Frontend is running on: http://localhost:3004');
  console.log('\nNext steps:');
  console.log('1. Verify all tests passed');
  console.log('2. Proceed to Phase 2 (real data)');
  console.log('3. Integrate LLM (Phase 3)');
  console.log('4. Launch multi-agent (Phase 4)');
}, 5000);
