/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { VendorProfile, Review } from '../types';
import { 
  Sparkles, KeyRound, Calendar, DollarSign, MessageSquare, 
  TrendingUp, Star, ShieldCheck, Plus, Check, Settings, Trash
} from 'lucide-react';

interface VendorDashboardProps {
  vendorProfile: VendorProfile;
  onUpdateProfile: (updated: VendorProfile) => void;
  onNavigate: (section: string) => void;
}

export const VendorDashboard: React.FC<VendorDashboardProps> = ({
  vendorProfile,
  onUpdateProfile,
  onNavigate
}) => {
  const [businessName, setBusinessName] = useState(vendorProfile.businessName);
  const [ownerName, setOwnerName] = useState(vendorProfile.ownerName);
  const [pricing, setPricing] = useState(vendorProfile.pricing);
  const [description, setDescription] = useState(vendorProfile.description);
  
  // Local state for calendar block dates
  const [blockDate, setBlockDate] = useState('');
  
  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      ...vendorProfile,
      businessName,
      ownerName,
      pricing: Number(pricing),
      description
    });
    alert("Profile updated successfully!");
  };

  const handleBlockDate = () => {
    if (!blockDate) return;
    if (vendorProfile.availabilityCalendar.includes(blockDate)) return;
    onUpdateProfile({
      ...vendorProfile,
      availabilityCalendar: [...vendorProfile.availabilityCalendar, blockDate]
    });
    setBlockDate('');
  };

  const handleRemoveBlockDate = (date: string) => {
    onUpdateProfile({
      ...vendorProfile,
      availabilityCalendar: vendorProfile.availabilityCalendar.filter(d => d !== date)
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 animate-fade-in" id="vendor-dashboard-root">
      
      {/* Header */}
      <div className="flex justify-between items-center border-b border-rose-100 pb-4">
        <div>
          <h2 className="font-serif font-bold text-2xl text-slate-800 flex items-center gap-2">
            <KeyRound className="w-6 h-6 text-rose-400" />
            Vendor Management Suite
          </h2>
          <p className="text-xs text-slate-500 font-medium">Optimize pricing configurations and calendar bookings using autonomous recommendations.</p>
        </div>
        
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 font-sans text-xs font-bold">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          Status: Verified Partner
        </span>
      </div>

      {/* Metrics summary */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
        
        <div className="bg-white p-5 rounded-2xl border border-rose-100 space-y-1 shadow-sm">
          <span className="text-[11px] font-sans text-slate-500 uppercase tracking-wider font-bold block">Core Category</span>
          <p className="text-base font-display font-bold text-slate-800">{vendorProfile.category}</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-rose-100 space-y-1 shadow-sm">
          <span className="text-[11px] font-sans text-slate-500 uppercase tracking-wider font-bold block">Average Rating</span>
          <p className="text-base font-display font-bold text-rose-500">★ 4.9 ({vendorProfile.reviews.length} reviews)</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-rose-100 space-y-1 shadow-sm">
          <span className="text-[11px] font-sans text-slate-500 uppercase tracking-wider font-bold block">Gross Revenue</span>
          <p className="text-base font-sans font-bold text-emerald-600">₹1,80,000</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-rose-100 space-y-1 shadow-sm">
          <span className="text-[11px] font-sans text-slate-500 uppercase tracking-wider font-bold block">Blocked Dates</span>
          <p className="text-base font-sans font-semibold text-slate-700">{vendorProfile.availabilityCalendar.length} Dates locked</p>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left column: Profile management */}
        <div className="lg:col-span-8 space-y-8">
          
          <div className="bg-white p-6 rounded-2xl border border-rose-100 space-y-5 shadow-sm">
            <h3 className="font-display font-bold text-base text-slate-800">Edit Business Profiles</h3>
            
            <form onSubmit={handleUpdate} className="space-y-4 text-xs">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-slate-500 font-sans uppercase tracking-wider font-bold text-[10px]">Business / Brand Name</label>
                  <input
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    className="w-full bg-rose-50/40 border border-rose-100 text-slate-700 rounded-lg py-2.5 px-3 focus:outline-none font-semibold"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-500 font-sans uppercase tracking-wider font-bold text-[10px]">Proprietor Name</label>
                  <input
                    type="text"
                    required
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    className="w-full bg-rose-50/40 border border-rose-100 text-slate-700 rounded-lg py-2.5 px-3 focus:outline-none font-semibold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-slate-500 font-sans uppercase tracking-wider font-bold text-[10px]">Base Rate (Per Plate/Event - ₹)</label>
                  <input
                    type="number"
                    required
                    value={pricing}
                    onChange={(e) => setPricing(Number(e.target.value))}
                    className="w-full bg-rose-50/40 border border-rose-100 text-slate-700 rounded-lg py-2.5 px-3 focus:outline-none font-sans font-bold"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-500 font-sans uppercase tracking-wider font-bold text-[10px]">Registered Base</label>
                  <input
                    type="text"
                    disabled
                    value={vendorProfile.location}
                    className="w-full bg-rose-50/20 border border-rose-100/50 text-slate-400 rounded-lg py-2.5 px-3 focus:outline-none font-semibold"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-500 font-sans uppercase tracking-wider font-bold text-[10px]">Business Description</label>
                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-rose-50/40 border border-rose-100 text-slate-700 rounded-lg py-2.5 px-3 focus:outline-none resize-none font-medium"
                />
              </div>

              <button
                type="submit"
                className="bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-500 hover:to-teal-500 text-white font-display font-bold tracking-wider uppercase px-6 py-2.5 rounded-lg transition-all cursor-pointer shadow-sm"
              >
                Save Profile Adjustments
              </button>

            </form>
          </div>

          {/* Calendar blocks */}
          <div className="bg-white p-6 rounded-2xl border border-rose-100 space-y-4 shadow-sm">
            <h3 className="font-display font-bold text-base text-slate-800 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-rose-400" />
              Lock Calendar Dates (Block Availability)
            </h3>
            <p className="text-xs text-slate-500 font-semibold">Lock high-demand wedding dates where you are already fully booked elsewhere to avoid scheduling overlaps.</p>

            <div className="flex gap-2 text-xs">
              <input
                type="date"
                value={blockDate}
                onChange={(e) => setBlockDate(e.target.value)}
                className="bg-rose-50/40 border border-rose-100 text-slate-700 rounded-lg py-2 px-3 focus:outline-none font-semibold"
              />
              <button
                onClick={handleBlockDate}
                className="bg-gradient-to-r from-rose-400 to-amber-400 hover:from-rose-500 hover:to-amber-500 text-white px-4 rounded-lg font-display font-bold uppercase tracking-wider cursor-pointer shadow-sm"
              >
                Block Date
              </button>
            </div>

            {/* List block dates */}
            <div className="flex flex-wrap gap-2 pt-2">
              {vendorProfile.availabilityCalendar.map(date => (
                <div key={date} className="inline-flex items-center gap-1.5 bg-rose-50 border border-rose-100 text-rose-500 px-3 py-1.5 rounded-lg font-sans text-xs font-bold shadow-sm">
                  <span>{date}</span>
                  <button 
                    onClick={() => handleRemoveBlockDate(date)}
                    className="text-rose-400 hover:text-rose-500 font-bold ml-1"
                  >
                    ×
                  </button>
                </div>
              ))}
              {vendorProfile.availabilityCalendar.length === 0 && (
                <p className="text-xs text-slate-400 font-semibold italic">No dates currently blocked on your dashboard calendar.</p>
              )}
            </div>
          </div>

        </div>

        {/* Right column: AI Recommendation reports & Client Reviews */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* AI recommendations */}
          <div className="bg-gradient-to-r from-rose-50/50 via-amber-50/30 to-rose-100/30 border border-rose-200/60 p-6 rounded-2xl space-y-4 shadow-sm animate-fade-in">
            <div className="flex items-center gap-2 text-rose-500">
              <Sparkles className="w-5 h-5" />
              <h3 className="font-display font-bold text-base text-slate-800">AI Business Intelligence</h3>
            </div>

            <div className="space-y-4 text-xs">
              
              <div className="space-y-1 bg-white p-3 rounded-xl border border-rose-100 shadow-sm">
                <span className="font-sans text-[9px] uppercase tracking-wider text-rose-500 font-bold">Pricing Optimization</span>
                <p className="text-slate-600 font-sans leading-relaxed font-semibold">
                  {vendorProfile.aiPricingSuggestion || "Your current plates cost sits 8% below local market caps. Lift weekend slots to ₹1,950 for winter wedding bookings to hike revenue."}
                </p>
              </div>

              <div className="space-y-1 bg-white p-3 rounded-xl border border-rose-100 shadow-sm">
                <span className="font-sans text-[9px] uppercase tracking-wider text-emerald-600 font-bold">Demand Forecasting</span>
                <p className="text-slate-600 font-sans leading-relaxed font-semibold">
                  {vendorProfile.aiDemandForecast || "High inquiries density forecasted across Kolkata for December 12th-19th. Block generic slots early to lock premium margins."}
                </p>
              </div>

              <div className="space-y-1 bg-white p-3 rounded-xl border border-rose-100 shadow-sm">
                <span className="font-sans text-[9px] uppercase tracking-wider text-amber-500 font-bold">Marketing Insight</span>
                <p className="text-slate-600 font-sans leading-relaxed font-semibold">
                  {vendorProfile.aiMarketingTip || "Add 3 photos showcasing your molecular live kitchen setup. High-concept plating is currently seeing a 42% search rise in this zip code."}
                </p>
              </div>

            </div>
          </div>

          {/* Client Reviews */}
          <div className="bg-white p-6 rounded-2xl border border-rose-100 space-y-4 shadow-sm">
            <h3 className="font-display font-bold text-base text-slate-800">Recent Client Reviews</h3>
            
            <div className="space-y-4">
              {vendorProfile.reviews.map(rev => (
                <div key={rev.id} className="border-b border-rose-100/50 pb-4 last:border-b-0 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="font-bold text-slate-800">{rev.authorName}</span>
                    <span className="text-rose-500 font-sans font-bold">★ {rev.rating}</span>
                  </div>
                  <p className="text-slate-500 font-sans leading-relaxed italic font-medium">" {rev.comment} "</p>
                  
                  {rev.aiSummary && (
                    <div className="bg-rose-50 border border-rose-100 p-2.5 rounded-lg text-[10px] space-y-1 text-slate-600 font-medium">
                      <p className="text-rose-500 font-bold font-sans uppercase tracking-wider">AI Strengths Summary:</p>
                      <ul className="list-disc list-inside space-y-0.5 font-semibold">
                        {rev.aiSummary.strengths.map((str, i) => <li key={i}>{str}</li>)}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
