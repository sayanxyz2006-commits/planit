/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { EventPlan, RecommendedVendor, ChecklistItem, Guest, PaymentRecord } from '../types';
import { 
  Sparkles, Wallet, Calendar, Users, ListTodo, Layers, Landmark, 
  MapPin, CheckCircle2, Circle, AlertTriangle, CloudSun, Utensils, 
  Paintbrush, Lightbulb, Camera, Music, BookOpen, UserCheck, 
  ArrowRight, HeartHandshake, ShieldCheck, Download, Plus, Trash2, Send
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface EventPlanViewProps {
  plan: EventPlan;
  onUpdateChecklist: (updatedChecklist: ChecklistItem[]) => void;
  onUpdateTimeline: (updatedTimeline: any[]) => void;
  guests: Guest[];
  onUpdateGuests: (updatedGuests: Guest[]) => void;
  payments: PaymentRecord[];
  onAddPayment: (payment: PaymentRecord) => void;
  onAddMessage: (sender: 'user' | 'assistant', text: string) => void;
  onOpenVendorChat: (vendorName: string) => void;
}

const COLORS = ['#10b981', '#f59e0b', '#3b82f6', '#ec4899', '#8b5cf6', '#64748b', '#f43f5e'];

export const EventPlanView: React.FC<EventPlanViewProps> = ({
  plan,
  onUpdateChecklist,
  onUpdateTimeline,
  guests,
  onUpdateGuests,
  payments,
  onAddPayment,
  onAddMessage,
  onOpenVendorChat
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'budget' | 'vendors' | 'timeline' | 'guests' | 'seating'>('overview');
  
  // Local states for custom interactions
  const [newGuestName, setNewGuestName] = useState('');
  const [newGuestEmail, setNewGuestEmail] = useState('');
  const [newGuestPhone, setNewGuestPhone] = useState('');
  
  // Seating plan interaction
  const [selectedTable, setSelectedTable] = useState('Table 1');
  const [selectedGuestForSeating, setSelectedGuestForSeating] = useState<string>('');

  // AI Budget optimization helper call
  const [optimizationPrompt, setOptimizationPrompt] = useState('');
  const [optimizationReply, setOptimizationReply] = useState<string>('');
  const [isOptimizing, setIsOptimizing] = useState(false);

  const triggerBudgetOptimization = async () => {
    setIsOptimizing(true);
    try {
      const res = await fetch('/api/ai/budget-optimize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          budget: plan.estimatedTotalBudget,
          categories: plan.budgetBreakdown,
          eventType: plan.details.eventType
        })
      });
      const data = await res.json();
      setOptimizationReply(data.suggestion);
    } catch (err) {
      console.error(err);
      setOptimizationReply("Try allocating 35% to Catering, 15% to Decor, 10% to Photography, and keeping a 10% reserve. Restricting guest count by 15% would cut catering bills significantly.");
    } finally {
      setIsOptimizing(false);
    }
  };

  // Checklist helper
  const handleToggleChecklist = (id: string) => {
    const updated = plan.checklist.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    );
    onUpdateChecklist(updated);
  };

  // Timeline milestone toggle
  const handleToggleMilestone = (id: string) => {
    const updated = plan.timeline.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    );
    onUpdateTimeline(updated);
  };

  // Guest actions
  const handleAddGuest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGuestName || !newGuestEmail) return;
    const newGuest: Guest = {
      id: 'g-' + Date.now(),
      name: newGuestName,
      email: newGuestEmail,
      phone: newGuestPhone || '+91 99999 99999',
      rsvp: 'Pending',
      qrPassCode: 'AURA-G-' + Math.floor(1000 + Math.random() * 9000),
      sentInvitation: false
    };
    onUpdateGuests([...guests, newGuest]);
    setNewGuestName('');
    setNewGuestEmail('');
    setNewGuestPhone('');
  };

  const handleToggleInvitation = (id: string) => {
    const updated = guests.map(g => 
      g.id === id ? { ...g, sentInvitation: true } : g
    );
    onUpdateGuests(updated);
  };

  const handleUpdateRSVP = (id: string, rsvp: 'Attending' | 'Declined' | 'Pending') => {
    const updated = guests.map(g => 
      g.id === id ? { ...g, rsvp } : g
    );
    onUpdateGuests(updated);
  };

  const handleDeleteGuest = (id: string) => {
    const updated = guests.filter(g => g.id !== id);
    onUpdateGuests(updated);
  };

  // Seating plan: assign selected guest to selected table
  const handleAssignTable = () => {
    if (!selectedGuestForSeating) return;
    const updated = guests.map(g => 
      g.id === selectedGuestForSeating ? { ...g, tableNumber: selectedTable } : g
    );
    onUpdateGuests(updated);
    setSelectedGuestForSeating('');
  };

  // Remove guest from table
  const handleRemoveFromTable = (id: string) => {
    const updated = guests.map(g => 
      g.id === id ? { ...g, tableNumber: undefined } : g
    );
    onUpdateGuests(updated);
  };

  // Budget calculations
  const totalAllocated = plan.budgetBreakdown.reduce((sum, item) => sum + item.allocated, 0);
  const checklistCompletionRate = plan.checklist.length > 0 
    ? Math.round((plan.checklist.filter(c => c.completed).length / plan.checklist.length) * 100)
    : 0;

  // Chart data formatting
  const chartData = plan.budgetBreakdown.map((item) => ({
    name: item.name,
    value: item.allocated
  }));

  // Simulate Booking a Vendor
  const [bookedVendorIds, setBookedVendorIds] = useState<string[]>([]);
  const handleBookVendor = (vendor: RecommendedVendor) => {
    if (bookedVendorIds.includes(vendor.id)) return;
    setBookedVendorIds([...bookedVendorIds, vendor.id]);
    
    // Add payment invoice
    const newInvoice: PaymentRecord = {
      id: 'p-' + Date.now(),
      eventId: plan.id,
      vendorName: vendor.name,
      category: vendor.category,
      amount: Math.round(vendor.price * 0.3), // 30% advance
      dueDate: '2026-08-30',
      status: 'Pending',
      type: 'Advance',
      invoiceNumber: 'INV-' + Math.floor(1000 + Math.random() * 9000)
    };
    onAddPayment(newInvoice);

    onAddMessage('assistant', `✨ Congratulations! You have booked **${vendor.name}** for your event. I have drafted a 30% Advance payment invoice of **₹${newInvoice.amount.toLocaleString('en-IN')}** for approval in your billing dashboard.`);
  };

  // Report Export Print Layout
  const handleExportReport = () => {
    window.print();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6" id="event-plan-dashboard">
      
      {/* Premium Event Plan Header Banner */}
      <div className="bg-gradient-to-r from-rose-400 via-pink-400 to-amber-300 border border-rose-200 rounded-3xl p-6 sm:p-8 relative overflow-hidden mb-8 shadow-xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-60 h-60 bg-white/10 rounded-full blur-[60px] pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 border border-white/40 text-white font-mono text-xs uppercase tracking-wider font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              Your Celebration Blueprint
            </div>
            
            <h1 className="font-serif font-bold text-2xl sm:text-3xl lg:text-4xl text-white tracking-tight">
              {plan.name}
            </h1>
            
            <div className="flex flex-wrap items-center gap-y-2 gap-x-4 font-sans text-xs text-pink-50">
              <span className="flex items-center gap-1.5 font-medium">
                <MapPin className="w-3.5 h-3.5 text-white" />
                {plan.details.city} {plan.details.venue ? `• ${plan.details.venue}` : ''}
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <Calendar className="w-3.5 h-3.5 text-white" />
                {plan.details.eventDate} ({plan.details.eventTime})
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <Users className="w-3.5 h-3.5 text-white" />
                {plan.details.guestsCount} Special Guests
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleExportReport}
              className="flex items-center gap-2 bg-white hover:bg-rose-50 border border-rose-100 text-rose-500 font-display font-semibold text-xs tracking-wider uppercase px-4 py-3 rounded-xl transition-all cursor-pointer shadow-sm"
              id="btn-export-pdf"
            >
              <Download className="w-3.5 h-3.5" />
              Save or Print
            </button>
            <span className="px-4 py-2 rounded-xl bg-white/20 border border-white/30 text-white font-mono text-xs font-bold uppercase tracking-wider">
              Budget Target: ₹{plan.details.budget.toLocaleString('en-IN')}
            </span>
          </div>
        </div>

        {/* Global Progress Bar */}
        <div className="mt-6 pt-6 border-t border-white/20 grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-sans text-pink-50 font-bold">
              <span>Overall Planning Checklist Completion</span>
              <span className="text-white font-semibold">{checklistCompletionRate}%</span>
            </div>
            <div className="w-full bg-white/25 h-2 rounded-full overflow-hidden border border-white/10">
              <div 
                className="h-full bg-white transition-all duration-500" 
                style={{ width: `${checklistCompletionRate}%` }}
              />
            </div>
          </div>
          <div className="sm:text-center text-xs text-pink-50 font-sans font-medium">
            Suggested Helpers: <strong className="text-white">{plan.suggestedTeamSize} coordinators</strong>
          </div>
          <div className="sm:text-right text-xs text-pink-50 font-sans font-medium">
            Timeline Goal: <strong className="text-white">{plan.estimatedCompletionTimeline}</strong>
          </div>
        </div>
      </div>

      {/* Horizontal Dashboard Tabs */}
      <div className="flex overflow-x-auto gap-1 border-b border-rose-100 pb-2.5 mb-8" id="dashboard-tab-headers">
        {[
          { id: 'overview', label: 'Overview & Aesthetic', icon: Sparkles },
          { id: 'budget', label: 'AI Budget Planner', icon: Wallet },
          { id: 'vendors', label: 'AI Vendor Matching', icon: HeartHandshake },
          { id: 'timeline', label: 'Milestones & Tasks', icon: Calendar },
          { id: 'guests', label: 'Guest List', icon: Users },
          { id: 'seating', label: 'Interactive Seating Plan', icon: Landmark }
        ].map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-display text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-rose-500 border border-rose-400 text-white shadow-sm'
                  : 'text-slate-600 hover:text-rose-500 hover:bg-rose-50/50'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* TAB CONTENT: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="tab-content-overview">
          
          {/* Aesthetic curation ideas */}
          <div className="lg:col-span-8 space-y-8">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Menu */}
              <div className="glass-panel p-6 rounded-2xl space-y-4">
                <h3 className="font-display font-bold text-lg text-slate-800 flex items-center gap-2">
                  <Utensils className="w-5 h-5 text-orange-400" />
                  Suggested Gourmet Menu
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-600 font-medium">
                  {plan.suggestedMenu.map((dish, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-orange-400 rounded-full mt-1.5 shrink-0" />
                      <span>{dish}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Decor */}
              <div className="glass-panel p-6 rounded-2xl space-y-4">
                <h3 className="font-display font-bold text-lg text-slate-800 flex items-center gap-2">
                  <Paintbrush className="w-5 h-5 text-rose-400" />
                  Scenic Decor Staging Ideas
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-600 font-medium">
                  {plan.decorationIdeas.map((idea, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-rose-400 rounded-full mt-1.5 shrink-0" />
                      <span>{idea}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Lighting */}
              <div className="glass-panel p-6 rounded-2xl space-y-4">
                <h3 className="font-display font-bold text-lg text-slate-800 flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-amber-400" />
                  Ambient Lighting Concept
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-600 font-medium">
                  {plan.lightingIdeas.map((idea, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-amber-400 rounded-full mt-1.5 shrink-0" />
                      <span>{idea}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Entertainment */}
              <div className="glass-panel p-6 rounded-2xl space-y-4">
                <h3 className="font-display font-bold text-lg text-slate-800 flex items-center gap-2">
                  <Music className="w-5 h-5 text-sky-400" />
                  Entertainment & Vibe Curation
                </h3>
                <ul className="space-y-2.5 text-sm text-slate-600 font-medium">
                  {plan.entertainmentSuggestions?.map((idea, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-sky-400 rounded-full mt-1.5 shrink-0" />
                      <span>{idea}</span>
                    </li>
                  )) || (
                    <li className="text-slate-500 italic">Live unplugged acoustic musicians and heritage entrance welcoming instrumental sets.</li>
                  )}
                </ul>
              </div>

            </div>

            {/* Contingencies / Backup */}
            <div className="glass-panel p-6 rounded-2xl space-y-3.5 border-l-4 border-l-orange-400">
              <h3 className="font-display font-bold text-lg text-slate-800 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-orange-400" />
                Celebration Backup & Weather Comfort
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed font-medium">
                {plan.backupPlans}
              </p>
              {plan.weatherRecommendations && (
                <div className="flex items-start gap-2 bg-rose-50/55 p-3 rounded-xl border border-rose-100/50 mt-2">
                  <CloudSun className="w-4.5 h-4.5 text-rose-500 mt-0.5 shrink-0" />
                  <p className="text-xs text-slate-600 font-semibold">{plan.weatherRecommendations}</p>
                </div>
              )}
            </div>

          </div>

          {/* Quick Stats, Risk Analysis */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Quick Summary Cards */}
            <div className="glass-panel p-6 rounded-2xl space-y-4">
              <h3 className="font-display font-bold text-lg text-slate-800">Event Metadata</h3>
              <div className="space-y-3 text-sm font-medium">
                <div className="flex justify-between border-b border-rose-50 pb-2">
                  <span className="text-slate-500 font-normal">Setting Style:</span>
                  <span className="text-slate-800 font-semibold">{plan.details.isOutdoor ? 'Outdoor Space' : 'Indoor Ballroom'}</span>
                </div>
                <div className="flex justify-between border-b border-rose-50 pb-2">
                  <span className="text-slate-500 font-normal">Theme Base:</span>
                  <span className="text-rose-500 font-semibold">{plan.details.themePreference || 'Classic Fine Art'}</span>
                </div>
                <div className="flex justify-between border-b border-rose-50 pb-2">
                  <span className="text-slate-500 font-normal">Food Selection:</span>
                  <span className="text-slate-800 font-semibold">{plan.details.foodPreference || 'Gourmet Buffet'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-normal">Vibe Score:</span>
                  <span className="text-rose-500 font-mono text-xs uppercase font-semibold">Wonderfully Smooth</span>
                </div>
              </div>
            </div>

            {/* Risk Analysis Log */}
            <div className="glass-panel p-6 rounded-2xl space-y-4">
              <h3 className="font-display font-bold text-lg text-slate-800 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-rose-500" />
                Peace-of-Mind Guidelines
              </h3>
              <div className="space-y-3">
                {plan.riskAnalysis.map((risk, idx) => (
                  <div key={idx} className="bg-rose-50/50 p-3 rounded-xl border border-rose-100/50 space-y-1">
                    <p className="font-mono text-[10px] text-rose-500 uppercase tracking-widest font-bold">Guideline {idx + 1}</p>
                    <p className="text-xs text-slate-600 font-semibold">{risk}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      )}

      {/* TAB CONTENT: BUDGET PLANNER */}
      {activeTab === 'budget' && (
        <div className="space-y-8" id="tab-content-budget">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Allocation Chart */}
            <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-rose-100 flex flex-col items-center justify-center text-center shadow-sm">
              <h3 className="font-display font-bold text-lg text-slate-800 mb-4">Budget Division Visualizer</h3>
              <div className="w-full h-64 relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(val: number) => `₹${val.toLocaleString('en-IN')}`}
                      contentStyle={{ backgroundColor: '#ffffff', borderColor: '#ffe4e6', borderRadius: '12px', color: '#1e293b' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                
                {/* Total Counter inside */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 space-y-0.5 pointer-events-none">
                  <p className="font-sans text-[10px] text-slate-500 uppercase tracking-wider font-bold">Total Budget</p>
                  <p className="font-sans text-base font-bold text-slate-800">₹{totalAllocated.toLocaleString('en-IN')}</p>
                </div>
              </div>

              {/* Chart Legend */}
              <div className="grid grid-cols-2 gap-3 text-left w-full mt-4 border-t border-rose-50 pt-4">
                {plan.budgetBreakdown.map((item, idx) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                    <span className="font-sans text-[11px] text-slate-600 font-medium truncate">{item.name} ({Math.round(item.allocated / plan.estimatedTotalBudget * 100)}%)</span>
                  </div>
                ))}
              </div>
            </div>

            {/* List Table of Budgets */}
            <div className="lg:col-span-7 space-y-6">
              <div className="glass-panel rounded-2xl overflow-hidden shadow-sm">
                <div className="px-6 py-4 border-b border-rose-100 flex justify-between items-center bg-rose-50/40">
                  <h3 className="font-display font-bold text-base text-slate-800">Budget Category Allocations</h3>
                  <span className="font-sans text-xs text-slate-500 font-semibold">Amounts in Rupees (₹)</span>
                </div>
                
                <div className="divide-y divide-rose-100/50">
                  {plan.budgetBreakdown.map((item) => (
                    <div key={item.name} className="px-6 py-3.5 flex items-center justify-between hover:bg-rose-50/20 transition-colors">
                      <div className="space-y-1">
                        <p className="font-display font-bold text-sm text-slate-800">{item.name}</p>
                        <p className="font-sans text-[10px] text-slate-500 font-medium">Pre-booked: ₹{item.spent.toLocaleString('en-IN')}</p>
                      </div>
                      <div className="text-right space-y-1">
                        <p className="font-sans text-sm font-bold text-rose-500">₹{item.allocated.toLocaleString('en-IN')}</p>
                        <span className="inline-block font-sans text-[9px] uppercase tracking-wider bg-emerald-50 text-emerald-600 px-1.5 py-0.5 rounded border border-emerald-100 font-bold">
                          {item.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI Cost-Cutting Optimizer Card */}
              <div className="bg-gradient-to-r from-rose-50 via-amber-50 to-orange-50 border border-rose-100 p-5 rounded-2xl relative overflow-hidden shadow-sm">
                <div className="absolute top-0 right-0 w-40 h-40 bg-rose-400/5 rounded-full blur-xl pointer-events-none" />
                
                <div className="flex items-start gap-3 relative z-10">
                  <div className="w-9 h-9 rounded-xl bg-rose-400/10 border border-rose-400/20 flex items-center justify-center shrink-0 mt-0.5">
                    <Sparkles className="w-4.5 h-4.5 text-rose-500" />
                  </div>
                  <div className="space-y-3 w-full">
                    <div>
                      <h4 className="font-display font-bold text-sm text-slate-800">Sweet Celebrations AI Budget Optimizer</h4>
                      <p className="text-xs text-slate-600 font-medium">Is this budget too tight? Request suggestions for friendly alternatives in decor, menus, and florals to save on total expenses without losing the magic.</p>
                    </div>

                    <button
                      onClick={triggerBudgetOptimization}
                      disabled={isOptimizing}
                      className="inline-flex items-center gap-1.5 bg-gradient-to-r from-rose-400 to-amber-400 hover:from-rose-500 hover:to-amber-500 text-white font-display font-bold text-xs tracking-wider uppercase px-4 py-2.5 rounded-xl transition-all cursor-pointer disabled:opacity-50 shadow-sm"
                    >
                      {isOptimizing ? 'Reviewing alternatives...' : 'Calculate Cozy Suggestions'}
                    </button>

                    {optimizationReply && (
                      <div className="bg-white/95 border border-rose-100 p-4 rounded-xl text-xs text-slate-700 leading-relaxed font-sans space-y-2 mt-2 shadow-sm font-medium">
                        <span className="font-sans font-bold text-rose-500 uppercase tracking-wider block text-[10px]">AI Suggestions Breakdown:</span>
                        <p>{optimizationReply}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* TAB CONTENT: VENDORS */}
      {activeTab === 'vendors' && (
        <div className="space-y-8" id="tab-content-vendors">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {plan.recommendedVendors.map((vendor) => {
              const isBooked = bookedVendorIds.includes(vendor.id);
              return (
                <div 
                  key={vendor.id} 
                  className={`bg-white/95 rounded-2xl border transition-all overflow-hidden relative flex flex-col justify-between shadow-sm hover:shadow-md ${
                    isBooked ? 'border-emerald-300 ring-2 ring-emerald-50' : 'border-rose-100 hover:border-rose-200'
                  }`}
                >
                  {/* Category Stamp */}
                  <div className="p-5 space-y-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="font-mono text-[9px] uppercase tracking-wider bg-rose-50 text-rose-500 px-2 py-0.5 rounded border border-rose-100 font-bold">
                          {vendor.category}
                        </span>
                        <h4 className="font-display font-bold text-base text-slate-800 mt-1.5 truncate">
                          {vendor.name}
                        </h4>
                        <p className="font-sans text-xs text-slate-500 flex items-center gap-1 mt-0.5 font-medium">
                          <MapPin className="w-3.5 h-3.5" />
                          {vendor.location}
                        </p>
                      </div>

                      {/* AI Match score badge */}
                      <div className="text-right shrink-0">
                        <div className="inline-flex items-center gap-1 bg-amber-50 border border-amber-200 text-amber-600 text-[10px] font-mono font-bold px-2 py-1 rounded-lg">
                          <Sparkles className="w-3 h-3 text-amber-500" />
                          {vendor.matchScore}% Match
                        </div>
                      </div>
                    </div>

                    {/* Quick pricing / stats */}
                    <div className="grid grid-cols-3 gap-2 bg-rose-50/50 p-2.5 rounded-xl text-center border border-rose-100/50">
                      <div>
                        <p className="font-sans text-[10px] text-slate-500 uppercase tracking-wide font-semibold">Estimate</p>
                        <p className="font-sans text-xs font-bold text-slate-800">
                          ₹{vendor.price.toLocaleString('en-IN')}{vendor.category === 'Caterers' ? '/plt' : ''}
                        </p>
                      </div>
                      <div>
                        <p className="font-sans text-[10px] text-slate-500 uppercase tracking-wide font-semibold">Rating</p>
                        <p className="font-sans text-xs font-bold text-slate-800">★ {vendor.rating}</p>
                      </div>
                      <div>
                        <p className="font-sans text-[10px] text-slate-500 uppercase tracking-wide font-semibold">Experience</p>
                        <p className="font-sans text-xs font-bold text-slate-800">{vendor.experience} Yrs</p>
                      </div>
                    </div>

                    {/* Portfolio tag preview */}
                    <div className="space-y-1.5">
                      <p className="font-sans text-[10px] text-slate-500 font-semibold">Featured styles:</p>
                      <div className="flex flex-wrap gap-1">
                        {vendor.portfolio.map((tag, i) => (
                          <span key={i} className="text-[9px] bg-white border border-rose-100 text-slate-600 px-1.5 py-0.5 rounded font-medium">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* AI reasoning explanation */}
                    <div className="bg-rose-50/30 p-3 rounded-xl border border-rose-100/30 text-xs text-slate-600 leading-relaxed italic font-sans font-medium">
                      " {vendor.aiReason} "
                    </div>
                  </div>

                  {/* Actions footer */}
                  <div className="p-4 bg-rose-50/25 border-t border-rose-100 flex gap-2">
                    <button
                      onClick={() => onOpenVendorChat(vendor.name)}
                      className="flex-1 bg-white hover:bg-rose-50 border border-rose-100 text-rose-500 font-display font-bold text-xs tracking-wider uppercase py-2.5 rounded-xl transition-all cursor-pointer text-center shadow-sm"
                    >
                      Consult Partner
                    </button>
                    
                    <button
                      onClick={() => handleBookVendor(vendor)}
                      disabled={isBooked}
                      className={`flex-1 font-display font-bold text-xs tracking-wider uppercase py-2.5 rounded-xl transition-all cursor-pointer text-center shadow-sm ${
                        isBooked 
                          ? 'bg-emerald-50 border border-emerald-100 text-emerald-600 cursor-not-allowed'
                          : 'bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-500 hover:to-teal-500 text-white'
                      }`}
                    >
                      {isBooked ? 'Booked (30% Paid)' : 'Book Instantly'}
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB CONTENT: TIMELINE & MILESTONES */}
      {activeTab === 'timeline' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="tab-content-timeline">
          
          {/* Timeline steps */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="font-serif text-lg text-slate-800 mb-4 font-bold">Milestone Calendar Checks</h3>
            
            <div className="relative border-l-2 border-rose-100 ml-4 pl-6 space-y-8">
              {plan.timeline.map((milestone) => (
                <div key={milestone.id} className="relative">
                  
                  {/* Interactive toggle circle node */}
                  <button 
                    onClick={() => handleToggleMilestone(milestone.id)}
                    className="absolute -left-[35px] top-0.5 w-6 h-6 rounded-full flex items-center justify-center border transition-all cursor-pointer"
                    style={{
                      backgroundColor: milestone.completed ? '#10b981' : '#ffffff',
                      borderColor: milestone.completed ? '#10b981' : '#fecdd3'
                    }}
                  >
                    {milestone.completed && <CheckCircle2 className="w-4 h-4 text-white" />}
                  </button>

                  <div className="space-y-2">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-rose-500 font-bold">
                      {milestone.timeframe}
                    </span>
                    <h4 className="font-display font-bold text-base text-slate-800">
                      {milestone.title}
                    </h4>

                    <div className="space-y-1.5 pl-2 mt-2">
                      {milestone.tasks.map((task: string, idx: number) => (
                        <p key={idx} className="text-xs text-slate-600 flex items-start gap-2 leading-relaxed font-semibold">
                          <span className="w-1.5 h-1.5 bg-rose-400 rounded-full mt-1.5 shrink-0" />
                          <span>{task}</span>
                        </p>
                      ))}
                    </div>
                  </div>

                </div>
              ))}
            </div>
          </div>

          {/* Checklist Todo cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-panel p-6 rounded-2xl shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-display font-bold text-base text-slate-800 flex items-center gap-2">
                  <ListTodo className="w-5 h-5 text-rose-500" />
                  Automated Event Checklist
                </h3>
                <span className="font-sans text-xs text-slate-505 font-bold">
                  {plan.checklist.filter(c => c.completed).length} / {plan.checklist.length} Done
                </span>
              </div>

              <div className="space-y-2.5 max-h-96 overflow-y-auto pr-1">
                {plan.checklist.map((item) => (
                  <div 
                    key={item.id}
                    onClick={() => handleToggleChecklist(item.id)}
                    className={`p-3 rounded-xl border flex items-center gap-3 transition-colors cursor-pointer select-none ${
                      item.completed 
                        ? 'bg-emerald-50/50 border-emerald-100 text-slate-400 line-through' 
                        : 'bg-white border-rose-100 text-slate-700 hover:border-rose-200 hover:bg-rose-50/10 shadow-sm font-semibold'
                    }`}
                  >
                    <button className="shrink-0 text-slate-400 hover:text-rose-500">
                      {item.completed ? (
                        <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 fill-emerald-100" />
                      ) : (
                        <Circle className="w-4.5 h-4.5" />
                      )}
                    </button>
                    <div>
                      <p className="text-xs font-sans leading-snug font-semibold">{item.task}</p>
                      <span className="text-[9px] font-mono uppercase tracking-wider text-slate-500 block mt-0.5">
                        {item.category}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      )}

      {/* TAB CONTENT: GUEST LIST MANAGEMENT */}
      {activeTab === 'guests' && (
        <div className="space-y-8" id="tab-content-guests">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Add guest form */}
            <div className="lg:col-span-4 bg-white/95 p-6 rounded-2xl border border-rose-100 space-y-4 shadow-sm">
              <h3 className="font-display font-bold text-base text-slate-800 flex items-center gap-2">
                <Plus className="w-4.5 h-4.5 text-rose-500" />
                Add Guest to Board
              </h3>

              <form onSubmit={handleAddGuest} className="space-y-4 text-xs font-medium">
                <div className="space-y-1.5">
                  <label className="text-slate-500 font-mono uppercase tracking-wider font-bold">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Priyanjali Bose"
                    value={newGuestName}
                    onChange={(e) => setNewGuestName(e.target.value)}
                    className="w-full bg-white border border-rose-100 text-slate-700 rounded-lg py-2.5 px-3 focus:outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-200/50"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-500 font-mono uppercase tracking-wider font-bold">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="priyanjali@gmail.com"
                    value={newGuestEmail}
                    onChange={(e) => setNewGuestEmail(e.target.value)}
                    className="w-full bg-white border border-rose-100 text-slate-700 rounded-lg py-2.5 px-3 focus:outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-200/50"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-500 font-mono uppercase tracking-wider font-bold">Phone number</label>
                  <input
                    type="text"
                    placeholder="+91 98311 00000"
                    value={newGuestPhone}
                    onChange={(e) => setNewGuestPhone(e.target.value)}
                    className="w-full bg-white border border-rose-100 text-slate-700 rounded-lg py-2.5 px-3 focus:outline-none focus:border-rose-400 focus:ring-1 focus:ring-rose-200/50"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-rose-400 to-amber-400 hover:from-rose-500 hover:to-amber-500 text-white font-display font-bold tracking-wider uppercase py-2.5 rounded-lg transition-all cursor-pointer shadow-sm"
                >
                  Register Guest
                </button>
              </form>
            </div>

            {/* List and RSVP controls */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex justify-between items-center bg-rose-50/50 p-4 rounded-xl border border-rose-100">
                <div className="flex gap-4 text-xs font-bold text-slate-700">
                  <span className="text-slate-500 font-normal">Total: <strong className="text-slate-800">{guests.length}</strong></span>
                  <span className="text-emerald-600">Attending: <strong>{guests.filter(g => g.rsvp === 'Attending').length}</strong></span>
                  <span className="text-slate-500 font-normal">Pending: <strong>{guests.filter(g => g.rsvp === 'Pending').length}</strong></span>
                  <span className="text-rose-500">Declined: <strong>{guests.filter(g => g.rsvp === 'Declined').length}</strong></span>
                </div>
              </div>

              <div className="glass-panel rounded-2xl overflow-hidden overflow-x-auto shadow-sm">
                <table className="w-full text-left text-xs">
                  <thead className="bg-rose-50/70 font-sans uppercase tracking-wider text-slate-500 font-bold border-b border-rose-100">
                    <tr>
                      <th className="p-4">Name</th>
                      <th className="p-4">RSVP Status</th>
                      <th className="p-4">Invitation Pass</th>
                      <th className="p-4">Table No.</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-rose-100/40">
                    {guests.map((guest) => (
                      <tr key={guest.id} className="hover:bg-rose-50/20 transition-colors">
                        <td className="p-4">
                          <p className="font-bold text-slate-800">{guest.name}</p>
                          <p className="text-[10px] text-slate-500 font-semibold">{guest.email}</p>
                        </td>
                        <td className="p-4">
                          <select
                            value={guest.rsvp}
                            onChange={(e) => handleUpdateRSVP(guest.id, e.target.value as any)}
                            className="bg-white border border-rose-100 text-xs text-slate-700 rounded px-2 py-1 focus:outline-none cursor-pointer font-semibold"
                          >
                            <option value="Pending">Pending</option>
                            <option value="Attending">Attending</option>
                            <option value="Declined">Declined</option>
                          </select>
                        </td>
                        <td className="p-4">
                          {guest.sentInvitation ? (
                            <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-600 border border-emerald-100 px-2 py-0.5 rounded font-mono text-[10px] font-bold">
                              Code: {guest.qrPassCode}
                            </span>
                          ) : (
                            <button
                              onClick={() => handleToggleInvitation(guest.id)}
                              className="bg-gradient-to-r from-rose-400 to-amber-400 hover:from-rose-500 hover:to-amber-500 text-white font-display font-bold text-[10px] uppercase px-2 py-1 rounded cursor-pointer shadow-sm"
                            >
                              Issue Entry Pass
                            </button>
                          )}
                        </td>
                        <td className="p-4">
                          <span className="text-slate-700 font-semibold font-sans">{guest.tableNumber || 'Unassigned'}</span>
                        </td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => handleDeleteGuest(guest.id)}
                            className="text-rose-400 hover:text-rose-500"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* TAB CONTENT: INTERACTIVE SEATING PLAN */}
      {activeTab === 'seating' && (
        <div className="space-y-8" id="tab-content-seating">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Control panel */}
            <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-rose-100 space-y-6 shadow-sm">
              <div>
                <h3 className="font-display font-bold text-base text-slate-800">Table Assignment Manager</h3>
                <p className="text-xs text-slate-500 mt-1 font-semibold">Assign attending guests to tables to automatically generate your seating chart.</p>
              </div>

              {/* Steps */}
              <div className="space-y-4 text-xs font-medium">
                
                {/* Select Table */}
                <div className="space-y-1.5">
                  <label className="text-slate-500 font-sans uppercase tracking-wider font-bold text-[10px]">1. Select Target Table</label>
                  <select
                    value={selectedTable}
                    onChange={(e) => setSelectedTable(e.target.value)}
                    className="w-full bg-white border border-rose-100 text-slate-700 rounded-lg py-2.5 px-3 focus:outline-none cursor-pointer font-semibold"
                  >
                    <option value="Table 1">Table 1 (VIP Stage Right)</option>
                    <option value="Table 2">Table 2 (Banquet Left)</option>
                    <option value="Table 3">Table 3 (Banquet Right)</option>
                    <option value="Table 4">Table 4 (Family Center)</option>
                  </select>
                </div>

                {/* Select Guest */}
                <div className="space-y-1.5">
                  <label className="text-slate-500 font-sans uppercase tracking-wider font-bold text-[10px]">2. Select Unassigned Guest</label>
                  <select
                    value={selectedGuestForSeating}
                    onChange={(e) => setSelectedGuestForSeating(e.target.value)}
                    className="w-full bg-white border border-rose-100 text-slate-700 rounded-lg py-2.5 px-3 focus:outline-none cursor-pointer font-semibold"
                  >
                    <option value="">-- Choose Guest --</option>
                    {guests
                      .filter(g => g.rsvp === 'Attending' && !g.tableNumber)
                      .map(g => (
                        <option key={g.id} value={g.id}>{g.name}</option>
                      ))}
                  </select>
                </div>

                <button
                  onClick={handleAssignTable}
                  disabled={!selectedGuestForSeating}
                  className="w-full bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-50 text-white font-display font-bold tracking-wider uppercase py-2.5 rounded-lg transition-all cursor-pointer shadow-sm"
                >
                  Assign Seat
                </button>
              </div>

              {/* Table assignment counts */}
              <div className="space-y-2 border-t border-rose-100 pt-4">
                <p className="font-sans text-[10px] text-slate-500 uppercase tracking-wider font-bold">Table Statuses</p>
                {['Table 1', 'Table 2', 'Table 3', 'Table 4'].map(table => {
                  const occupants = guests.filter(g => g.tableNumber === table);
                  return (
                    <div key={table} className="flex justify-between items-center text-xs">
                      <span className="text-slate-700 font-bold">{table}</span>
                      <span className="font-sans text-slate-500 font-semibold">{occupants.length} / 8 seated</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Interactive Visual Map Grid */}
            <div className="lg:col-span-8 bg-white/90 p-6 rounded-2xl border border-rose-100 space-y-6 shadow-sm">
              <h3 className="font-display font-bold text-base text-slate-800">Ceremonial Floor layout</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {['Table 1', 'Table 2', 'Table 3', 'Table 4'].map((table) => {
                  const occupants = guests.filter(g => g.tableNumber === table);
                  return (
                    <div key={table} className="bg-rose-50/20 border border-rose-100/80 rounded-2xl p-5 space-y-4">
                      <div className="flex justify-between items-center border-b border-rose-100 pb-2">
                        <h4 className="font-display font-bold text-sm text-rose-500">{table}</h4>
                        <span className="font-sans text-[10px] text-slate-500 font-semibold">{occupants.length} Seated</span>
                      </div>

                      {/* Circular Seat Visualization */}
                      <div className="flex justify-center py-4">
                        <div className="w-24 h-24 rounded-full border-2 border-dashed border-rose-200/60 flex items-center justify-center relative">
                          <span className="font-sans text-[10px] text-rose-500 font-bold uppercase">Table Core</span>
                          
                          {/* Render visual seat pegs */}
                          {[...Array(8)].map((_, i) => {
                            const angle = (i * 360) / 8;
                            const isOccupied = i < occupants.length;
                            return (
                              <div
                                key={i}
                                className="absolute w-3 h-3 rounded-full border border-rose-100 transition-all"
                                style={{
                                  transform: `rotate(${angle}deg) translate(50px) rotate(-${angle}deg)`,
                                  backgroundColor: isOccupied ? '#10b981' : '#ffe4e6'
                                }}
                              />
                            );
                          })}
                        </div>
                      </div>

                      {/* Seated Guests list */}
                      <div className="space-y-1.5 text-xs max-h-28 overflow-y-auto pr-1">
                        {occupants.map(occ => (
                          <div key={occ.id} className="flex justify-between items-center bg-white border border-rose-50 px-2 py-1 rounded shadow-sm">
                            <span className="text-slate-700 font-semibold truncate">{occ.name}</span>
                            <button 
                              onClick={() => handleRemoveFromTable(occ.id)}
                              className="text-rose-400 hover:text-rose-500 text-[10px] font-sans px-1 font-bold"
                            >
                              Remove
                            </button>
                          </div>
                        ))}
                        {occupants.length === 0 && (
                          <p className="text-slate-400 text-center italic text-[11px] py-2">No guests assigned to this table yet.</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
