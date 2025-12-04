import React, { useEffect, useState } from 'react';
import { ArrowDown, Layers, Scan, Zap, Activity, Database, Radio } from 'lucide-react';
import { motion } from 'framer-motion';

interface HeroProps {
  onOpenSystem: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenSystem }) => {
  const [scanLine, setScanLine] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setScanLine((prev) => (prev + 1) % 100);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-hidden flex items-center bg-bw-navy">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2600&q=80" 
          alt="Urban Complexity" 
          className="w-full h-full object-cover opacity-20 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-bw-navy via-bw-navy/95 to-bw-navy/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-screen-2xl mx-auto px-8 md:px-12 py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Left: The Narrative */}
            <div className="lg:col-span-7">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-white leading-[1.1] mb-12">
                        Where data ends, real value begins.
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
                            We built the engine to calculate it.
                        </span>
                    </h1>

                    <div className="space-y-6 text-lg text-gray-400 max-w-3xl leading-relaxed">
                        <p>
                            Regional economies are the bedrock of national GDPs, yet they remain structurally invisible to global capital. The problem isn't a lack of opportunity; it's a lack of reliable, forward-looking intelligence.
                        </p>
                        <p className="text-white font-medium border-l-2 border-white/20 pl-4 py-1">
                            The system doesn't offer advice; it calculates advantage.
                        </p>
                        <p>
                            By analyzing a century of investment successes and failures, we built an operating system that models the underlying physics of market entry. It quantifies what others guess, turning ambiguity into a calculated, strategic advantage.
                        </p>
                    </div>

                    <div className="mt-10 flex flex-wrap gap-6 items-center">
                        <div onClick={onOpenSystem} className="cursor-pointer group flex items-center gap-4 flex-shrink-0">
                            <div className="w-14 h-14 rounded-full bg-bw-gold flex items-center justify-center shadow-lg shadow-bw-gold/20 group-hover:bg-white transition-all duration-300">
                                <ArrowDown className="text-bw-navy w-6 h-6 transition-colors" />
                            </div>
                            <div>
                                <span className="block text-xs text-gray-400 uppercase tracking-widest mb-1">Break the Loop</span>
                                <span className="text-white font-bold group-hover:text-bw-gold transition-colors">Initialize Nexus Analysis</span>
                            </div>
                        </div>
                        <div className="p-4 bg-black/20 border-l-2 border-bw-gold rounded-r-lg backdrop-blur-sm max-w-sm">
                            <h2 className="text-sm font-bold text-bw-gold mb-1 uppercase tracking-widest">The Capital Blindspot</h2>
                            <p className="text-gray-400 text-xs leading-relaxed">
                                Global investment is concentrated in less than 10% of the world's jurisdictions. This isn't a strategy; it's a systemic failure of imagination, driven by outdated data and a reliance on familiar networks. Nexus AI was built to correct this inefficiency.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Right: The LIDAR Visual */}
            <div className="lg:col-span-5 relative hidden lg:block h-[600px] w-full">
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.5, delay: 0.2 }}
                    className="relative h-full w-full rounded-sm overflow-hidden border border-gray-800 bg-black shadow-2xl group"
                >
                    {/* The "Real" Image (Dark/Obscured) */}
                    <div className="absolute inset-0">
                        <img 
                            src="https://images.unsplash.com/photo-1575997237004-9a8427d2c3df?ixlib=rb-4.0.3&auto=format&fit=crop&w=1587&q=80"
                            alt="Satellite View"
                            className="w-full h-full object-cover opacity-40 grayscale contrast-125"
                        />
                        <div className="absolute inset-0 bg-black/60"></div>
                    </div>

                    {/* The "Scanner" Beam & Revealed Truth */}
                    <div 
                        className="absolute inset-0 border-b-2 border-bw-gold shadow-[0_0_20px_rgba(180,155,103,0.5)] z-20 transition-all duration-100 ease-linear"
                        style={{ height: `${scanLine}%` }}
                    >
                        {/* Revealed Content Mask */}
                        <div className="absolute inset-0 overflow-hidden bg-bw-gold/5 backdrop-contrast-125">
                             <img 
                                src="https://images.unsplash.com/photo-1575997237004-9a8427d2c3df?ixlib=rb-4.0.3&auto=format&fit=crop&w=1587&q=80"
                                alt="Analyzed View"
                                className="w-full h-full object-cover opacity-80 mix-blend-overlay"
                            />
                            {/* Digital Overlay on Revealed Section */}
                            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/grid-me.png')] opacity-30"></div>
                            
                            {/* Simulated Identified Assets (Only visible in scanned area) */}
                            <div className="absolute top-[20%] left-[30%]">
                                <div className="w-3 h-3 bg-bw-gold rounded-full animate-ping absolute"></div>
                                <div className="w-3 h-3 bg-bw-gold rounded-full relative"></div>
                                <div className="ml-4 -mt-2 bg-black/80 border-l-2 border-bw-gold px-2 py-1 text-[10px] text-white font-mono whitespace-nowrap">
                                    <span className="text-bw-gold font-bold">LATENT ASSET:</span> PORT INFRA
                                </div>
                            </div>

                            <div className="absolute top-[60%] right-[20%]">
                                <div className="w-2 h-2 bg-green-500 rounded-full relative"></div>
                                <div className="mr-4 -mt-2 bg-black/80 border-r-2 border-green-500 px-2 py-1 text-[10px] text-white font-mono whitespace-nowrap text-right right-full absolute">
                                    <span className="text-green-500 font-bold">VALUE GAP:</span> +42%
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* HUD / Interface Overlay */}
                    <div className="absolute inset-0 z-30 pointer-events-none p-6 flex flex-col justify-between">
                        {/* Top HUD */}
                        <div className="flex justify-between items-start">
                            <div className="flex items-center gap-2">
                                <Activity className="text-bw-gold w-4 h-4 animate-pulse" />
                                <span className="text-[10px] font-mono text-bw-gold tracking-widest">NEXUS_LIDAR_ACTIVE</span>
                            </div>
                            <div className="text-right">
                                <div className="text-2xl font-bold text-white font-mono">{scanLine}%</div>
                                <div className="text-[9px] text-gray-500 uppercase">Sector Reconstruction</div>
                            </div>
                        </div>

                        {/* Center HUD - The "Why" Text */}
                        <div className="absolute top-1/2 left-6 right-6 transform -translate-y-1/2 space-y-2">
                             <motion.div 
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: scanLine > 30 ? 1 : 0, x: scanLine > 30 ? 0 : -20 }}
                                className="bg-black/80 backdrop-blur-md border border-white/10 p-3 rounded w-fit"
                             >
                                 <div className="flex items-center gap-2 mb-1">
                                     <Radio className="w-3 h-3 text-red-400" />
                                     <span className="text-[9px] font-bold text-red-400 uppercase">Detection: Data Void</span>
                                 </div>
                                 <p className="text-[10px] text-gray-300 w-48">
                                     Standard investment data is 18 months outdated. Risk assessment incomplete.
                                 </p>
                             </motion.div>

                             <motion.div 
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: scanLine > 60 ? 1 : 0, x: scanLine > 60 ? 0 : 20 }}
                                className="bg-black/80 backdrop-blur-md border border-bw-gold/30 p-3 rounded w-fit ml-auto"
                             >
                                 <div className="flex items-center gap-2 mb-1">
                                     <Database className="w-3 h-3 text-bw-gold" />
                                     <span className="text-[9px] font-bold text-bw-gold uppercase">Solution: 19 Modules Active</span>
                                 </div>
                                 <p className="text-[10px] text-gray-300 w-48 text-right">
                                     Reconstructing economic physics. Relieving pressure of the unknown.
                                 </p>
                             </motion.div>
                        </div>

                        {/* Bottom HUD */}
                        <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-4">
                            <div>
                                <div className="text-[9px] text-gray-500 uppercase mb-1">Module 04</div>
                                <div className="text-[10px] text-white font-bold">Cultural Asymmetry</div>
                            </div>
                            <div>
                                <div className="text-[9px] text-gray-500 uppercase mb-1">Module 12</div>
                                <div className="text-[10px] text-white font-bold">Friction Index</div>
                            </div>
                            <div>
                                <div className="text-[9px] text-gray-500 uppercase mb-1">Module 19</div>
                                <div className="text-[10px] text-white font-bold">Value Arbitrage</div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

        </div>
      </div>
    </div>
  );
};