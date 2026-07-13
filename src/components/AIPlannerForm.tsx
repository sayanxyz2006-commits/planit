/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { EventRequest } from '../types';
import { Sparkles, Compass, Users, Wallet, MapPin, Landmark, Sunset, Utensils, MessageSquare, Code, AlertTriangle, CheckCircle, Copy, FileJson, ArrowRight } from 'lucide-react';
import { calculateSmartBudget, getCityMultiplier, getSeasonMultiplier, calculateSmartBudgetEngine } from '../budgetEngine';

interface AIPlannerFormProps {
  onSubmit: (request: EventRequest) => void;
  isLoading: boolean;
}

export const EVENT_CATEGORIES = [
  {
    label: "Weddings & Pre-Weddings",
    types: [
      "Traditional Bengali Wedding",
      "Traditional Hindu Wedding",
      "South Indian Wedding",
      "Sikh Wedding",
      "Muslim Wedding (Nikah + Reception)",
      "Christian Wedding",
      "Jain Wedding",
      "Interfaith Wedding",
      "Court Marriage + Reception",
      "Destination Wedding (Goa/Udaipur etc.)",
      "Beach Wedding",
      "Garden Wedding",
      "Palace Wedding",
      "Engagement Ceremony",
      "Haldi Ceremony",
      "Mehendi Ceremony",
      "Sangeet Night",
      "Wedding Reception"
    ]
  },
  {
    label: "Personal Celebrations & Parties",
    types: [
      "Anniversary Celebration",
      "Birthday Party (Adult)",
      "Kids Birthday Party",
      "Baby Shower",
      "Naming Ceremony",
      "Housewarming (Griha Pravesh)",
      "Retirement Party",
      "Family Reunion",
      "Reunion Party (School/College)",
      "Farewell Party",
      "Freshers Party"
    ]
  },
  {
    label: "Concerts, Festivals & Shows",
    types: [
      "College Fest",
      "School Annual Function",
      "Cultural Festival",
      "Music Festival",
      "EDM Concert",
      "Live Band Concert",
      "Stand-up Comedy Show",
      "Fashion Show",
      "Award Ceremony"
    ]
  },
  {
    label: "Corporate & Business Events",
    types: [
      "Corporate Conference",
      "Product Launch",
      "Business Expo",
      "Startup Summit",
      "Tech Hackathon",
      "Sports Tournament",
      "Marathon Event",
      "Charity Gala",
      "NGO Fundraiser"
    ]
  },
  {
    label: "Religious & Festive Celebrations",
    types: [
      "Religious Festival",
      "Durga Puja (Community)",
      "Ganesh Chaturthi Celebration",
      "Eid Celebration",
      "Christmas Celebration",
      "Diwali Celebration",
      "Holi Festival",
      "Navratri/Dandiya Night"
    ]
  },
  {
    label: "Community & Public Events",
    types: [
      "Food Festival",
      "Film Screening/Premiere",
      "Carnival",
      "Community Meetup",
      "Alumni Meet",
      "Political Rally"
    ]
  }
];

export const EVENT_TYPES = EVENT_CATEGORIES.flatMap(cat => cat.types);

export const AIPlannerForm: React.FC<AIPlannerFormProps> = ({ onSubmit, isLoading }) => {
  const [activeTab, setActiveTab] = useState<'form' | 'calculator'>('form');
  const [formData, setFormData] = useState<EventRequest>({
    eventType: 'Traditional Hindu Wedding',
    eventDate: '2026-11-20',
    eventTime: '17:00',
    city: 'Kolkata',
    venue: '',
    isOutdoor: false,
    guestsCount: 100,
    budget: 450000,
    themePreference: '',
    foodPreference: '',
    specialRequirements: '',
    pricingTier: 'decent'
  });

  const [calcInput, setCalcInput] = useState({
    eventType: 'Traditional Hindu Wedding',
    guestCount: 200,
    city: 'Tier1',
    tier: 'Decent',
    season: 'Normal',
    budgetCategory: 'All',
    venueType: 'Banquet Hall',
    foodPreference: 'North Indian Buffet',
    transportation: false,
    accommodation: false,
    photography: true,
    videography: true,
    entertainment: true
  });
  
  const [calcOutput, setCalcOutput] = useState<any>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const output = calculateSmartBudgetEngine(calcInput);
    setCalcOutput(output);
  }, [calcInput]);

  const handleCopyJSON = () => {
    navigator.clipboard.writeText(JSON.stringify(calcOutput, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleToggle = (checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      isOutdoor: checked
    }));
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: Number(value)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  // Live Smart Budget Suggestion Calculation
  const suggestedBudget = calculateSmartBudget(
    formData.eventType,
    formData.pricingTier || 'decent',
    formData.guestsCount,
    formData.city,
    formData.eventDate
  );

  const cityMult = getCityMultiplier(formData.city);
  const seasonMult = getSeasonMultiplier(formData.eventDate);

  // Auto-fill calculated budget when certain values change to provide smooth default values, 
  // but let user manually override via the slider.
  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      budget: suggestedBudget
    }));
  }, [formData.eventType, formData.pricingTier, formData.guestsCount, formData.city, formData.eventDate]);

  // Reassurance messages during loading
  const [loadingStep, setLoadingStep] = useState(0);
  useEffect(() => {
    if (isLoading) {
      const interval = setInterval(() => {
        setLoadingStep(prev => (prev + 1) % 4);
      }, 2500);
      return () => clearInterval(interval);
    } else {
      setLoadingStep(0);
    }
  }, [isLoading]);

  const loadingMessages = [
    "Analyzing historical local cost benchmarks & regional taxes...",
    "Matching parameters against our 62-point Indian pricing matrix...",
    "Splitting food, decor, and lighting budgets at exact optimal ratios...",
    "Drafting detailed checklists and coordinating premium backup plans..."
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8" id="planner-form-container">
      {/* Tab Switcher Headers */}
      <div className="text-center mb-8 space-y-3">
        <h2 className="font-serif font-bold text-3xl sm:text-4xl text-slate-800">
          AuraPlan Intelligent Suite
        </h2>
        <p className="font-sans text-slate-600 text-sm sm:text-base max-w-xl mx-auto font-medium">
          Choose between our complete multi-agent AI event planner or our high-fidelity live budget scaling calculation engine.
        </p>

        {/* Dynamic Selector Buttons */}
        <div className="flex justify-center pt-3">
          <div className="bg-rose-50 border border-rose-100/80 p-1 rounded-2xl flex gap-1 shadow-sm">
            <button
              type="button"
              onClick={() => setActiveTab('form')}
              className={`px-5 py-2.5 rounded-xl text-xs font-display font-extrabold tracking-wide transition-all cursor-pointer ${
                activeTab === 'form'
                  ? 'bg-rose-500 text-white shadow-sm'
                  : 'text-slate-600 hover:text-rose-500'
              }`}
              id="tab-planner-form"
            >
              <Sparkles className="w-3.5 h-3.5 inline mr-1.5" />
              AI Luxury Event Planner
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('calculator')}
              className={`px-5 py-2.5 rounded-xl text-xs font-display font-extrabold tracking-wide transition-all cursor-pointer ${
                activeTab === 'calculator'
                  ? 'bg-rose-500 text-white shadow-sm'
                  : 'text-slate-600 hover:text-rose-500'
              }`}
              id="tab-calculation-engine"
            >
              <Code className="w-3.5 h-3.5 inline mr-1.5" />
              EventAI Budget Engine
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'form' ? (
        <div className="relative bg-white/95 backdrop-blur-xl p-6 sm:p-10 rounded-3xl border border-rose-100 shadow-xl max-w-4xl mx-auto">
          {isLoading ? (
            <div className="py-16 flex flex-col items-center justify-center text-center space-y-6" id="planner-form-loading">
              <div className="relative">
                <div className="w-16 h-16 rounded-full border-4 border-rose-200 border-t-rose-500 animate-spin" />
                <Sparkles className="w-6 h-6 text-rose-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
              </div>
              
              <div className="space-y-2">
                <h4 className="text-lg font-display font-semibold text-slate-800">Calculating & Planning...</h4>
                <p className="text-sm font-sans text-rose-500 font-semibold animate-pulse max-w-md mx-auto">
                  {loadingMessages[loadingStep]}
                </p>
              </div>
              
              <div className="w-48 bg-rose-100 h-1.5 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-rose-400 to-amber-400 rounded-full animate-infinite-loading w-1/3" />
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8" id="planner-form-body">
              
              {/* Primary Grid: Basic Parameters */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Event Type */}
                <div className="space-y-2">
                  <label className="block text-xs font-mono text-slate-500 uppercase tracking-widest font-bold">
                    Event Category (62 Specialized Classes)
                  </label>
                  <div className="relative flex items-center">
                    <Compass className="w-4.5 h-4.5 text-rose-400 absolute left-3 pointer-events-none" />
                    <select
                      name="eventType"
                      value={formData.eventType}
                      onChange={handleChange}
                      className="w-full bg-white border border-rose-100 text-slate-700 text-sm rounded-xl py-3 pl-10 pr-3 focus:outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-200/50 transition-all cursor-pointer"
                      id="input-event-type"
                    >
                      {EVENT_CATEGORIES.map(category => (
                        <optgroup key={category.label} label={category.label}>
                          {category.types.map(type => (
                            <option key={type} value={type}>{type}</option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                  </div>
                </div>

                {/* City */}
                <div className="space-y-2">
                  <label className="block text-xs font-mono text-slate-500 uppercase tracking-widest font-bold">
                    City / Location (Tier-Based Adjustments)
                  </label>
                  <div className="relative flex items-center">
                    <MapPin className="w-4.5 h-4.5 text-rose-400 absolute left-3 pointer-events-none" />
                    <input
                      type="text"
                      name="city"
                      required
                      placeholder="e.g. Kolkata, Mumbai, Delhi, Jaipur"
                      value={formData.city}
                      onChange={handleChange}
                      className="w-full bg-white border border-rose-100 text-slate-700 text-sm rounded-xl py-3 pl-10 pr-3 focus:outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-200/50 transition-all"
                      id="input-city"
                    />
                  </div>
                </div>

                {/* Date */}
                <div className="space-y-2">
                  <label className="block text-xs font-mono text-slate-500 uppercase tracking-widest font-bold">
                    Event Date (Automated Seasonal Multipliers)
                  </label>
                  <input
                    type="date"
                    name="eventDate"
                    required
                    value={formData.eventDate}
                    onChange={handleChange}
                    className="w-full bg-white border border-rose-100 text-slate-700 text-sm rounded-xl py-3 px-4 focus:outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-200/50 transition-all"
                    id="input-date"
                  />
                </div>

                {/* Time */}
                <div className="space-y-2">
                  <label className="block text-xs font-mono text-slate-500 uppercase tracking-widest font-bold">
                    Event Time
                  </label>
                  <input
                    type="time"
                    name="eventTime"
                    required
                    value={formData.eventTime}
                    onChange={handleChange}
                    className="w-full bg-white border border-rose-100 text-slate-700 text-sm rounded-xl py-3 px-4 focus:outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-200/50 transition-all"
                    id="input-time"
                  />
                </div>

                {/* Optional Venue */}
                <div className="space-y-2">
                  <label className="block text-xs font-mono text-slate-500 uppercase tracking-widest font-bold">
                    Preferred Venue (Optional)
                  </label>
                  <div className="relative flex items-center">
                    <Landmark className="w-4.5 h-4.5 text-slate-400 absolute left-3 pointer-events-none" />
                    <input
                      type="text"
                      name="venue"
                      placeholder="e.g. Taj Bengal, ITC Sonar, My Backyard"
                      value={formData.venue}
                      onChange={handleChange}
                      className="w-full bg-white border border-rose-100 text-slate-700 text-sm rounded-xl py-3 pl-10 pr-3 focus:outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-200/50 transition-all"
                      id="input-venue"
                    />
                  </div>
                </div>

                {/* Setting Toggle (Indoor/Outdoor) */}
                <div className="space-y-2">
                  <label className="block text-xs font-mono text-slate-500 uppercase tracking-widest font-bold">
                    Setting
                  </label>
                  <div className="flex bg-rose-50 rounded-xl p-1 border border-rose-100 h-[46px] items-center">
                    <button
                      type="button"
                      onClick={() => handleToggle(false)}
                      className={`flex-1 text-xs py-2 rounded-lg font-display font-bold transition-all ${
                        !formData.isOutdoor
                          ? 'bg-rose-500 text-white shadow-sm'
                          : 'text-slate-500 hover:text-rose-500'
                      }`}
                    >
                      Indoor
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggle(true)}
                      className={`flex-1 text-xs py-2 rounded-lg font-display font-bold transition-all ${
                        formData.isOutdoor
                          ? 'bg-rose-500 text-white shadow-sm'
                          : 'text-slate-500 hover:text-rose-500'
                      }`}
                    >
                      Outdoor
                    </button>
                  </div>
                </div>

              </div>

              {/* Cost Experience Tier Buttons */}
              <div className="space-y-3 pt-2">
                <label className="block text-xs font-mono text-slate-500 uppercase tracking-widest font-bold">
                  Cost Experience Tier
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { value: 'budget_friendly', label: 'Budget Friendly', desc: 'Max savings, sleek hacks' },
                    { value: 'decent', label: 'Decent & Classy', desc: 'Premium quality standard' },
                    { value: 'luxury', label: 'Ultra Luxury/Royal', desc: 'No-compromise opulence' }
                  ].map(tier => (
                    <button
                      key={tier.value}
                      type="button"
                      onClick={() => {
                        setFormData(prev => ({ ...prev, pricingTier: tier.value as any }));
                      }}
                      className={`flex flex-col items-center justify-center p-3.5 rounded-2xl border text-center transition-all cursor-pointer ${
                        (formData.pricingTier || 'decent') === tier.value
                          ? 'bg-gradient-to-br from-rose-50 to-amber-50 border-rose-300 shadow-md text-rose-700 ring-1 ring-rose-200'
                          : 'bg-white border-rose-100 hover:border-rose-200 text-slate-500 hover:bg-rose-50/10'
                      }`}
                    >
                      <span className="font-display font-bold text-xs sm:text-sm tracking-wide">{tier.label}</span>
                      <span className="text-[10px] opacity-75 mt-0.5 hidden sm:block font-medium">{tier.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Sliders Block */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-rose-100 pt-6">
                
                {/* Number of Guests */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-xs font-mono text-slate-500 uppercase tracking-widest font-bold">
                      <Users className="w-4 h-4 text-rose-500" />
                      Guest Count (Scales cost exponentially)
                    </span>
                    <span className="font-mono text-xs text-rose-600 bg-rose-50 border border-rose-100 px-2 py-0.5 rounded-md font-bold">
                      {formData.guestsCount} Guests
                    </span>
                  </div>
                  <input
                    type="range"
                    name="guestsCount"
                    min="10"
                    max="2500"
                    step="10"
                    value={formData.guestsCount}
                    onChange={handleSliderChange}
                    className="w-full accent-rose-400 h-1.5 bg-rose-100/60 rounded-lg appearance-none cursor-pointer"
                    id="slider-guests-count"
                  />
                  <div className="flex justify-between font-mono text-[9px] text-slate-400 font-bold">
                    <span>10 Guests</span>
                    <span>1000 (Base Scale)</span>
                    <span>2500 Guests</span>
                  </div>
                </div>

                {/* Budget Slider */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-xs font-mono text-slate-500 uppercase tracking-widest font-bold">
                      <Wallet className="w-4 h-4 text-orange-500" />
                      Budget Limit (₹)
                    </span>
                    <span className="font-mono text-xs text-orange-600 bg-orange-50 border border-orange-100 px-2.5 py-0.5 rounded-md font-bold">
                      ₹{formData.budget.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <input
                    type="range"
                    name="budget"
                    min="25000"
                    max="20000000"
                    step="25000"
                    value={formData.budget}
                    onChange={handleSliderChange}
                    className="w-full accent-orange-400 h-1.5 bg-rose-100/60 rounded-lg appearance-none cursor-pointer"
                    id="slider-budget"
                  />
                  <div className="flex justify-between font-mono text-[9px] text-slate-400 font-bold">
                    <span>₹25,000</span>
                    <span>₹2,00,00,000 (2 Crore)</span>
                  </div>
                </div>

              </div>

              {/* Smart Calculated Budget Output Banner */}
              <div className="bg-amber-50/50 border border-amber-100/80 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
                <div className="space-y-1">
                  <span className="text-xs font-bold text-amber-800 flex items-center gap-1.5 uppercase tracking-wide">
                    <Sparkles className="w-4 h-4 text-amber-500 animate-spin-slow" />
                    AuraPlan Recommended Budget Estimate
                  </span>
                  <div className="font-display font-extrabold text-slate-800 text-xl sm:text-2xl">
                    ₹{suggestedBudget.toLocaleString('en-IN')}
                  </div>
                  <div className="text-[11px] text-slate-600 font-semibold leading-relaxed">
                    Scaled via dynamic math models: Base * (Guests/1000)^0.9 * City ({cityMult.toFixed(2)}x) * Season ({seasonMult.toFixed(2)}x).
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setFormData(prev => ({ ...prev, budget: suggestedBudget }));
                  }}
                  className="w-full sm:w-auto px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold rounded-xl transition-all shadow-sm hover:shadow-md cursor-pointer shrink-0 border border-amber-400/40"
                >
                  Reset Slider to Suggested
                </button>
              </div>

              {/* Custom Aesthetic Preferences */}
              <div className="space-y-6 pt-4 border-t border-rose-50">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Theme Preference */}
                  <div className="space-y-2">
                    <label className="block text-xs font-mono text-slate-500 uppercase tracking-widest font-bold flex items-center gap-1">
                      <Sunset className="w-3.5 h-3.5 text-rose-500" />
                      Theme & Style Preferences
                    </label>
                    <input
                      type="text"
                      name="themePreference"
                      placeholder="e.g. Rose Gold Minimalist, Royal Vintage, Pastel Bohemian"
                      value={formData.themePreference}
                      onChange={handleChange}
                      className="w-full bg-white border border-rose-100 text-slate-700 text-sm rounded-xl py-3 px-4 focus:outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-200/50 transition-all"
                      id="input-theme-preference"
                    />
                  </div>

                  {/* Food Preference */}
                  <div className="space-y-2">
                    <label className="block text-xs font-mono text-slate-500 uppercase tracking-widest font-bold flex items-center gap-1">
                      <Utensils className="w-3.5 h-3.5 text-orange-500" />
                      Cuisine / Food Style
                    </label>
                    <input
                      type="text"
                      name="foodPreference"
                      placeholder="e.g. Live Traditional Bengali, Multi-cuisine Buffet, Vegan Cocktail"
                      value={formData.foodPreference}
                      onChange={handleChange}
                      className="w-full bg-white border border-rose-100 text-slate-700 text-sm rounded-xl py-3 px-4 focus:outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-200/50 transition-all"
                      id="input-food-preference"
                    />
                  </div>

                </div>

                {/* Special Requirements */}
                <div className="space-y-2">
                  <label className="block text-xs font-mono text-slate-500 uppercase tracking-widest font-bold flex items-center gap-1">
                    <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
                    Special Requests or Wishes
                  </label>
                  <textarea
                    name="specialRequirements"
                    rows={3}
                    placeholder="e.g. Traditional clay cup tea counters, live acoustic singers, customized family gift hampers, backup generators, rose-petal entrances."
                    value={formData.specialRequirements}
                    onChange={handleChange}
                    className="w-full bg-white border border-rose-100 text-slate-700 text-sm rounded-xl py-3 px-4 focus:outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-200/50 transition-all resize-none"
                    id="input-special-requirements"
                  />
                </div>

              </div>

              {/* Action Trigger */}
              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-rose-400 to-amber-400 hover:from-rose-500 hover:to-amber-500 text-white font-display font-bold text-sm tracking-wider uppercase px-8 py-4 rounded-full transition-all duration-200 shadow-md shadow-rose-200 cursor-pointer transform hover:-translate-y-0.5"
                  id="btn-submit-planner"
                >
                  <Sparkles className="w-4 h-4" />
                  Create My Dynamic Event Plan
                </button>
              </div>

            </form>
          )}
        </div>
      ) : (
        /* EventAI Budget Calculation Engine Simulator Tab */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="calculation-engine-container">
          
          {/* Left Column: Form Parameters */}
          <div className="lg:col-span-5 bg-white border border-rose-100 p-6 sm:p-8 rounded-3xl shadow-xl space-y-6">
            <div className="space-y-1">
              <h3 className="font-serif font-bold text-xl text-slate-800">Calculator Parameters</h3>
              <p className="text-xs text-slate-500">Fine-tune cost matrices in real-time</p>
            </div>

            <div className="space-y-4">
              {/* Event Type */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider font-bold">
                  Event Class Type
                </label>
                <select
                  value={calcInput.eventType}
                  onChange={(e) => setCalcInput(prev => ({ ...prev, eventType: e.target.value }))}
                  className="w-full bg-white border border-rose-100 text-slate-700 text-xs rounded-xl py-2.5 px-3 focus:outline-none focus:border-rose-300 focus:ring-1 focus:ring-rose-200/50 transition-all cursor-pointer"
                >
                  {EVENT_CATEGORIES.map(category => (
                    <optgroup key={category.label} label={category.label}>
                      {category.types.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>

              {/* Guests Count */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider font-bold">
                    Guest Count
                  </label>
                  <span className="font-mono text-xs font-bold text-rose-500 bg-rose-50 px-2 py-0.5 rounded">
                    {calcInput.guestCount}
                  </span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="2000"
                  step="10"
                  value={calcInput.guestCount}
                  onChange={(e) => setCalcInput(prev => ({ ...prev, guestCount: Number(e.target.value) }))}
                  className="w-full accent-rose-500 h-1 bg-rose-50 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              {/* City Multiplier Selector */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider font-bold">
                  City / Location
                </label>
                <select
                  value={calcInput.city}
                  onChange={(e) => setCalcInput(prev => ({ ...prev, city: e.target.value }))}
                  className="w-full bg-white border border-rose-100 text-slate-700 text-xs rounded-xl py-2.5 px-3 focus:outline-none focus:border-rose-300 focus:ring-1 focus:ring-rose-200/50 transition-all cursor-pointer"
                >
                  <option value="Mumbai">Mumbai (1.30x)</option>
                  <option value="Udaipur">Udaipur (1.40x)</option>
                  <option value="Goa">Goa (1.25x)</option>
                  <option value="Delhi NCR">Delhi NCR (1.20x)</option>
                  <option value="Bengaluru">Bengaluru (1.15x)</option>
                  <option value="Tier1">Tier 1 Cities (1.00x)</option>
                  <option value="Tier2">Tier 2 Cities (0.90x)</option>
                  <option value="Tier3">Tier 3 Cities (0.75x)</option>
                </select>
              </div>

              {/* Cost Tier */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider font-bold">
                  Budget Experience Tier
                </label>
                <select
                  value={calcInput.tier}
                  onChange={(e) => setCalcInput(prev => ({ ...prev, tier: e.target.value }))}
                  className="w-full bg-white border border-rose-100 text-slate-700 text-xs rounded-xl py-2.5 px-3 focus:outline-none focus:border-rose-300 focus:ring-1 focus:ring-rose-200/50 transition-all cursor-pointer"
                >
                  <option value="Budget">Budget Tier (Economy)</option>
                  <option value="Decent">Decent & Classy (Standard)</option>
                  <option value="Luxury">Luxury / Royal (Opulence)</option>
                </select>
              </div>

              {/* Season Multiplier */}
              <div className="space-y-1.5">
                <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider font-bold">
                  Season
                </label>
                <select
                  value={calcInput.season}
                  onChange={(e) => setCalcInput(prev => ({ ...prev, season: e.target.value }))}
                  className="w-full bg-white border border-rose-100 text-slate-700 text-xs rounded-xl py-2.5 px-3 focus:outline-none focus:border-rose-300 focus:ring-1 focus:ring-rose-200/50 transition-all cursor-pointer"
                >
                  <option value="Normal">Normal Season (1.00x)</option>
                  <option value="OffSeason">OffSeason (0.90x)</option>
                  <option value="WeddingSeason">Wedding Season (1.25x)</option>
                  <option value="FestivalSeason">Festival Season (1.35x)</option>
                </select>
              </div>

              {/* Custom Inputs */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="space-y-1">
                  <label className="block text-[9px] font-mono text-slate-400 uppercase tracking-wider font-bold">
                    Food Style
                  </label>
                  <input
                    type="text"
                    value={calcInput.foodPreference}
                    onChange={(e) => setCalcInput(prev => ({ ...prev, foodPreference: e.target.value }))}
                    className="w-full bg-white border border-rose-100 text-slate-700 text-xs rounded-xl py-2 px-3 focus:outline-none"
                    placeholder="e.g. Buffet"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[9px] font-mono text-slate-400 uppercase tracking-wider font-bold">
                    Venue Type
                  </label>
                  <input
                    type="text"
                    value={calcInput.venueType}
                    onChange={(e) => setCalcInput(prev => ({ ...prev, venueType: e.target.value }))}
                    className="w-full bg-white border border-rose-100 text-slate-700 text-xs rounded-xl py-2 px-3 focus:outline-none"
                    placeholder="e.g. Lawn"
                  />
                </div>
              </div>

              {/* Feature Toggles */}
              <div className="pt-2 border-t border-rose-50 space-y-2.5">
                <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider font-bold">
                  Selected Services
                </label>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {[
                    { label: 'Transportation', key: 'transportation' },
                    { label: 'Accommodation', key: 'accommodation' },
                    { label: 'Photography', key: 'photography' },
                    { label: 'Videography', key: 'videography' },
                    { label: 'Entertainment', key: 'entertainment' }
                  ].map(toggle => (
                    <label key={toggle.key} className="flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={(calcInput as any)[toggle.key]}
                        onChange={(e) => setCalcInput(prev => ({ ...prev, [toggle.key]: e.target.checked }))}
                        className="rounded text-rose-500 focus:ring-rose-200 w-4 h-4 accent-rose-500 cursor-pointer"
                      />
                      <span className="text-slate-600 font-medium text-[11px]">{toggle.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Engine Response Output & Breakdown */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Top Stat Cards */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-gradient-to-br from-rose-500 to-pink-600 text-white p-4 rounded-3xl shadow-md flex flex-col justify-between">
                <span className="text-[10px] uppercase font-mono tracking-wider text-rose-100 font-bold">Estimated</span>
                <span className="font-display font-extrabold text-sm sm:text-lg block mt-2">
                  ₹{(calcOutput?.estimatedBudget || 0).toLocaleString('en-IN')}
                </span>
              </div>
              <div className="bg-white border border-rose-100 p-4 rounded-3xl shadow-sm flex flex-col justify-between">
                <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold">Minimum</span>
                <span className="font-display font-extrabold text-sm sm:text-lg block mt-2 text-slate-800">
                  ₹{(calcOutput?.minimumBudget || 0).toLocaleString('en-IN')}
                </span>
              </div>
              <div className="bg-white border border-rose-100 p-4 rounded-3xl shadow-sm flex flex-col justify-between">
                <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold">Maximum</span>
                <span className="font-display font-extrabold text-sm sm:text-lg block mt-2 text-slate-800">
                  ₹{(calcOutput?.maximumBudget || 0).toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Allocation Breakdown Progress Bars */}
            <div className="bg-white border border-rose-100 p-6 rounded-3xl shadow-md space-y-4">
              <h4 className="font-serif font-bold text-sm text-slate-800">Category Percentage Allocation</h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { name: 'Food & Catering (38%)', amount: calcOutput?.budgetBreakdown?.food, color: 'bg-rose-400' },
                  { name: 'Venue Rent (18%)', amount: calcOutput?.budgetBreakdown?.venue, color: 'bg-amber-400' },
                  { name: 'Decoration (15%)', amount: calcOutput?.budgetBreakdown?.decoration, color: 'bg-emerald-400' },
                  { name: 'Lighting & Sound (8%)', amount: calcOutput?.budgetBreakdown?.lighting, color: 'bg-sky-400' },
                  { name: 'Photography/Video (6%)', amount: calcOutput?.budgetBreakdown?.photographyVideography, color: 'bg-indigo-400' },
                  { name: 'Entertainment (6%)', amount: calcOutput?.budgetBreakdown?.entertainment, color: 'bg-pink-400' },
                  { name: 'Management Fee (5%)', amount: calcOutput?.budgetBreakdown?.eventManagement, color: 'bg-violet-400' },
                  { name: 'Miscellaneous (4%)', amount: calcOutput?.budgetBreakdown?.miscellaneous, color: 'bg-slate-400' }
                ].map(item => (
                  <div key={item.name} className="space-y-1.5">
                    <div className="flex justify-between items-center text-[11px]">
                      <span className="text-slate-600 font-semibold">{item.name}</span>
                      <span className="font-mono font-bold text-slate-800">₹{(item.amount || 0).toLocaleString('en-IN')}</span>
                    </div>
                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${item.color} rounded-full`} 
                        style={{ width: `${Math.min(100, Math.max(5, ((item.amount || 0) / (calcOutput?.estimatedBudget || 1)) * 100))}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Warnings and Recommendations */}
            {(calcOutput?.warnings?.length > 0 || calcOutput?.recommendations?.length > 0) && (
              <div className="bg-white border border-rose-100 p-6 rounded-3xl shadow-sm space-y-4">
                <h4 className="font-serif font-bold text-sm text-slate-800">Engine Analytics Advisory</h4>
                
                <div className="space-y-2 text-xs">
                  {calcOutput?.warnings?.map((warning: string, i: number) => (
                    <div key={i} className="flex items-start gap-2 text-amber-700 bg-amber-50 p-2.5 rounded-xl border border-amber-100/50">
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-500" />
                      <span className="font-medium leading-normal">{warning}</span>
                    </div>
                  ))}
                  {calcOutput?.recommendations?.map((recommendation: string, i: number) => (
                    <div key={i} className="flex items-start gap-2 text-emerald-700 bg-emerald-50 p-2.5 rounded-xl border border-emerald-100/50">
                      <CheckCircle className="w-4 h-4 shrink-0 mt-0.5 text-emerald-500" />
                      <span className="font-medium leading-normal">{recommendation}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* RAW JSON Response Output Panel */}
            <div className="bg-slate-900 text-slate-200 p-6 rounded-3xl shadow-xl space-y-3 relative overflow-hidden font-mono text-xs">
              <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-slate-400 font-bold">
                  <FileJson className="w-4 h-4 text-emerald-400" />
                  JSON Server-Response Payload
                </span>
                <button
                  type="button"
                  onClick={handleCopyJSON}
                  className="px-2.5 py-1 text-[10px] bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 rounded-lg font-bold transition-all flex items-center gap-1 cursor-pointer"
                >
                  {copied ? <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied!' : 'Copy Code'}
                </button>
              </div>

              <pre className="max-h-56 overflow-y-auto leading-relaxed text-[11px] scrollbar-thin scrollbar-thumb-slate-800 text-emerald-400">
                {calcOutput ? JSON.stringify(calcOutput, null, 2) : '// Calculating...'}
              </pre>
            </div>

          </div>

        </div>
      )}
    </div>
  );
};
