/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { EventPlan, VendorProfile, PaymentRecord, Guest } from '../types';
import { 
  Sparkles, Layers, Wallet, CalendarDays, KeyRound, 
  User, CheckCircle, Clock, AlertCircle, TrendingUp, CheckCircle2,
  DollarSign, Plus, ArrowRight, Star, FileText, Landmark
} from 'lucide-react';

interface ClientDashboardProps {
  onPlanSelect: (plan: EventPlan) => void;
  activePlan: EventPlan | null;
  savedPlans: EventPlan[];
  vendors: VendorProfile[];
  payments: PaymentRecord[];
  onUpdatePayments: (updated: PaymentRecord[]) => void;
  onNavigate: (section: string) => void;
}

export const ClientDashboard: React.FC<ClientDashboardProps> = ({
  onPlanSelect,
  activePlan,
  savedPlans,
  vendors,
  payments,
  onUpdatePayments,
  onNavigate
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'events' | 'vendors' | 'billing'>('events');

  // Pay online simulator
  const handlePayInvoice = (paymentId: string) => {
    const updated = payments.map(p => {
      if (p.id === paymentId) {
        return {
          ...p,
          status: 'Paid' as const,
          paidDate: new Date().toISOString().split('T')[0]
        };
      }
      return p;
    });
    onUpdatePayments(updated);
  };

  // Compare vendors selection state
  const [selectedVendorsForComparison, setSelectedVendorsForComparison] = useState<string[]>([]);

  const toggleVendorComparison = (id: string) => {
    if (selectedVendorsForComparison.includes(id)) {
      setSelectedVendorsForComparison(selectedVendorsForComparison.filter(vId => vId !== id));
    } else if (selectedVendorsForComparison.length < 3) {
      setSelectedVendorsForComparison([...selectedVendorsForComparison, id]);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 animate-fade-in" id="client-dashboard-root">
      
      {/* Dashboard Top Navigation Sub-Tabs */}
      <div className="flex justify-between items-center flex-wrap gap-4 border-b border-rose-100 pb-4">
        <div>
          <h2 className="font-serif font-bold text-2xl text-slate-800">Celebration Management Hub</h2>
          <p className="text-xs text-slate-500 font-medium">Track and coordinate your active event, billing records, and vendor quotations with ease.</p>
        </div>

        <div className="flex bg-rose-50/50 p-1 rounded-xl border border-rose-100/80">
          {[
            { id: 'events', label: 'My Events' },
            { id: 'vendors', label: 'Compare Vendors' },
            { id: 'billing', label: 'Payments & Billing' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id as any)}
              className={`px-4 py-2 rounded-lg text-xs font-display font-bold transition-all cursor-pointer ${
                activeSubTab === tab.id
                  ? 'bg-gradient-to-r from-rose-400 to-amber-400 text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* SUB-TAB 1: MY EVENTS */}
      {activeSubTab === 'events' && (
        <div className="space-y-6" id="client-dashboard-events">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* SAVED EVENT CARDS */}
            {savedPlans.map(plan => {
              const checklistDone = plan.checklist.filter(c => c.completed).length;
              const totalChecklist = plan.checklist.length;
              const percent = totalChecklist > 0 ? Math.round((checklistDone / totalChecklist) * 100) : 0;
              
              return (
                <div 
                  key={plan.id}
                  className="bg-white rounded-2xl border border-rose-100 p-5 space-y-5 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="font-sans text-[9px] uppercase tracking-wider bg-rose-50 text-rose-500 px-2.5 py-1 rounded border border-rose-100 font-bold">
                        {plan.details.eventType}
                      </span>
                      <span className="font-sans text-[9px] bg-emerald-50 text-emerald-600 border border-emerald-100 px-2 py-0.5 rounded uppercase font-bold">
                        {plan.status}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-base text-slate-800 line-clamp-1">
                      {plan.name}
                    </h3>

                    <div className="space-y-1.5 text-xs text-slate-500 font-semibold">
                      <p>Location: <strong className="text-slate-700 font-bold">{plan.details.city}</strong></p>
                      <p>Date: <strong className="text-slate-700 font-bold">{plan.details.eventDate}</strong></p>
                      <p>Budget Allocation: <strong className="text-rose-500 font-bold">₹{plan.details.budget.toLocaleString('en-IN')}</strong></p>
                    </div>

                    {/* Progress */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] font-sans text-slate-500 font-bold">
                        <span>Checklist Tasks</span>
                        <span className="text-rose-500">{percent}%</span>
                      </div>
                      <div className="w-full bg-rose-50 h-1.5 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${percent}%` }} />
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      onPlanSelect(plan);
                      onNavigate('planner');
                    }}
                    className="w-full mt-4 flex items-center justify-center gap-2 bg-rose-50 hover:bg-rose-100 border border-rose-100 text-rose-500 py-2.5 rounded-xl text-xs font-display font-bold transition-colors cursor-pointer"
                  >
                    Open Active Suite
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}

            {/* CREATE NEW EVENT TRIGGER CARD */}
            <div 
              onClick={() => onNavigate('planner')}
              className="border-2 border-dashed border-rose-200 hover:border-rose-400 bg-white/50 hover:bg-white/80 rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer group transition-colors min-h-[220px] shadow-sm"
            >
              <div className="w-12 h-12 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-400 group-hover:text-rose-500 group-hover:bg-rose-100/50 mb-3 transition-all">
                <Plus className="w-6 h-6" />
              </div>
              <h4 className="font-display font-bold text-sm text-slate-700 group-hover:text-rose-500 transition-colors">Launch New AI Plan</h4>
              <p className="text-xs text-slate-500 max-w-[200px] mt-1 font-semibold">Plan and simulate your custom budget matrices instantly.</p>
            </div>

          </div>

        </div>
      )}

      {/* SUB-TAB 2: COMPARE VENDORS */}
      {activeSubTab === 'vendors' && (
        <div className="space-y-8" id="client-dashboard-comparison">
          
          <div className="bg-white p-5 rounded-2xl border border-rose-100 space-y-3 shadow-sm">
            <h3 className="font-display font-bold text-sm text-slate-800">Compare Elite Vendors Side-By-Side</h3>
            <p className="text-xs text-slate-500 font-semibold">Select up to 3 verified partner vendors from the directory to analyze rates, experiences, and match scores.</p>
            
            {/* Selection tags */}
            <div className="flex flex-wrap gap-2 pt-2">
              {vendors.map(vendor => {
                const isSelected = selectedVendorsForComparison.includes(vendor.id);
                return (
                  <button
                    key={vendor.id}
                    onClick={() => toggleVendorComparison(vendor.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-display transition-all cursor-pointer font-bold ${
                      isSelected 
                        ? 'bg-gradient-to-r from-rose-400 to-amber-400 text-white shadow-sm'
                        : 'bg-white border border-rose-100 text-slate-500 hover:text-rose-500 hover:bg-rose-50/50'
                    }`}
                  >
                    {vendor.businessName} ({vendor.category})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Comparison Matrix Grid */}
          {selectedVendorsForComparison.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
              {selectedVendorsForComparison.map(id => {
                const vendor = vendors.find(v => v.id === id);
                if (!vendor) return null;
                return (
                  <div key={vendor.id} className="bg-white rounded-2xl border border-rose-100 p-5 space-y-5 shadow-sm">
                    <div className="flex justify-between items-start border-b border-rose-50 pb-3">
                      <div>
                        <h4 className="font-display font-bold text-base text-slate-800">{vendor.businessName}</h4>
                        <p className="text-xs text-rose-500 font-bold font-sans">{vendor.category}</p>
                      </div>
                      <span className="text-xs bg-rose-50 text-rose-500 font-sans px-2 py-0.5 rounded border border-rose-100 font-bold">★ {vendor.pricing}/plt</span>
                    </div>

                    <div className="space-y-3.5 text-xs text-slate-600 font-semibold">
                      <div className="flex justify-between">
                        <span className="text-slate-400 font-normal">Rating score:</span>
                        <span className="font-bold text-slate-800">★ 4.9 / 5</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400 font-normal">Operational Experience:</span>
                        <span className="font-bold text-slate-800">{vendor.experience} Years</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400 font-normal">Service Category:</span>
                        <span className="font-bold text-slate-800">{vendor.category}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400 font-normal">Physical Base:</span>
                        <span className="font-bold text-slate-800">{vendor.location}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400 font-normal">Verification:</span>
                        <span className="text-emerald-600 font-bold uppercase tracking-wider">Certified Elite</span>
                      </div>
                    </div>

                    <div className="bg-rose-50/50 p-3 rounded-xl text-xs text-slate-600 border border-rose-100/50 font-semibold">
                      <strong className="text-rose-500">Aesthetics Fit:</strong> Fits traditional catering standards with perfect scoring regarding hygiene and dessert presentation.
                    </div>

                    <button
                      onClick={() => toggleVendorComparison(vendor.id)}
                      className="w-full text-xs text-rose-500 bg-rose-50 hover:bg-rose-100 border border-rose-100 py-2 rounded-lg font-display font-bold transition-all cursor-pointer text-center"
                    >
                      Remove Comparison
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12 text-slate-400 text-xs italic font-semibold">
              Select key vendors above to generate your comparison metrics card.
            </div>
          )}

        </div>
      )}

      {/* SUB-TAB 3: PAYMENTS & BILLING */}
      {activeSubTab === 'billing' && (
        <div className="space-y-6" id="client-dashboard-billing">
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            
            {/* Paid statistics */}
            <div className="bg-white p-5 rounded-2xl border border-rose-100 space-y-2 shadow-sm">
              <span className="text-xs font-sans text-slate-500 font-bold uppercase tracking-wider block">Total Settled Invoices</span>
              <p className="font-sans text-xl font-bold text-emerald-500">
                ₹{payments.filter(p => p.status === 'Paid').reduce((sum, p) => sum + p.amount, 0).toLocaleString('en-IN')}
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-rose-100 space-y-2 shadow-sm">
              <span className="text-xs font-sans text-slate-500 font-bold uppercase tracking-wider block">Pending Approvals</span>
              <p className="font-sans text-xl font-bold text-amber-500">
                ₹{payments.filter(p => p.status === 'Pending').reduce((sum, p) => sum + p.amount, 0).toLocaleString('en-IN')}
              </p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-rose-100 space-y-2 shadow-sm">
              <span className="text-xs font-sans text-slate-500 font-bold uppercase tracking-wider block">Emergency Buffer</span>
              <p className="font-sans text-xl font-bold text-slate-800">₹50,000</p>
            </div>

          </div>

          {/* Invoices List Table */}
          <div className="bg-white rounded-2xl overflow-hidden overflow-x-auto border border-rose-100 shadow-sm animate-fade-in">
            <table className="w-full text-left text-xs">
              <thead className="bg-rose-50/70 font-sans uppercase tracking-wider text-slate-500 font-bold border-b border-rose-100">
                <tr>
                  <th className="p-4">Invoice No.</th>
                  <th className="p-4">Vendor Partner / Service</th>
                  <th className="p-4">Milestone Scope</th>
                  <th className="p-4">Billing Amount</th>
                  <th className="p-4">Date Due</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rose-100/40">
                {payments.map(invoice => (
                  <tr key={invoice.id} className="hover:bg-rose-50/20 transition-colors">
                    <td className="p-4 font-sans font-bold text-slate-700">
                      {invoice.invoiceNumber}
                    </td>
                    <td className="p-4">
                      <p className="font-bold text-slate-800">{invoice.vendorName}</p>
                      <span className="text-[10px] text-rose-500 font-sans font-bold">{invoice.category}</span>
                    </td>
                    <td className="p-4">
                      <span className="text-slate-600 font-semibold">{invoice.type} Contract Pay</span>
                    </td>
                    <td className="p-4 font-sans font-bold text-slate-800">
                      ₹{invoice.amount.toLocaleString('en-IN')}
                    </td>
                    <td className="p-4 font-sans font-semibold text-slate-500">
                      {invoice.dueDate}
                    </td>
                    <td className="p-4 text-right">
                      {invoice.status === 'Paid' ? (
                        <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-600 border border-emerald-100 px-2.5 py-1 rounded font-sans text-[10px] font-bold">
                          ✓ Settled
                        </span>
                      ) : (
                        <button
                          onClick={() => handlePayInvoice(invoice.id)}
                          className="bg-gradient-to-r from-rose-400 to-amber-400 hover:from-rose-500 hover:to-amber-500 text-white font-display font-bold text-[10px] tracking-wider uppercase px-3.5 py-1.5 rounded cursor-pointer shadow-sm"
                        >
                          Settle Invoice
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      )}

    </div>
  );
};
