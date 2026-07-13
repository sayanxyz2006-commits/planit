/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, PieChart, CalendarDays, Heart, Stars } from 'lucide-react';

interface HeroProps {
  onPlanClick: () => void;
  onVendorClick: () => void;
  onExploreVendorsClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onPlanClick,
  onVendorClick,
  onExploreVendorsClick
}) => {
  return (
    <div className="relative overflow-hidden pt-12 pb-24 md:pt-20 md:pb-32 bg-transparent">
      
      {/* Absolute Decorative Premium Ambient Gradients */}
      <div className="absolute top-20 left-0 w-64 h-64 bg-pink-200/40 blur-[100px] rounded-full pointer-events-none animate-pulse" />
      <div className="absolute bottom-20 left-40 w-48 h-48 bg-amber-100/40 blur-[80px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 translate-x-1/2 w-[450px] h-[450px] rounded-full bg-sky-100/40 blur-[130px] pointer-events-none" />
      
      {/* Hero Content Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text and CTAs */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-rose-50 border border-rose-100 text-rose-500 text-[10px] uppercase tracking-[0.2em] font-bold rounded-full mb-6">
              <Stars className="w-3 h-3 text-rose-500 animate-spin-slow" />
              Let's make beautiful memories together
            </span>
            
            <h1 className="font-serif text-5xl sm:text-6xl leading-[1.1] text-slate-800 tracking-tight text-center lg:text-left mb-6">
              Plan Your <br/><span className="italic text-rose-500">Dream Celebration</span> <br/>with Ease.
            </h1>
            
            <p className="font-sans text-slate-600 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
              From gorgeous baby-pink drapes and warm lighting to vetted event artists and sweet catering, our planning companion shapes beautiful celebrations tailored precisely to your budget and heart.
            </p>
            
            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={onPlanClick}
                className="group flex items-center justify-center gap-3 bg-gradient-to-r from-rose-400 to-amber-400 hover:from-rose-500 hover:to-amber-500 text-white font-bold text-sm tracking-wide px-8 py-4 rounded-full shadow-lg shadow-rose-200 transition-all cursor-pointer transform hover:-translate-y-0.5"
                id="hero-cta-plan"
              >
                Plan My Event
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <button
                onClick={onExploreVendorsClick}
                className="flex items-center justify-center gap-2 bg-white/80 hover:bg-white border border-rose-100 text-rose-600 font-bold text-sm tracking-wide px-8 py-4 rounded-full shadow-sm backdrop-blur-sm transition-all cursor-pointer transform hover:-translate-y-0.5"
                id="hero-cta-explore"
              >
                Explore Partners
              </button>
            </div>

            {/* Micro Stats Row */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-rose-100 max-w-md mx-auto lg:mx-0 text-left">
              <div>
                <p className="font-display font-bold text-2xl text-rose-500">₹8.5Cr+</p>
                <p className="font-sans text-[11px] text-slate-500 tracking-wider uppercase font-semibold">Dream Budgets Managed</p>
              </div>
              <div>
                <p className="font-display font-bold text-2xl text-amber-500">1,200+</p>
                <p className="font-sans text-[11px] text-slate-500 tracking-wider uppercase font-semibold">Pre-Vetted Artists</p>
              </div>
              <div>
                <p className="font-display font-bold text-2xl text-sky-500">99.4%</p>
                <p className="font-sans text-[11px] text-slate-500 tracking-wider uppercase font-semibold">Happy Smiles</p>
              </div>
            </div>

          </div>

          {/* Majestic Interactive Visualization Preview Card */}
          <div className="lg:col-span-5 relative" id="hero-preview-frame">
            <div className="relative mx-auto max-w-md bg-white/90 backdrop-blur-xl border border-rose-100/50 p-6 rounded-3xl shadow-xl overflow-hidden">
              
              {/* Glass Header */}
              <div className="flex justify-between items-center mb-6 pb-4 border-b border-rose-50">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 bg-rose-400 rounded-full animate-pulse" />
                  <span className="text-xs font-mono tracking-wider uppercase text-rose-500 font-bold">AuraPlan Companion Active</span>
                </div>
                <div className="text-[10px] text-slate-400 font-mono">Aesthetic: Pastel Rose & Gold</div>
              </div>

              {/* Sample Output Breakdown */}
              <div className="space-y-4">
                
                {/* Simulated AI prompt bubble */}
                <div className="bg-rose-50/50 border border-rose-100/60 rounded-2xl p-4">
                  <p className="text-[11px] text-rose-500 uppercase tracking-wider font-bold mb-1.5 flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                    Your Wishlist:
                  </p>
                  <p className="text-xs text-slate-700 font-sans leading-relaxed font-medium">
                    "I want to plan a warm destination anniversary reception in Kolkata with 120 guests and ₹6.5L budget, focusing on traditional drapes & Sufi music."
                  </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-sky-50/50 border border-sky-100/50 rounded-2xl p-4">
                    <p className="text-[10px] text-slate-500 uppercase mb-1 font-semibold">Guests</p>
                    <p className="text-lg font-bold text-slate-800">120 Guests</p>
                  </div>
                  <div className="bg-amber-50/50 border border-orange-100/50 rounded-2xl p-4">
                    <p className="text-[10px] text-slate-500 uppercase mb-1 font-semibold">Budget Limit</p>
                    <p className="text-lg font-bold text-orange-500">₹6,50,000</p>
                  </div>
                </div>

                {/* AI Recommended List */}
                <div className="pt-2">
                  <p className="text-[11px] text-slate-500 uppercase tracking-widest mb-3 font-bold">Handpicked Perfect Matches</p>
                  <div className="space-y-2.5">
                    
                    <div className="flex items-center justify-between p-3 bg-white rounded-xl border border-rose-100/30 shadow-sm">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-rose-100 rounded-lg flex items-center justify-center font-serif text-rose-500 font-bold text-xs">P</div>
                        <div>
                          <p className="text-xs font-bold text-slate-800 leading-tight">The Palace Bengal</p>
                          <p className="text-[10px] text-rose-500 font-semibold">98% Match • ₹2.5L Venue</p>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 bg-rose-50 text-rose-500 text-[9px] font-bold rounded-md uppercase tracking-wider">Matched</span>
                    </div>
                    
                    <div className="flex items-center justify-between p-3 bg-white rounded-xl border border-rose-100/30 shadow-sm">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-amber-100 rounded-lg flex items-center justify-center font-serif text-amber-600 font-bold text-xs">S</div>
                        <div>
                          <p className="text-xs font-bold text-slate-800 leading-tight">Sufi Symphony Ensemble</p>
                          <p className="text-[10px] text-amber-600 font-semibold">Budget Friendly • ₹95k</p>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 bg-amber-50 text-amber-600 text-[9px] font-bold rounded-md uppercase tracking-wider">Best Value</span>
                    </div>

                  </div>
                </div>

                {/* Progress Tracker */}
                <div className="mt-4 pt-4 border-t border-rose-50">
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-xs text-slate-500 font-medium">Planning Progress</span>
                    <span className="text-xs text-rose-500 font-bold">Beautifully Arranged!</span>
                  </div>
                  <div className="h-1.5 w-full bg-rose-100 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-rose-400 to-amber-400 rounded-full w-full" />
                  </div>
                </div>

              </div>
              
              {/* Gold border decorative glow accent */}
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-pink-100/30 blur-3xl rounded-full pointer-events-none" />
            </div>
          </div>

        </div>
      </div>

      {/* Feature Bento Grid Summary */}
      <section className="mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-rose-100 pt-16">
        <h3 className="text-center font-serif text-2xl text-slate-800 mb-12">
          Charming Coordination Touches
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="bg-white/80 border border-rose-100/40 p-6 rounded-2xl space-y-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-xl bg-rose-100 border border-rose-200 flex items-center justify-center">
              <PieChart className="w-5 h-5 text-rose-500" />
            </div>
            <h4 className="font-display font-semibold text-lg text-slate-800">Sweet Budget Harmony</h4>
            <p className="text-slate-600 text-sm leading-relaxed">
              Splits your budget beautifully into lovely categories like floral decor, fine catering, and entertainment. Suggests warm substitutions so you stay stress-free.
            </p>
          </div>

          <div className="bg-white/80 border border-rose-100/40 p-6 rounded-2xl space-y-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-xl bg-sky-100 border border-sky-200 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-sky-500" />
            </div>
            <h4 className="font-display font-semibold text-lg text-slate-800">Trusted Event Artists</h4>
            <p className="text-slate-600 text-sm leading-relaxed">
              Instantly pairs you with master bakers, traditional drapery specialists, and stellar musicians. Hand-reviewed based on warmth, reliability, and care.
            </p>
          </div>

          <div className="bg-white/80 border border-rose-100/40 p-6 rounded-2xl space-y-4 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 rounded-xl bg-amber-100 border border-amber-200 flex items-center justify-center">
              <CalendarDays className="w-5 h-5 text-amber-500" />
            </div>
            <h4 className="font-display font-semibold text-lg text-slate-800">Stress-Free Timelines</h4>
            <p className="text-slate-600 text-sm leading-relaxed">
              Provides delightful, hour-by-hour celebration countdowns. Helps you send lovely digital invitations and track RSVPs without breaking a sweat.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
};
