/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { UserRole, EventPlan, VendorProfile, PaymentRecord, Guest, ChatMessage, EventRequest } from './types';
import { INITIAL_VENDORS, INITIAL_GUESTS, INITIAL_PAYMENTS, SAMPLE_SAVED_EVENT } from './mockData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AIPlannerForm } from './components/AIPlannerForm';
import { EventPlanView } from './components/EventPlanView';
import { AIChatbot } from './components/AIChatbot';
import { ClientDashboard } from './components/ClientDashboard';
import { VendorDashboard } from './components/VendorDashboard';
import { AdminDashboards } from './components/AdminDashboards';
import { Sparkles, CalendarDays, KeyRound, Shield, Crown, HelpCircle } from 'lucide-react';

export default function App() {
  // 1. Core Sandbox States
  const [role, setRole] = useState<UserRole>('Client');
  const [activeSection, setActiveSection] = useState<string>('home');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isChatLoading, setIsChatLoading] = useState<boolean>(false);
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);

  // 2. Local Database states
  const [savedPlans, setSavedPlans] = useState<EventPlan[]>([]);
  const [activePlan, setActivePlan] = useState<EventPlan | null>(null);
  const [vendors, setVendors] = useState<VendorProfile[]>([]);
  const [guests, setGuests] = useState<Guest[]>([]);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  // 3. Sync with LocalStorage on startup
  useEffect(() => {
    const plansLocal = localStorage.getItem('auraplan_saved_plans');
    if (plansLocal) {
      const parsed = JSON.parse(plansLocal);
      setSavedPlans(parsed);
      if (parsed.length > 0) setActivePlan(parsed[0]);
    } else {
      setSavedPlans([SAMPLE_SAVED_EVENT]);
      setActivePlan(SAMPLE_SAVED_EVENT);
      localStorage.setItem('auraplan_saved_plans', JSON.stringify([SAMPLE_SAVED_EVENT]));
    }

    const vendorsLocal = localStorage.getItem('auraplan_vendors');
    if (vendorsLocal) {
      setVendors(JSON.parse(vendorsLocal));
    } else {
      setVendors(INITIAL_VENDORS);
      localStorage.setItem('auraplan_vendors', JSON.stringify(INITIAL_VENDORS));
    }

    const guestsLocal = localStorage.getItem('auraplan_guests');
    if (guestsLocal) {
      setGuests(JSON.parse(guestsLocal));
    } else {
      setGuests(INITIAL_GUESTS);
      localStorage.setItem('auraplan_guests', JSON.stringify(INITIAL_GUESTS));
    }

    const paymentsLocal = localStorage.getItem('auraplan_payments');
    if (paymentsLocal) {
      setPayments(JSON.parse(paymentsLocal));
    } else {
      setPayments(INITIAL_PAYMENTS);
      localStorage.setItem('auraplan_payments', JSON.stringify(INITIAL_PAYMENTS));
    }

    const chatLocal = localStorage.getItem('auraplan_chats');
    if (chatLocal) {
      setMessages(JSON.parse(chatLocal));
    }
  }, []);

  // Sync state modifications to storage
  const savePlans = (updated: EventPlan[]) => {
    setSavedPlans(updated);
    localStorage.setItem('auraplan_saved_plans', JSON.stringify(updated));
  };

  const saveVendors = (updated: VendorProfile[]) => {
    setVendors(updated);
    localStorage.setItem('auraplan_vendors', JSON.stringify(updated));
  };

  const saveGuests = (updated: Guest[]) => {
    setGuests(updated);
    localStorage.setItem('auraplan_guests', JSON.stringify(updated));
  };

  const savePayments = (updated: PaymentRecord[]) => {
    setPayments(updated);
    localStorage.setItem('auraplan_payments', JSON.stringify(updated));
  };

  const saveChats = (updated: ChatMessage[]) => {
    setMessages(updated);
    localStorage.setItem('auraplan_chats', JSON.stringify(updated));
  };

  // 4. API Core: Trigger AI Plan Generation
  const handleGeneratePlan = async (request: EventRequest) => {
    setIsGenerating(true);
    try {
      const res = await fetch('/api/ai/plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request)
      });
      const data = await res.json();
      
      const updatedPlans = [data, ...savedPlans];
      savePlans(updatedPlans);
      setActivePlan(data);
      
      // Auto-populate some initial payments/guests for this new plan
      const newGuests: Guest[] = [
        { id: 'g-n1', name: 'Prasad Mukherjee & Family', email: 'prasad@outlook.com', phone: '+91 98300 55443', rsvp: 'Attending', tableNumber: 'Table 1', qrPassCode: 'AURA-N-0921', sentInvitation: true },
        { id: 'g-n2', name: 'Kabir Dev', email: 'kabir@gmail.com', phone: '+91 98450 11223', rsvp: 'Pending', qrPassCode: 'AURA-N-1102', sentInvitation: false }
      ];
      saveGuests([...newGuests, ...guests]);

    } catch (err) {
      console.error("Failed to generate AI plan:", err);
    } finally {
      setIsGenerating(false);
    }
  };

  // 5. API Core: Floating Assistant Chat
  const handleSendMessage = async (text: string) => {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMessage: ChatMessage = { sender: 'user', text, timestamp };
    const updatedMessages = [...messages, userMessage];
    saveChats(updatedMessages);

    setIsChatLoading(true);
    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedMessages,
          currentPlan: activePlan
        })
      });
      const data = await res.json();
      const assistantMessage: ChatMessage = {
        sender: 'assistant',
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      saveChats([...updatedMessages, assistantMessage]);
    } catch (err) {
      console.error(err);
      const errMessage: ChatMessage = {
        sender: 'assistant',
        text: "I am having minor trouble connecting to the AI grid. For ₹5,00,000 budgets, I recommend a 35% catering, 15% decor setup, opting for in-season local florals.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      saveChats([...updatedMessages, errMessage]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // 6. Direct Vendor Contextual Chat deep link
  const handleOpenVendorChat = (vendorName: string) => {
    setIsChatOpen(true);
    const contextPrompt = `Explain why ${vendorName} is recommended for my current event plan and how they fit my specific budget constraints?`;
    handleSendMessage(contextPrompt);
  };

  // 7. Admin approvals
  const handleUpdateVendorStatus = (vendorId: string, status: 'Approved' | 'Rejected') => {
    const updated = vendors.map(v => 
      v.id === vendorId ? { ...v, verificationStatus: status } : v
    );
    saveVendors(updated);
  };

  // Helper to add chat logs from outside
  const handleAddMessage = (sender: 'user' | 'assistant', text: string) => {
    const msg: ChatMessage = {
      sender,
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    saveChats([...messages, msg]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-tr from-[#FFF5F5] via-[#FFFDFB] to-[#F0F9FF] text-slate-800 flex flex-col justify-between font-sans selection:bg-rose-200 selection:text-slate-900">
      
      {/* Master Top Nav */}
      <Navbar
        currentRole={role}
        onRoleChange={(newRole) => {
          setRole(newRole);
          // Auto switch tab views depending on chosen role demo context
          if (newRole === 'Vendor') setActiveSection('dashboard');
          else if (newRole === 'Admin' || newRole === 'Super Admin') setActiveSection('dashboard');
          else setActiveSection('home');
        }}
        onNavigate={(sec) => setActiveSection(sec)}
        activeSection={activeSection}
      />

      {/* Main Core Body Views Router */}
      <main className="flex-1 pb-16">
        {activeSection === 'home' && (
          <Hero
            onPlanClick={() => setActiveSection('planner')}
            onVendorClick={() => {
              setRole('Vendor');
              setActiveSection('dashboard');
            }}
            onExploreVendorsClick={() => setActiveSection('vendors')}
          />
        )}

        {activeSection === 'planner' && (
          <div className="py-6">
            {activePlan ? (
              <div className="space-y-6">
                <div className="max-w-7xl mx-auto px-4 flex justify-between">
                  <button
                    onClick={() => setActivePlan(null)}
                    className="text-xs bg-slate-900 border border-white/5 px-3 py-2 rounded-xl text-slate-400 hover:text-white cursor-pointer"
                  >
                    ← Form Input Sheet
                  </button>
                </div>
                <EventPlanView
                  plan={activePlan}
                  onUpdateChecklist={(updated) => {
                    const revised = savedPlans.map(p => p.id === activePlan.id ? { ...p, checklist: updated } : p);
                    savePlans(revised);
                    setActivePlan({ ...activePlan, checklist: updated });
                  }}
                  onUpdateTimeline={(updated) => {
                    const revised = savedPlans.map(p => p.id === activePlan.id ? { ...p, timeline: updated } : p);
                    savePlans(revised);
                    setActivePlan({ ...activePlan, timeline: updated });
                  }}
                  guests={guests}
                  onUpdateGuests={saveGuests}
                  payments={payments}
                  onAddPayment={(pay) => savePayments([pay, ...payments])}
                  onAddMessage={handleAddMessage}
                  onOpenVendorChat={handleOpenVendorChat}
                />
              </div>
            ) : (
              <AIPlannerForm
                onSubmit={handleGeneratePlan}
                isLoading={isGenerating}
              />
            )}
          </div>
        )}

        {/* Dynamic Demo Dashboard Selection Routing */}
        {activeSection === 'dashboard' && (
          <div className="py-4">
            {role === 'Client' && (
              <ClientDashboard
                onPlanSelect={(p) => setActivePlan(p)}
                activePlan={activePlan}
                savedPlans={savedPlans}
                vendors={vendors}
                payments={payments}
                onUpdatePayments={savePayments}
                onNavigate={(sec) => setActiveSection(sec)}
              />
            )}

            {role === 'Vendor' && (
              <VendorDashboard
                vendorProfile={vendors[0] || INITIAL_VENDORS[0]}
                onUpdateProfile={(updated) => {
                  const revised = vendors.map(v => v.id === updated.id ? updated : v);
                  saveVendors(revised);
                }}
                onNavigate={(sec) => setActiveSection(sec)}
              />
            )}

            {(role === 'Admin' || role === 'Super Admin') && (
              <AdminDashboards
                vendors={vendors}
                onUpdateVendorStatus={handleUpdateVendorStatus}
                savedPlans={savedPlans}
                payments={payments}
                isSuperAdmin={role === 'Super Admin'}
              />
            )}
          </div>
        )}

        {/* Static Pricing Section */}
        {activeSection === 'pricing' && (
          <div className="max-w-7xl mx-auto px-4 py-16 text-center space-y-12">
            <div className="space-y-3">
              <h2 className="font-serif text-3xl font-bold text-white">Transparent Luxury pricing</h2>
              <p className="text-sm text-slate-400 max-w-md mx-auto">No secret fees. Choose the tier that matches your coordination scope.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {[
                { name: 'Self-Assist Plan', price: 'Free', desc: 'Single-event local budgeting and automatic checklist tools.', features: ['1 Core Event Staging', 'Dynamic budget matrix', 'Standard vendor list'] },
                { name: 'AuraPlan Elite', price: '₹4,999', desc: 'Deep model chat integrations, weather risks and matching scores.', features: ['Unlimited active events', 'Real-time Gemini assistance', 'Table seating visual plans', 'QR digital check-in entry passes'] },
                { name: 'VIP Concierge', price: '₹14,999', desc: '1-on-1 human planner audits + complete priority support.', features: ['Everything in Elite', 'Human-in-the-loop expert advice', 'Custom contract legal templates', '24/7 dedicated support'] }
              ].map(tier => (
                <div key={tier.name} className="bg-slate-900/60 p-6 rounded-2xl border border-white/10 text-left space-y-4 flex flex-col justify-between">
                  <div className="space-y-3">
                    <h3 className="font-display font-semibold text-base text-white">{tier.name}</h3>
                    <p className="font-mono text-2xl font-bold text-emerald-400">{tier.price}</p>
                    <p className="text-xs text-slate-400 font-sans">{tier.desc}</p>
                    <ul className="space-y-2 text-xs text-slate-300 pt-4">
                      {tier.features.map(f => <li key={f}>✓ {f}</li>)}
                    </ul>
                  </div>
                  <button 
                    onClick={() => setActiveSection('planner')}
                    className="w-full bg-slate-950 border border-white/10 hover:text-emerald-400 py-2 rounded-lg text-xs font-display font-semibold transition-colors cursor-pointer"
                  >
                    Select Tier
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Directory Vendors List */}
        {activeSection === 'vendors' && (
          <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
            <div>
              <h2 className="font-serif text-2xl font-bold text-white">Pre-Vetted Partner Directory</h2>
              <p className="text-xs text-slate-400">Direct bookings across verified caterers, floral decorators, and photographers.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {vendors.map(vendor => (
                <div key={vendor.id} className="bg-slate-900/40 border border-white/10 rounded-2xl p-5 space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="font-mono text-[9px] uppercase tracking-wider bg-slate-950 text-slate-400 px-2 py-0.5 rounded border border-white/5">
                        {vendor.category}
                      </span>
                      <h4 className="font-display font-bold text-base text-white mt-1">{vendor.businessName}</h4>
                    </div>
                    <span className="font-mono text-xs text-amber-400 font-bold">★ 4.9</span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed font-sans">{vendor.description}</p>

                  <div className="flex gap-2 text-[11px] font-mono text-slate-400 border-t border-white/5 pt-3">
                    <span>Exp: {vendor.experience} Years</span>
                    <span>•</span>
                    <span>Rate: ₹{vendor.pricing.toLocaleString('en-IN')}{vendor.category === 'Caterers' ? '/plt' : ''}</span>
                  </div>

                  <button
                    onClick={() => handleOpenVendorChat(vendor.businessName)}
                    className="w-full bg-slate-950 hover:bg-slate-900 border border-white/10 text-slate-200 py-2 rounded-xl text-xs font-display font-semibold transition-colors cursor-pointer text-center"
                  >
                    Consult AI About This Vendor
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Floating conversational helper */}
      <AIChatbot
        messages={messages}
        onSendMessage={handleSendMessage}
        isLoading={isChatLoading}
        currentPlan={activePlan}
        isOpen={isChatOpen}
        onToggleOpen={() => setIsChatOpen(!isChatOpen)}
      />

      {/* Soft Elegant Footer */}
      <footer className="border-t border-rose-100 bg-white/60 backdrop-blur-md py-10 mt-auto text-slate-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-sm tracking-tight text-rose-500">
              AURA<span className="text-amber-500">PLAN</span>
            </span>
            <span>•</span>
            <span>Your Personal Celebrations Companion</span>
          </div>
          
          <div className="flex gap-4 text-slate-500">
            <a href="#privacy" className="hover:text-rose-500 transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-rose-500 transition-colors">Planning Terms</a>
            <a href="#contact" className="hover:text-rose-500 transition-colors">Contact Us</a>
          </div>

          <div className="text-[10px] text-slate-400">
            © 2026 AuraPlan. Handcrafted with love.
          </div>
        </div>
      </footer>

    </div>
  );
}
