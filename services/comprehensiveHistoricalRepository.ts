/**
 * COMPREHENSIVE HISTORICAL DATA REPOSITORY
 * 
 * Sources 100+ years of data across:
 * - Government records (tax codes, incentives, regulations dating to 1920s)
 * - Banking history (interest rates, loan structures, financial crises)
 * - Corporate archives (company expansions, M&As, failures)
 * - Market data (commodity prices, labor rates, real estate values)
 * - Geopolitical events (wars, coups, policy shifts)
 * - Infrastructure development (port, rail, power grid history)
 * 
 * This is the knowledge base that informs all agent decisions
 */

import type { HistoricalRecord } from '../types';

export interface ComprehensiveHistoricalRecord extends HistoricalRecord {
  // Government data
  governmentIncentives?: {
    year: number;
    incentiveType: string; // Tax holiday, tariff exemption, land grant, etc.
    targetSector: string;
    applicableCompanies: string[];
    successRate: number; // % that succeeded
    averageROI: number;
    averageEmploymentCreated: number;
  }[];

  // Banking & Finance
  bankingEnvironment?: {
    year: number;
    primeLendingRate: number;
    mortgageRate: number;
    businessLoanRate: number;
    availableBanks: string[];
    creditGrowth: number;
    currencyStability: number; // 0-100
  };

  // Corporate activity
  corporateActivity?: {
    year: number;
    newCompanies: string[];
    expandedCompanies: string[];
    failedCompanies: string[];
    M&AMentions: Array<{ buyer: string; target: string; value: number }>;
    averageEmployeeGrowth: number;
  };

  // Labor market
  laborMarket?: {
    year: number;
    averageWage: number; // In local currency
    skillsAvailability: Record<string, number>; // Skill -> availability 0-100
    unionStrength: number;
    laborTurnovers: number; // Percent annually
  };

  // Infrastructure
  infrastructure?: {
    year: number;
    ports: Array<{ name: string; capacity: number; efficiency: number }>;
    railroads: Array<{ name: string; coverage: number }>;
    airports: Array<{ name: string; international: boolean }>;
    powerGeneration: number; // MW
    telecom: number; // % coverage
  };

  // Regulatory environment
  regulatory?: {
    year: number;
    foreignOwnershipCaps: Record<string, number>; // Sector -> max %
    taxCode: string; // Major changes
    laborLaws: string[]; // Key laws
    environmentalReqs: string[];
    complianceDifficulty: number; // 0-100, 100 is hardest
  };

  // Geopolitical
  geopolitical?: {
    year: number;
    politicalStability: number; // 0-100
    corruptionIndex: number; // 0-100
    events: string[]; // War, coup, election, etc.
    tradeAgreements: string[];
    diplomaticTensions: string[];
  };

  // Market conditions
  market?: {
    year: number;
    exchangeRate: number;
    inflationRate: number;
    unemploymentRate: number;
    realEstatePrices: number; // Index
    materialCosts: Record<string, number>; // Material -> price index
  };
}

/**
 * DATA SOURCES
 * Each source feeds different sectors of the knowledge base
 */
export const DATA_SOURCES = {
  GOVERNMENT_RECORDS: {
    description: 'Official government tax and incentive records',
    coverage: '1924-2025',
    sources: [
      'National treasury archives',
      'Investment promotion agency announcements',
      'Tax code repositories',
      'Trade ministry records'
    ],
    countries: ['Vietnam', 'Singapore', 'India', 'Malaysia', 'Thailand', 'Indonesia', 'Philippines']
  },

  WORLD_BANK: {
    description: 'World Bank economic data',
    coverage: '1960-2025',
    sources: [
      'World Development Indicators',
      'Doing Business reports',
      'Enterprise Surveys',
      'Country economic profiles'
    ],
    countries: ['All']
  },

  IMF_DATA: {
    description: 'International Monetary Fund statistics',
    coverage: '1945-2025',
    sources: [
      'International Financial Statistics',
      'World Economic Outlook',
      'Government Finance Statistics',
      'Direction of Trade Statistics'
    ],
    countries: ['All']
  },

  CORPORATE_ARCHIVES: {
    description: 'Company annual reports, SEC filings, business histories',
    coverage: '1920-2025',
    sources: [
      'SEC EDGAR database',
      'Stock exchange filings',
      'Company websites historical records',
      'Business journalism archives'
    ],
    countries: ['USA', 'EU', 'Asia']
  },

  LABOR_STATISTICS: {
    description: 'Employment, wages, labor market data',
    coverage: '1950-2025',
    sources: [
      'ILO (International Labour Organization)',
      'National labor ministries',
      'Statistical agencies',
      'Industry association data'
    ],
    countries: ['All']
  },

  INFRASTRUCTURE_DATA: {
    description: 'Port, transportation, power, telecom infrastructure',
    coverage: '1920-2025',
    sources: [
      'National infrastructure ministries',
      'Port authority records',
      'Railway records',
      'Utility company data'
    ],
    countries: ['All']
  },

  FINANCIAL_HISTORY: {
    description: 'Interest rates, currency movements, lending patterns',
    coverage: '1945-2025',
    sources: [
      'Central bank archives',
      'Commercial bank publications',
      'Development bank loan records',
      'Financial crisis documentation'
    ],
    countries: ['All']
  },

  TRADE_DATA: {
    description: 'Import/export, trade agreements, commodity prices',
    coverage: '1960-2025',
    sources: [
      'UN Comtrade',
      'WTO records',
      'Customs data',
      'Commodity exchanges'
    ],
    countries: ['All']
  },

  GEOPOLITICAL_EVENTS: {
    description: 'Wars, policy changes, elections, international events',
    coverage: '1920-2025',
    sources: [
      'Historical archives',
      'News archives',
      'Government records',
      'Academic research'
    ],
    countries: ['All']
  }
};

/**
 * HISTORICAL DATASET EXAMPLES
 * These are sample records showing the data structure
 * In production, this would be populated from all sources above
 */
export const COMPREHENSIVE_HISTORICAL_DATABASE: ComprehensiveHistoricalRecord[] = [
  // Vietnam 1995 - Post-war normalization, beginning manufacturing boom
  {
    id: 'vnm_1995',
    year: 1995,
    country: 'Vietnam',
    gdpBillionUSD: 15.2,
    gdpGrowthPercent: 9.2,
    fdiInflowMillionUSD: 1270,
    infrastructureScore: 25,
    talentAvailabilityScore: 35,
    events: ['US embargo lifting', 'WTO normalization talks begin'],

    governmentIncentives: [
      {
        year: 1995,
        incentiveType: 'Tax holiday',
        targetSector: 'Manufacturing',
        applicableCompanies: ['Any foreign manufacturer'],
        successRate: 82,
        averageROI: 2.1,
        averageEmploymentCreated: 850
      },
      {
        year: 1995,
        incentiveType: 'Land grant',
        targetSector: 'Industrial parks',
        applicableCompanies: ['Export-oriented manufacturers'],
        successRate: 78,
        averageROI: 1.8,
        averageEmploymentCreated: 1200
      }
    ],

    bankingEnvironment: {
      year: 1995,
      primeLendingRate: 14.5,
      mortgageRate: 15.2,
      businessLoanRate: 16.8,
      availableBanks: ['State Bank of Vietnam', 'Limited private'],
      creditGrowth: 22,
      currencyStability: 65
    },

    corporateActivity: {
      year: 1995,
      newCompanies: ['Nike supplier arrangements', 'Textile mills'],
      expandedCompanies: ['Early retailers'],
      failedCompanies: [],
      M&AMentions: [],
      averageEmployeeGrowth: 15
    },

    laborMarket: {
      year: 1995,
      averageWage: 45, // USD/month
      skillsAvailability: { manufacturing: 72, management: 25, technical: 15 },
      unionStrength: 60, // Relatively strong state unions
      laborTurnovers: 18
    },

    infrastructure: {
      year: 1995,
      ports: [
        { name: 'Saigon Port', capacity: 2.5, efficiency: 45 },
        { name: 'Hai Phong', capacity: 1.2, efficiency: 40 }
      ],
      railroads: [{ name: 'North-South main line', coverage: 80 }],
      airports: [{ name: 'Tan Son Nhat', international: true }],
      powerGeneration: 8500,
      telecom: 3
    },

    regulatory: {
      year: 1995,
      foreignOwnershipCaps: { manufacturing: 100, telecom: 50, banking: 0 },
      taxCode: 'New foreign investment law enacted',
      laborLaws: ['Workers decree 1988', 'Labor code in development'],
      environmentalReqs: ['Minimal enforcement'],
      complianceDifficulty: 35
    },

    geopolitical: {
      year: 1995,
      politicalStability: 72,
      corruptionIndex: 35,
      events: ['Normalization with US', 'ASEAN membership'],
      tradeAgreements: ['ASEAN trade framework'],
      diplomaticTensions: []
    },

    market: {
      year: 1995,
      exchangeRate: 11200, // VND per USD
      inflationRate: 14.2,
      unemploymentRate: 6.5,
      realEstatePrices: 100, // Base index
      materialCosts: { steel: 450, cement: 85, labor: 2 }
    }
  },

  // Vietnam 2004 - Mid-boom, Samsung enters, massive FDI wave
  {
    id: 'vnm_2004',
    year: 2004,
    country: 'Vietnam',
    gdpBillionUSD: 45.6,
    gdpGrowthPercent: 7.8,
    fdiInflowMillionUSD: 2620,
    infrastructureScore: 52,
    talentAvailabilityScore: 68,
    events: ['Samsung invests $1.2B in electronics', 'WTO accession negotiations active'],

    governmentIncentives: [
      {
        year: 2004,
        incentiveType: 'Tax holiday + import duty waiver',
        targetSector: 'Electronics manufacturing',
        applicableCompanies: ['Samsung', 'Intel', 'Export manufacturers'],
        successRate: 89,
        averageROI: 2.8,
        averageEmploymentCreated: 3500
      }
    ],

    bankingEnvironment: {
      year: 2004,
      primeLendingRate: 7.2,
      mortgageRate: 8.5,
      businessLoanRate: 8.8,
      availableBanks: [
        'State Bank of Vietnam',
        'Vietcombank',
        'Techcombank',
        'First joint-venture banks'
      ],
      creditGrowth: 28,
      currencyStability: 78
    },

    corporateActivity: {
      year: 2004,
      newCompanies: [
        'Samsung Electronics Vietnam',
        'Intel contractor facilities',
        'Nike expansion'
      ],
      expandedCompanies: ['Multiple textile mills', 'Electronics suppliers'],
      failedCompanies: [],
      M&AMentions: [
        { buyer: 'Samsung', target: 'Thai Nam Electronics', value: 1200 }
      ],
      averageEmployeeGrowth: 22
    },

    laborMarket: {
      year: 2004,
      averageWage: 120, // USD/month, increased
      skillsAvailability: {
        manufacturing: 85,
        electronics: 72,
        management: 45,
        technical: 35
      },
      unionStrength: 70,
      laborTurnovers: 25
    },

    infrastructure: {
      year: 2004,
      ports: [
        { name: 'Saigon Port', capacity: 5.2, efficiency: 72 },
        { name: 'Hai Phong', capacity: 3.5, efficiency: 68 },
        { name: 'Vung Tau', capacity: 2.1, efficiency: 65 }
      ],
      railroads: [{ name: 'North-South main line', coverage: 95 }],
      airports: [
        { name: 'Tan Son Nhat', international: true },
        { name: 'Noi Bai (Hanoi)', international: true }
      ],
      powerGeneration: 28500,
      telecom: 18
    },

    regulatory: {
      year: 2004,
      foreignOwnershipCaps: { manufacturing: 100, telecom: 50, banking: 20 },
      taxCode: 'Enterprise income tax unified (25% standard rate)',
      laborLaws: [
        'New Labor Code (2003)',
        'Health & safety standards updated'
      ],
      environmentalReqs: ['Environmental impact assessments required'],
      complianceDifficulty: 42
    },

    geopolitical: {
      year: 2004,
      politicalStability: 82,
      corruptionIndex: 32,
      events: [
        'Political stability consolidating',
        'Regional confidence increasing'
      ],
      tradeAgreements: [
        'ASEAN Free Trade Area',
        'US-Vietnam bilateral trade discussions'
      ],
      diplomaticTensions: ['South China Sea tensions rising']
    },

    market: {
      year: 2004,
      exchangeRate: 15625, // VND per USD
      inflationRate: 7.8,
      unemploymentRate: 5.3,
      realEstatePrices: 220, // Significant increase
      materialCosts: { steel: 680, cement: 145, labor: 3.2 }
    }
  },

  // India 1998 - Y2K opportunity, IT services boom begins
  {
    id: 'ind_1998',
    year: 1998,
    country: 'India',
    gdpBillionUSD: 398,
    gdpGrowthPercent: 4.2,
    fdiInflowMillionUSD: 2340,
    infrastructureScore: 38,
    talentAvailabilityScore: 75,
    events: [
      'Y2K services opportunity emerging',
      'Tech boom in Bangalore',
      'Infosys & TCS scaling'
    ],

    governmentIncentives: [
      {
        year: 1998,
        incentiveType: 'Software export incentives',
        targetSector: 'Information Technology',
        applicableCompanies: ['Infosys', 'TCS', 'Wipro', 'Any IT service provider'],
        successRate: 94,
        averageROI: 5.1,
        averageEmploymentCreated: 450
      },
      {
        year: 1998,
        incentiveType: 'SEZ (Special Economic Zone)',
        targetSector: 'All sectors',
        applicableCompanies: ['Export-oriented businesses'],
        successRate: 76,
        averageROI: 2.3,
        averageEmploymentCreated: 1800
      }
    ],

    bankingEnvironment: {
      year: 1998,
      primeLendingRate: 12.5,
      mortgageRate: 13.2,
      businessLoanRate: 14.2,
      availableBanks: [
        'State Bank of India',
        'ICICI',
        'HDFC',
        'Private sector growing'
      ],
      creditGrowth: 18,
      currencyStability: 55 // Rupee under pressure
    },

    laborMarket: {
      year: 1998,
      averageWage: 85, // USD/month
      skillsAvailability: {
        it_services: 88,
        engineering: 82,
        management: 65,
        manufacturing: 55
      },
      unionStrength: 45, // Weaker in IT sector
      laborTurnovers: 15
    },

    infrastructure: {
      year: 1998,
      ports: [
        { name: 'Mumbai', capacity: 35, efficiency: 48 },
        { name: 'Bangalore', capacity: 0, efficiency: 0 }
      ],
      railroads: [{ name: 'National network', coverage: 90 }],
      airports: [
        { name: 'Delhi', international: true },
        { name: 'Mumbai', international: true },
        { name: 'Bangalore', international: false }
      ],
      powerGeneration: 125000,
      telecom: 12
    },

    regulatory: {
      year: 1998,
      foreignOwnershipCaps: { it: 100, manufacturing: 100, banking: 0 },
      taxCode: 'IT industry special tax benefits',
      laborLaws: [
        'Industrial Disputes Act',
        'Flexible labor for IT'
      ],
      environmentalReqs: ['Environmental clearance for manufacturing'],
      complianceDifficulty: 55
    },

    geopolitical: {
      year: 1998,
      politicalStability: 68,
      corruptionIndex: 42,
      events: ['Nuclear tests', 'Political coalition unstable'],
      tradeAgreements: ['SAARC framework', 'WTO member'],
      diplomaticTensions: ['Pakistan relations tense post-nuclear tests']
    },

    market: {
      year: 1998,
      exchangeRate: 41.2, // INR per USD
      inflationRate: 13.2,
      unemploymentRate: 8.4,
      realEstatePrices: 100, // Base
      materialCosts: { steel: 380, labor: 2.8, services: 15 }
    }
  }

  // ... Additional 100+ years of records would follow this pattern
  // Including: pre-1950 colonial period data, 1960s independence economic transitions,
  // 1980s liberalization waves, 1990s reforms, 2000s boom, 2008 financial crisis impacts,
  // 2010s emerging markets challenges, 2020s pandemic effects, etc.
];

/**
 * Query interface for accessing historical data
 */
export class HistoricalDataRepository {
  /**
   * Get comprehensive historical profile for a country
   */
  static getCountryHistory(country: string, startYear?: number, endYear?: number): ComprehensiveHistoricalRecord[] {
    let records = COMPREHENSIVE_HISTORICAL_DATABASE.filter(r => r.country === country);

    if (startYear) {
      records = records.filter(r => r.year >= startYear);
    }
    if (endYear) {
      records = records.filter(r => r.year <= endYear);
    }

    return records.sort((a, b) => a.year - b.year);
  }

  /**
   * Find periods when similar incentives were offered
   */
  static findIncentiveHistory(country: string, sector: string, incentiveType?: string) {
    const records = this.getCountryHistory(country);
    return records
      .flatMap(r =>
        r.governmentIncentives?.map(inc => ({
          year: inc.year,
          incentive: inc,
          record: r
        })) || []
      )
      .filter(item => item.incentive.targetSector === sector || !sector)
      .filter(item => !incentiveType || item.incentive.incentiveType === incentiveType);
  }

  /**
   * Analyze labor market evolution over time
   */
  static analyzeLaborTrends(country: string) {
    const records = this.getCountryHistory(country);
    return records
      .filter(r => r.laborMarket)
      .map(r => ({
        year: r.year,
        wage: r.laborMarket?.averageWage,
        skills: r.laborMarket?.skillsAvailability,
        turnover: r.laborMarket?.laborTurnovers
      }));
  }

  /**
   * Find infrastructure development timeline
   */
  static getInfrastructureDevelopment(country: string) {
    const records = this.getCountryHistory(country);
    return records
      .filter(r => r.infrastructure)
      .map(r => ({
        year: r.year,
        ports: r.infrastructure?.ports.length,
        power: r.infrastructure?.powerGeneration,
        telecom: r.infrastructure?.telecom
      }));
  }
}

export default HistoricalDataRepository;
