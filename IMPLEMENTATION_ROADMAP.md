# TECHNICAL IMPLEMENTATION ROADMAP

## Quick Start for Developers

This document provides code-level guidance for implementing the 100-year historical analysis capability.

---

## 1. IMMEDIATE ACTIONS (This Week)

### 1.1 Extend types.ts with Historical Data Structures

Add these interfaces to `types.ts`:

```typescript
// Historical Data Structures
export interface HistoricalRecord {
  id: string;
  year: number;
  region: string;
  country: string;
  sector?: string;
  
  // Economic indicators
  gdpBillionUSD?: number;
  gdpGrowthPercent?: number;
  fdiInflowMillionUSD?: number;
  exportsBillionUSD?: number;
  unemploymentPercent?: number;
  
  // Indicators relevant to investment
  infrastructureScore?: number; // 0-100
  talentAvailabilityScore?: number; // 0-100
  regulatory QualityScore?: number; // 0-100
  corruptionIndex?: number; // 0-100
  
  // Events that year
  majorPolicyChanges?: PolicyEvent[];
  geopoliticalEvents?: GeopoliticalEvent[];
  sectorShifts?: SectorShift[];
}

export interface PolicyEvent {
  id: string;
  year: number;
  country: string;
  title: string;
  type: 'tax_incentive' | 'trade_agreement' | 'regulatory' | 'infrastructure' | 'sector_support';
  description: string;
  affectedSectors: string[];
  expectedImpact: 'positive' | 'negative' | 'neutral';
  outcomeAfter5Years?: {
    result: 'met' | 'exceeded' | 'fell_short';
    actualImpact: string;
  };
}

export interface GeopoliticalEvent {
  year: number;
  country: string;
  eventType: 'war' | 'sanctions' | 'trade_disruption' | 'alliance_shift' | 'regime_change';
  description: string;
  affectedRegions: string[];
  economicImpactPercent?: number;
  durationMonths?: number;
}

export interface SectorShift {
  year: number;
  region: string;
  sector: string;
  change: 'emerged' | 'declined' | 'matured' | 'disrupted';
  causeFactors: string[];
  resultingOpportunities?: string[];
}

export interface PrecedentMatch {
  caseStudyId: string;
  matchStrength: number; // 0-100
  similarity: {
    regionPhase: number; // 0-100
    sectorStage: number; // 0-100
    economicContext: number; // 0-100
    overall: number; // 0-100
  };
  historicalCase: {
    year: number;
    region: string;
    sector: string;
    entity: string;
    strategy: string;
    outcome: 'success' | 'failure' | 'partial_success';
    timeline: {
      startYear: number;
      endYear: number;
      durationYears: number;
    };
  };
  applicableFactors: {
    successFactors: string[];
    warnings: string[];
    timingConsiderations: string[];
  };
  probabilityOfSuccess: number; // 0-100
}

export interface TemporalAnalysis {
  regionProfile: RegionProfile;
  analysisYear: number;
  
  currentPhases: {
    overall: 'nascent' | 'emerging' | 'developing' | 'mature' | 'post_mature';
    bySeactor: Record<string, 'nascent' | 'emerging' | 'developing' | 'mature'>;
  };
  
  typicalProgression: {
    currentPhase: string;
    nextPhaseIn: number; // years
    historicalPace: number; // years typically spent in this phase
    factors: string[]; // what accelerates/slows progression
  };
  
  historicalComparables: {
    similarRegionsAtThisStage: Array<{
      region: string;
      year: number;
      whatHappenedNext: string;
      investments: string[];
    }>;
  };
}

export interface SectorMaturityCycle {
  sector: string;
  region: string;
  
  phases: Array<{
    phase: 'nascent' | 'emerging' | 'developing' | 'mature';
    yearBegan?: number;
    yearEnded?: number;
    characteristics: string[];
    typicalDurationYears: number;
    criticalSuccessFactors: string[];
    capitalRequiredBillionUSD: number;
    jobsCreatedEstimate: number;
    requiredInfrastructure: string[];
  }>;
  
  nextPhaseIndicators: string[]; // signals showing advancement to next phase
}

export interface CaseStudy {
  id: string;
  title: string;
  year: number;
  region: string;
  country: string;
  sector: string;
  entity: string;
  entityType: 'company' | 'government' | 'ppp' | 'foreign_investor';
  
  context: {
    regionalPhase: string;
    economicCondition: string;
    policyEnvironment: string;
    keyFactors: string[];
  };
  
  strategy: string;
  investmentSize: number; // USD millions
  timeline: {
    announcement: number;
    startConstruction?: number;
    operationalStart: number;
    fullCapacity?: number;
  };
  
  outcomes: {
    result: 'success' | 'failure' | 'partial_success' | 'stalled';
    roiAchieved?: number; // as multiple (e.g., 1.5x)
    jobsCreated?: number;
    gdpImpact?: number; // as % growth
    secondaryEffects: string[];
    lessons: string[];
  };
  
  source: string; // Wikipedia, World Bank report, etc.
}

// Update ReportParameters to include historical analysis fields
export interface ReportParameters {
  // ... existing fields ...
  
  // NEW: Historical analysis
  includeHistoricalAnalysis?: boolean;
  historicalContextYearsBack?: number; // 5, 10, 20, 50, 100
  precedentMatchThreshold?: number; // 0-100, e.g., 70 means 70%+ similarity
  temporalAnalysisDepth?: 'shallow' | 'standard' | 'deep';
  
  // NEW: Scenario analysis
  scenarioMode?: boolean;
  scenarios?: Array<{
    name: string;
    description: string;
    assumptions: string[];
  }>;
}
```

### 1.2 Add Historical Data Constants

Create `constants-historical.ts`:

```typescript
export const HISTORICAL_CASE_STUDIES: CaseStudy[] = [
  {
    id: 'case_singapore_port_1980s',
    title: 'Port Klang Expansion & Regional Hub Strategy',
    year: 1980,
    region: 'Southeast Asia',
    country: 'Malaysia',
    sector: 'Maritime & Logistics',
    entity: 'Port Authority Malaysia',
    entityType: 'government',
    
    context: {
      regionalPhase: 'Emerging',
      economicCondition: 'Post-independence, rapid industrialization beginning',
      policyEnvironment: 'Government-led infrastructure investment, FDI incentives',
      keyFactors: ['Strategic location', 'Government backing', 'Competitive vs Singapore port']
    },
    
    strategy: 'Deep-water port capacity expansion to compete with Singapore & attract regional trade',
    investmentSize: 500, // $500M
    timeline: {
      announcement: 1980,
      startConstruction: 1982,
      operationalStart: 1986,
      fullCapacity: 1995
    },
    
    outcomes: {
      result: 'success',
      roiAchieved: 2.3,
      jobsCreated: 15000,
      gdpImpact: 1.2,
      secondaryEffects: [
        'Enabled 300+ logistics companies to establish',
        'Attracted automotive manufacturing (container exports)',
        'Made Malaysia competitive for transshipment'
      ],
      lessons: [
        'Port infrastructure takes 10-15 years to become competitive',
        'Government backing critical for long-term ROI',
        'Regional positioning matters more than cost alone',
        'Secondary industries (logistics, warehousing) take time to develop'
      ]
    },
    
    source: 'World Bank Infrastructure Case Studies'
  },
  
  // ... add 50-100 more case studies ...
];

export const REGIONAL_DEVELOPMENT_PHASES = {
  'nascent': {
    characteristics: [
      'No infrastructure',
      'No regulatory framework',
      'High corruption',
      'Limited talent pool'
    ],
    typicalDuration: 3,
    keySuccessFactors: [
      'Government commitment',
      'Initial foreign investor confidence',
      'Security & stability',
      'Basic infrastructure (port or airport)'
    ]
  },
  'emerging': {
    characteristics: [
      'Basic infrastructure in place',
      'Early regulatory framework',
      'Improving governance',
      'Growing talent pool'
    ],
    typicalDuration: 7,
    keySuccessFactors: [
      'Competitive advantage (tax, location)',
      'Cluster formation (3+ similar companies)',
      'Skill development programs',
      'Trade agreements'
    ]
  },
  // ... etc
};

// Sector maturity in specific regions
export const SECTOR_MATURITY_TIMELINE: Record<string, SectorMaturityCycle> = {
  'manufacturing_southeast_asia': {
    sector: 'Manufacturing',
    region: 'Southeast Asia',
    phases: [
      {
        phase: 'nascent',
        yearBegan: 1970,
        yearEnded: 1980,
        typicalDurationYears: 10,
        characteristics: ['Basic assembly only', 'Low wages primary draw'],
        criticalSuccessFactors: [
          'Stable government',
          'Port access',
          'Tariff-free trade zones'
        ],
        capitalRequiredBillionUSD: 0.05,
        jobsCreatedEstimate: 1000,
        requiredInfrastructure: ['Port', 'Special Economic Zone', 'Basic roads']
      },
      // ... more phases
    ],
    // ...
  }
};
```

### 1.3 Implement Precedent Matching Engine

Create `services/precedentEngine.ts`:

```typescript
export const PrecedentMatchingEngine = {
  
  findMatches: (params: ReportParameters, threshold: number = 70): PrecedentMatch[] => {
    const caseStudies = HISTORICAL_CASE_STUDIES;
    
    const matches = caseStudies
      .map(caseStudy => calculateMatchScore(params, caseStudy))
      .filter(match => match.similarity.overall >= threshold)
      .sort((a, b) => b.similarity.overall - a.similarity.overall)
      .slice(0, 5); // Top 5 matches
    
    return matches;
  },
  
  calculateMatchScore: (params: ReportParameters, caseStudy: CaseStudy): PrecedentMatch => {
    
    // Score 1: Regional phase match
    const regionPhaseScore = calculateRegionPhaseMatch(params, caseStudy);
    
    // Score 2: Sector stage match
    const sectorScore = calculateSectorMatch(params, caseStudy);
    
    // Score 3: Economic context match
    const economicScore = calculateEconomicContextMatch(params, caseStudy);
    
    // Score 4: Entity type match
    const entityScore = calculateEntityTypeMatch(params, caseStudy);
    
    // Score 5: Timeline feasibility
    const timelineScore = calculateTimelineFeasibility(params, caseStudy);
    
    const overallScore = (
      regionPhaseScore * 0.25 +
      sectorScore * 0.25 +
      economicScore * 0.20 +
      entityScore * 0.15 +
      timelineScore * 0.15
    );
    
    return {
      caseStudyId: caseStudy.id,
      matchStrength: overallScore,
      similarity: {
        regionPhase: regionPhaseScore,
        sectorStage: sectorScore,
        economicContext: economicScore,
        overall: overallScore
      },
      historicalCase: {
        year: caseStudy.year,
        region: caseStudy.region,
        sector: caseStudy.sector,
        entity: caseStudy.entity,
        strategy: caseStudy.strategy,
        outcome: caseStudy.outcomes.result,
        timeline: {
          startYear: caseStudy.timeline.startConstruction || caseStudy.timeline.announcement,
          endYear: caseStudy.timeline.fullCapacity || caseStudy.timeline.operationalStart,
          durationYears: 
            (caseStudy.timeline.fullCapacity || caseStudy.timeline.operationalStart) -
            (caseStudy.timeline.startConstruction || caseStudy.timeline.announcement)
        }
      },
      applicableFactors: {
        successFactors: caseStudy.outcomes.lessons.filter(l => !l.includes('avoid')),
        warnings: caseStudy.outcomes.lessons.filter(l => l.includes('avoid') || l.includes('risk')),
        timingConsiderations: [
          `Similar case took ${caseStudy.timeline.fullCapacity ? caseStudy.timeline.fullCapacity - caseStudy.timeline.announcement : 0} years to mature`,
          caseStudy.outcomes.secondaryEffects[0] || ''
        ]
      },
      probabilityOfSuccess: calculateSuccessProbability(caseStudy, params)
    };
  }
};

function calculateRegionPhaseMatch(params: ReportParameters, caseStudy: CaseStudy): number {
  const currentRegionPhase = getRegionPhase(params.region, params.country);
  const historicalPhase = caseStudy.context.regionalPhase;
  
  if (currentRegionPhase === historicalPhase) return 100;
  if (Math.abs(PHASE_LEVELS[currentRegionPhase] - PHASE_LEVELS[historicalPhase]) <= 1) return 75;
  return 40;
}

const PHASE_LEVELS = {
  'nascent': 1,
  'emerging': 2,
  'developing': 3,
  'mature': 4,
  'post_mature': 5
};

// ... implement other scoring functions ...

function calculateSuccessProbability(caseStudy: CaseStudy, params: ReportParameters): number {
  let probability = caseStudy.outcomes.result === 'success' ? 75 : 25;
  
  // Adjust based on current market conditions
  const marketConditionAdjustment = params.riskTolerance === 'opportunistic' ? 10 : -10;
  
  return Math.min(100, Math.max(0, probability + marketConditionAdjustment));
}
```

---

## 2. NEXT WEEK

### 2.1 Implement Temporal Analysis Engine

```typescript
// services/temporalEngine.ts

export const TemporalAnalysisEngine = {
  
  analyzeRegionTemporalContext: (
    params: ReportParameters,
    historicalData: HistoricalRecord[]
  ): TemporalAnalysis => {
    
    const regionProfile = getRegionProfile(params.region, params.country);
    const recentData = historicalData.filter(
      d => d.region === params.region && d.year >= new Date().getFullYear() - 5
    );
    
    const currentPhase = determineCurrentPhase(regionProfile, recentData);
    const nextPhaseIndicators = getNextPhaseIndicators(currentPhase);
    const historicalComparables = findComparableRegions(currentPhase, historicalData);
    
    return {
      regionProfile,
      analysisYear: new Date().getFullYear(),
      currentPhases: {
        overall: currentPhase.overall,
        bySeactor: currentPhase.bySeactor
      },
      typicalProgression: {
        currentPhase: currentPhase.overall,
        nextPhaseIn: estimatePhaseAdvancement(currentPhase, recentData),
        historicalPace: getHistoricalPace(currentPhase),
        factors: nextPhaseIndicators
      },
      historicalComparables: historicalComparables.map(comp => ({
        region: comp.region,
        year: comp.year,
        whatHappenedNext: narrateNextDecade(comp, historicalData),
        investments: comp.majorSectors || []
      }))
    };
  }
};

function determineCurrentPhase(
  regionProfile: RegionProfile,
  recentData: HistoricalRecord[]
): { overall: string; bySeactor: Record<string, string> } {
  
  // Heuristic: combine infrastructure, talent, business environment
  const avgInfra = recentData.reduce((a, r) => a + (r.infrastructureScore || 50), 0) / recentData.length;
  const avgTalent = recentData.reduce((a, r) => a + (r.talentAvailabilityScore || 50), 0) / recentData.length;
  const avgRegulatory = recentData.reduce((a, r) => a + (r.regulatoryQualityScore || 50), 0) / recentData.length;
  
  const compositeScore = (avgInfra + avgTalent + avgRegulatory) / 3;
  
  let phase = 'emerging';
  if (compositeScore < 40) phase = 'nascent';
  if (compositeScore > 70) phase = 'developing';
  if (compositeScore > 85) phase = 'mature';
  
  return {
    overall: phase,
    bySeactor: {}  // Would populate from sector-specific data
  };
}
```

### 2.2 Build Historical Data Repository

Create initial dataset from public sources:
- World Bank data (1960-present)
- UN UNCTAD FDI records
- Trade statistics
- Infrastructure indices

```typescript
// services/mockDataGenerator-historical.ts

export const generateHistoricalDataset = (): HistoricalRecord[] => {
  // Start with 1995-2025 data for ~30 major regions
  // Fields: GDP, FDI, infrastructure scores, policy events
  
  return [
    {
      id: 'hist_sg_2000',
      year: 2000,
      region: 'Southeast Asia',
      country: 'Singapore',
      gdpBillionUSD: 92,
      gdpGrowthPercent: 9.7,
      fdiInflowMillionUSD: 5200,
      infrastructureScore: 85,
      talentAvailabilityScore: 80,
      regulatoryQualityScore: 90,
      majorPolicyChanges: [
        {
          title: 'Tech Hub 2025 Initiative',
          type: 'sector_support',
          description: 'Government invested in R&D tax credits',
          affectedSectors: ['Technology', 'Semiconductors']
        }
      ]
    },
    // ... 100+ more records
  ];
};
```

---

## 3. IMPLEMENTATION CHECKLIST

- [ ] Add historical data types to `types.ts`
- [ ] Create `constants-historical.ts` with case studies (start with 20-30)
- [ ] Implement `PrecedentMatchingEngine` in `services/`
- [ ] Implement `TemporalAnalysisEngine` in `services/`
- [ ] Generate historical dataset (mock or real data)
- [ ] Create `HistoricalContextStep` component
- [ ] Create `PrecedentMatchesComponent`
- [ ] Update `MainCanvas.tsx` workflow to include historical analysis
- [ ] Update report generation to cite precedent
- [ ] Update letter generation to reference historical context
- [ ] Add historical data visualization
- [ ] Write unit tests for matching algorithms
- [ ] Build admin panel for case study management

---

## 4. API INTEGRATION POINTS

### Where to use Google Gemini API:
1. **Narrative Generation** - Turn precedent matches into prose
2. **Pattern Recognition** - Identify novel patterns in historical data
3. **Risk Assessment** - Analyze risks based on historical events
4. **Scenario Modeling** - Generate "what-if" scenarios
5. **Letter Personalization** - Create context-aware outreach letters

Example:
```typescript
export const generateHistoricalNarrative = async (
  precedentMatch: PrecedentMatch,
  params: ReportParameters
): Promise<string> => {
  
  const prompt = `
    A company similar to ${params.organizationName} attempted
    expansion to ${params.region} in ${precedentMatch.historicalCase.year}
    with result: ${precedentMatch.historicalCase.outcome}.
    
    Key factors:  ${precedentMatch.applicableFactors.successFactors.join(', ')}
    Warnings: ${precedentMatch.applicableFactors.warnings.join(', ')}
    
    Generate a 2-paragraph narrative explaining these precedents
    in the context of today's ${params.region} market.
  `;
  
  const response = await genAI.generateContent(prompt);
  return response.response.text();
};
```

---

**NEXT STEPS:**
1. Review this doc in team
2. Approve historical data sources
3. Assign implementation tasks per section
4. Set up database schema for historical data
5. Begin case study collection

