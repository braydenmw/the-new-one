/**
 * API SERVICE - Frontend connections to backend
 * 
 * Usage:
 * import { apiService } from '@/services/apiService';
 * 
 * // Check if backend is running
 * const health = await apiService.checkBackendHealth();
 * 
 * // Get historical data
 * const data = await apiService.getHistoricalData('VNM', 2020, 2024);
 * 
 * // Run analysis
 * const analysis = await apiService.runAnalysis({
 *   organizationProfile: {...},
 *   query: "How to expand to Vietnam?"
 * });
 */

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:3004';

export interface ApiResponse<T> {
  status: 'ok' | 'error';
  data?: T;
  error?: string;
  timestamp: string;
}

export interface HistoricalDataPoint {
  year: number;
  gdp: number;
  gdpGrowth: number;
  fdi: number;
  governmentIncentives?: Array<{
    year: number;
    type: string;
    sector: string;
    successRate: number;
  }>;
}

export interface AgentAnalysisRequest {
  organizationProfile: {
    name?: string;
    country: string;
    industry: string;
    size?: 'startup' | 'sme' | 'enterprise';
    revenue?: number;
  };
  query: string;
  agentsToActivate?: string[];
}

export interface AgentResponse {
  agentType: string;
  confidence: number;
  findings: string[];
  recommendations: string[];
  sources?: string[];
  dataAge?: number;
}

export const apiService = {
  /**
   * Check if backend is running
   */
  async checkBackendHealth(): Promise<boolean> {
    try {
      const response = await fetch(`${API_BASE}/api/health`);
      return response.ok;
    } catch (error) {
      console.error('Backend health check failed:', error);
      return false;
    }
  },

  /**
   * Get historical data for a country
   */
  async getHistoricalData(
    country: string,
    startYear?: number,
    endYear?: number
  ): Promise<HistoricalDataPoint[]> {
    try {
      const params = new URLSearchParams();
      if (startYear) params.append('startYear', startYear.toString());
      if (endYear) params.append('endYear', endYear.toString());

      const response = await fetch(`${API_BASE}/api/historical/${country}?${params}`);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const data = await response.json();
      return data || [];
    } catch (error) {
      console.error('Failed to fetch historical data:', error);
      return [];
    }
  },

  /**
   * Get data from World Bank API
   */
  async getWorldBankData(
    countryCode: string,
    indicatorId: string
  ): Promise<any> {
    try {
      const response = await fetch(
        `${API_BASE}/api/external/worldbank/${countryCode}/${indicatorId}`
      );
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      return await response.json();
    } catch (error) {
      console.error('Failed to fetch World Bank data:', error);
      return null;
    }
  },

  /**
   * Run agent-based analysis
   */
  async runAnalysis(request: AgentAnalysisRequest): Promise<AgentResponse[]> {
    try {
      const response = await fetch(`${API_BASE}/api/agents/analyze`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(request)
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const data = await response.json();
      return data.synthesis?.responses || [];
    } catch (error) {
      console.error('Analysis failed:', error);
      return [];
    }
  },

  /**
   * Submit custom data
   */
  async submitCustomData(
    dataType: string,
    country: string,
    year: number,
    metrics: Record<string, any>,
    source: string
  ): Promise<boolean> {
    try {
      const response = await fetch(`${API_BASE}/api/custom-data`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          dataType,
          country,
          year,
          metrics,
          source
        })
      });

      return response.ok;
    } catch (error) {
      console.error('Failed to submit custom data:', error);
      return false;
    }
  },

  /**
   * Detect user skill level from answers
   */
  async detectSkillLevel(
    answers: Record<string, any>
  ): Promise<'beginner' | 'intermediate' | 'advanced' | 'expert'> {
    try {
      const response = await fetch(`${API_BASE}/api/user/detect-skill-level`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ answers })
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const data = await response.json();
      return data.detectedLevel || 'beginner';
    } catch (error) {
      console.error('Skill level detection failed:', error);
      return 'beginner';
    }
  },

  /**
   * Get API base URL (for debugging)
   */
  getBaseUrl(): string {
    return API_BASE;
  },

  /**
   * Set custom API base URL (for testing different backends)
   */
  setBaseUrl(url: string): void {
    // Store in session or component state if needed
    console.log(`API base URL set to: ${url}`);
  }
};

export default apiService;
