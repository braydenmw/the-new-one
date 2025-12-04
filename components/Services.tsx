import React from 'react';
import { Network, BarChart3, TrendingUp, AlertTriangle, Globe, History, Database, Cpu, Layers } from 'lucide-react';
import { Service } from '../types';

const engines: Service[] = [
  {
    id: 'ivas',
    title: 'IVAS™ Engine',
    subtitle: 'Time-to-Value Calculation',
    description: 'The Investment Viability Assessment Score (IVAS™) calculates not just if an investment can be deployed, but how fast it becomes productive. It models the real-world friction of bureaucracy, infrastructure, and partner capability to give you a true timeline.',
    icon: <BarChart3 className="h-8 w-8 text-bw-gold" />,
  },
  {
    id: 'spi',
    title: 'SPI™ Engine',
    subtitle: 'Partnership Survival Probability',
    description: 'The Strategic Partnership Index (SPI™) moves beyond basic due diligence. It calculates the mathematical probability of a partnership\'s long-term survival by stress-testing it against a century of historical, cultural, and operational data.',
    icon: <Network className="h-8 w-8 text-bw-gold" />,
  },
  {
    id: 'scf',
    title: 'SCF™ Engine',
    subtitle: 'Economic Ripple-Effect Modeling',
    description: 'The Strategic Cash Flow (SCF™) engine projects the true "knock-on effect" of capital. This non-linear model simulates the second and third-order economic impacts, revealing the full value an investment creates across a regional ecosystem.',
    icon: <TrendingUp className="h-8 w-8 text-bw-gold" />,
  },
];

export const Services: React.FC = () => {
  return (
    <section id="nexus-core" className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0 0 L100 100 M100 0 L0 100" stroke="black" strokeWidth="0.5" />
          </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-bw-navy text-white text-xs font-bold uppercase tracking-widest mb-4">
             <Cpu size={12} className="text-bw-gold" /> System Capabilities
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-bw-navy mb-6">
            An Engine, Not an Opinion.
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Nexus OS is a full-spectrum intelligence stack comprising <strong>19 proprietary analytical cores</strong>. These are not black-box algorithms; they are purpose-built models designed to answer the specific questions that block investment in non-traditional markets.
          </p>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We built them by reverse-engineering a century of economic failures—identifying why deals collapse, why partnerships fail, and why value is chronically misunderstood. Each core is a direct answer to a specific blind spot in the global economy.
          </p>
        </div>

        {/* The Engines */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {engines.map((engine) => (
            <div key={engine.id} className="group p-8 border border-gray-200 bg-white hover:border-bw-gold transition-all duration-500 rounded-sm relative shadow-sm hover:shadow-2xl">
              <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500">
                {React.cloneElement(engine.icon as React.ReactElement<{ className?: string }>, { className: 'h-40 w-40 text-bw-navy' })}
              </div>
              
              <div className="mb-8 p-4 bg-bw-light rounded-sm w-fit group-hover:bg-bw-navy transition-colors duration-300">
                {React.cloneElement(engine.icon as React.ReactElement<{ className?: string }>, { className: 'h-8 w-8 text-bw-navy group-hover:text-bw-gold transition-colors duration-300' })}
              </div>
              
              <div className="relative z-10">
                <h4 className="text-2xl font-serif font-bold text-bw-navy mb-2">{engine.title}</h4>
                <p className="text-xs font-bold text-bw-gold uppercase tracking-widest mb-6">{engine.subtitle}</p>
                <p className="text-gray-600 leading-relaxed text-sm border-l-2 border-gray-100 pl-4 group-hover:border-bw-gold transition-colors duration-300">
                  {engine.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Full Stack Context */}
        <div className="mt-20 bg-stone-900 text-white p-12 rounded-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-bw-gold/5 rounded-full blur-[100px] pointer-events-none"></div>
            
            <div className="relative z-10 grid md:grid-cols-12 gap-12 items-center">
                <div className="md:col-span-7">
                    <div className="flex items-center gap-3 mb-4">
                        <Layers className="w-5 h-5 text-bw-gold" />
                        <h3 className="text-bw-gold font-bold uppercase tracking-widest text-xs">The Full Stack</h3>
                    </div>
                    <h4 className="text-3xl font-serif font-bold mb-6 leading-tight text-white">
                        Engineered to Eliminate <br/>the Cost of Uncertainty.
                    </h4>
                    <p className="text-gray-400 leading-relaxed text-lg mb-6">
                        When data is missing, risk feels infinite. The BWGA System's 19 analytical cores were built to relieve that pressure. By asking the AI to reconstruct economic data from historical precedent, we turn "unknown" regions into calculated probabilities.
                    </p>
                    <p className="text-gray-400 leading-relaxed text-sm border-l-2 border-white/10 pl-4">
                        From Cultural Asymmetry (CCI) to Regulatory Friction (RFI), the system doesn't guess; it triangulates truth from fragmented signals.
                    </p>
                </div>
                
                <div className="md:col-span-5 grid gap-4">
                    <div className="bg-white/5 p-6 rounded border border-white/10 hover:bg-white/10 transition-colors">
                        <Database className="w-8 h-8 text-bw-gold mb-3" />
                        <div className="text-xl font-bold text-white">Validated Against History</div>
                        <p className="text-xs text-gray-500 mt-1">
                            Every engine is back-tested against 100 years of economic data to prove its ability to predict failure and identify hidden value.
                        </p>
                    </div>
                    <div className="bg-white/5 p-6 rounded border border-white/10 hover:bg-white/10 transition-colors">
                        <Globe className="w-8 h-8 text-blue-400 mb-3" />
                        <div className="text-xl font-bold text-white">Inference Engine for Data Voids</div>
                        <p className="text-xs text-gray-500 mt-1">
                            Where data is missing, the system infers economic structure from analogous markets, filling the information void that keeps capital away.
                        </p>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};