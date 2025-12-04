import React, { useMemo } from 'react';
import { TrendingUp, AlertTriangle, CheckCircle, Clock, DollarSign, Users, Target } from 'lucide-react';
import type { PrecedentMatch, ReportParameters } from '../types';
import { PrecedentMatchingEngine, CASE_STUDIES } from '../services/historicalDataEngine';

interface HistoricalContextProps {
  params: ReportParameters;
  isLoading?: boolean;
}

export const HistoricalContextComponent: React.FC<HistoricalContextProps> = ({ 
  params, 
  isLoading = false 
}) => {
  
  // Generate precedent matches from params
  const precedentMatches = useMemo(() => {
    return PrecedentMatchingEngine.findMatches(params, 0.65);
  }, [params]);

  const bestMatch = precedentMatches[0];

  if (!bestMatch) {
    return (
      <div className="bg-gradient-to-br from-stone-50 to-stone-100 border-2 border-dashed border-stone-300 rounded-xl p-6 text-center">
        <AlertTriangle className="w-8 h-8 text-stone-400 mx-auto mb-3" />
        <p className="text-stone-600 font-semibold">No Historical Precedents Found</p>
        <p className="text-xs text-stone-500 mt-1">Unable to find similar historical cases</p>
      </div>
    );
  }

  const similarityScore = bestMatch.similarity.overall;
  const confidenceColor = bestMatch.confidenceLevel === 'high' ? 'green' :
                          bestMatch.confidenceLevel === 'medium' ? 'amber' : 'red';

  return (
    <div className="space-y-4">
      {/* Header - Most Similar Case */}
      <div className={`bg-gradient-to-r from-${confidenceColor}-50 to-${confidenceColor}-100 border-2 border-${confidenceColor}-300 rounded-xl p-6`}>
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-lg font-bold text-stone-900 mb-1">
              📚 Historical Precedent Identified
            </h3>
            <p className="text-sm text-stone-600">
              Similar situation: <span className="font-semibold">{bestMatch.historicalCase.title}</span>
            </p>
          </div>
          <div className={`px-4 py-2 bg-${confidenceColor}-200 text-${confidenceColor}-900 rounded-lg font-bold text-sm`}>
            {Math.round(similarityScore)}% Match
          </div>
        </div>

        <div className="bg-white/60 rounded-lg p-4 space-y-3">
          <div className="flex items-start gap-3">
            <Users className="w-5 h-5 text-stone-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-semibold text-stone-600 uppercase">Entity & Sector</p>
              <p className="text-sm font-bold text-stone-900">
                {bestMatch.historicalCase.entity} • {bestMatch.historicalCase.sector}
              </p>
              <p className="text-xs text-stone-500">
                {bestMatch.historicalCase.country}, {bestMatch.historicalCase.year}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Target className="w-5 h-5 text-stone-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-semibold text-stone-600 uppercase">Strategy</p>
              <p className="text-sm text-stone-700">{bestMatch.historicalCase.strategy}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-2 border-t border-stone-200">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <DollarSign className="w-4 h-4 text-emerald-600" />
                <span className="text-xs font-bold text-emerald-700">Investment</span>
              </div>
              <p className="text-sm font-bold text-stone-900">
                ${bestMatch.historicalCase.investmentSizeMillionUSD}M
              </p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Users className="w-4 h-4 text-blue-600" />
                <span className="text-xs font-bold text-blue-700">Jobs Created</span>
              </div>
              <p className="text-sm font-bold text-stone-900">
                {(bestMatch.historicalCase.outcomes.jobsCreated || 0).toLocaleString()}
              </p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <TrendingUp className="w-4 h-4 text-purple-600" />
                <span className="text-xs font-bold text-purple-700">ROI</span>
              </div>
              <p className="text-sm font-bold text-stone-900">
                {bestMatch.historicalCase.outcomes.roiAchieved?.toFixed(1)}x
              </p>
            </div>
          </div>
        </div>

        {/* Outcome Badge */}
        <div className="mt-4 flex items-center gap-2">
          {bestMatch.historicalCase.outcomes.result === 'success' ? (
            <>
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className="text-sm font-bold text-green-700">Result: Success</span>
            </>
          ) : (
            <>
              <AlertTriangle className="w-5 h-5 text-red-600" />
              <span className="text-sm font-bold text-red-700">Result: {bestMatch.historicalCase.outcomes.result}</span>
            </>
          )}
        </div>
      </div>

      {/* Success Factors */}
      {bestMatch.applicableFactors.successFactors.length > 0 && (
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl p-6">
          <h4 className="font-bold text-green-900 mb-3 flex items-center gap-2">
            <CheckCircle className="w-5 h-5" />
            Success Factors From This Case
          </h4>
          <ul className="space-y-2">
            {bestMatch.applicableFactors.successFactors.slice(0, 4).map((factor, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm">
                <span className="text-green-600 font-bold mt-1">✓</span>
                <span className="text-green-800">{factor}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Warnings & Lessons */}
      {bestMatch.applicableFactors.warnings.length > 0 && (
        <div className="bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-200 rounded-xl p-6">
          <h4 className="font-bold text-red-900 mb-3 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            Warnings & Lessons From This Case
          </h4>
          <ul className="space-y-2">
            {bestMatch.applicableFactors.warnings.slice(0, 4).map((warning, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm">
                <span className="text-red-600 font-bold mt-1">⚠</span>
                <span className="text-red-800">{warning}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Timeline Considerations */}
      {bestMatch.applicableFactors.timingConsiderations.length > 0 && (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl p-6">
          <h4 className="font-bold text-blue-900 mb-3 flex items-center gap-2">
            <Clock className="w-5 h-5" />
            Timeline & Execution Considerations
          </h4>
          <div className="space-y-2 text-sm text-blue-800">
            {bestMatch.applicableFactors.timingConsiderations.map((consideration, idx) => (
              <p key={idx} className="flex items-start gap-2">
                <span className="text-blue-600 font-bold">•</span>
                {consideration}
              </p>
            ))}
            {bestMatch.timeToMaturity && (
              <p className="flex items-start gap-2 mt-3 pt-3 border-t border-blue-200">
                <span className="text-blue-600 font-bold">⏱</span>
                <span>
                  Expected time to full operational capacity: <strong>{bestMatch.timeToMaturity}-{bestMatch.timeToMaturity + 2} years</strong>
                </span>
              </p>
            )}
          </div>
        </div>
      )}

      {/* Success Probability */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border-2 border-indigo-200 rounded-xl p-6">
        <h4 className="font-bold text-indigo-900 mb-4">Probability Assessment</h4>
        
        <div className="space-y-3">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-indigo-900">Success Probability (Based on Historical Precedent)</span>
              <span className="text-lg font-bold text-indigo-700">{Math.round(bestMatch.probabilityOfSuccess)}%</span>
            </div>
            <div className="w-full bg-indigo-200 rounded-full h-2 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full transition-all"
                style={{ width: `${bestMatch.probabilityOfSuccess}%` }}
              />
            </div>
          </div>

          <div className="text-xs text-indigo-700 mt-3 pt-3 border-t border-indigo-200">
            <p>
              This probability is derived from {bestMatch.historicalCase.outcomes.result === 'success' ? 'a successful' : 'a'} historical case with {Math.round(bestMatch.similarity.overall)}% similarity to your current situation.
            </p>
            <p className="mt-2">
              <strong>Confidence Level:</strong> <span className="capitalize font-bold">{bestMatch.confidenceLevel}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Alternative Matches */}
      {precedentMatches.length > 1 && (
        <div className="bg-stone-50 border-2 border-stone-200 rounded-xl p-6">
          <h4 className="font-bold text-stone-900 mb-3">Other Similar Historical Cases</h4>
          <div className="space-y-2">
            {precedentMatches.slice(1, 4).map((match, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 bg-white rounded-lg border border-stone-200">
                <div className="flex-1">
                  <p className="text-sm font-semibold text-stone-900">{match.historicalCase.title}</p>
                  <p className="text-xs text-stone-500">
                    {match.historicalCase.country}, {match.historicalCase.year} • {match.historicalCase.outcomes.result}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-stone-600">{Math.round(match.similarity.overall)}% match</p>
                  <p className="text-xs text-stone-500">{Math.round(match.probabilityOfSuccess)}% success prob.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Investment Profile Summary */}
      <div className="bg-gradient-to-r from-slate-700 to-slate-900 text-white rounded-xl p-6">
        <h4 className="font-bold mb-3">Investment Profile Summary</h4>
        <p className="text-sm leading-relaxed">
          {bestMatch.applicableFactors.investmentProfile}
        </p>
        <div className="mt-4 pt-4 border-t border-slate-600 text-xs text-slate-300">
          Based on historical precedent analysis. Actual results may vary based on market conditions and execution.
        </div>
      </div>
    </div>
  );
};

export default HistoricalContextComponent;
