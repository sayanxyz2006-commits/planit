/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { VendorProfile, EventPlan, PaymentRecord } from '../types';
import { 
  Sparkles, Shield, Crown, Users, HeartHandshake, DollarSign, 
  Settings, CheckCircle2, AlertCircle, FileText, ChevronRight, Check, X
} from 'lucide-react';
import { 
  BarChart, Bar, AreaChart, Area, XAxis, YAxis, 
  CartesianGrid, Tooltip, ResponsiveContainer, Legend 
} from 'recharts';

interface AdminDashboardsProps {
  vendors: VendorProfile[];
  onUpdateVendorStatus: (vendorId: string, status: 'Approved' | 'Rejected') => void;
  savedPlans: EventPlan[];
  payments: PaymentRecord[];
  isSuperAdmin: boolean;
}

// Analytics mock data
const BOOKING_TRENDS = [
  { month: 'Jun', Weddings: 12, Corporate: 8, Parties: 22 },
  { month: 'Jul', Weddings: 15, Corporate: 11, Parties: 25 },
  { month: 'Aug', Weddings: 9, Corporate: 14, Parties: 18 },
  { month: 'Sep', Weddings: 18, Corporate: 12, Parties: 30 },
  { month: 'Oct', Weddings: 28, Corporate: 20, Parties: 45 },
  { month: 'Nov', Weddings: 42, Corporate: 25, Parties: 60 },
  { month: 'Dec', Weddings: 65, Corporate: 32, Parties: 85 }
];

const REVENUE_DATA = [
  { month: 'Jun', Revenue: 450000, Target: 400000 },
  { month: 'Jul', Revenue: 620000, Target: 450000 },
  { month: 'Aug', Revenue: 380000, Target: 450000 },
  { month: 'Sep', Revenue: 710000, Target: 500000 },
  { month: 'Oct', Revenue: 1120000, Target: 800000 },
  { month: 'Nov', Revenue: 1850000, Target: 1200000 },
  { month: 'Dec', Revenue: 2900000, Target: 2000000 }
];

export const AdminDashboards: React.FC<AdminDashboardsProps> = ({
  vendors,
  onUpdateVendorStatus,
  savedPlans,
  payments,
  isSuperAdmin
}) => {
  const [adminTab, setAdminTab] = useState<'users' | 'verifications' | 'finance' | 'settings'>('verifications');

  // Table rows mock directories
  const [complaints, setComplaints] = useState([
    { id: 'cp-1', clientName: 'Amit Shah', vendorName: 'Stellar Frame Photo', issue: 'Slightly delayed pre-wedding highlight delivery', status: 'Resolved' },
    { id: 'cp-2', clientName: 'Divya Sen', vendorName: 'Vanguard Concept Designs', issue: 'Requesting substitution floral color layout', status: 'Pending' }
  ]);

  const handleResolveComplaint = (id: string) => {
    setComplaints(complaints.map(c => c.id === id ? { ...c, status: 'Resolved' } : c));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 animate-fade-in" id="admin-dashboard-root">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-rose-50/50 via-rose-100/40 to-amber-100/30 border border-rose-100 rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-sm">
        <div className="absolute top-0 right-0 w-80 h-80 bg-rose-200/10 rounded-full blur-[80px] pointer-events-none" />
        
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <span className="font-sans text-[10px] text-rose-500 font-bold uppercase tracking-widest flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-rose-400" />
              {isSuperAdmin ? 'Super Administrative Suite' : 'General Admin Panel'}
            </span>
            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-slate-800">System Administration Suite</h2>
            <p className="text-xs text-slate-500 font-semibold">Manage user groups, certify vendor licensing documents, and view real-time platform transaction trends.</p>
          </div>
          
          <div className="font-sans text-xs bg-white border border-rose-100 px-3 py-2 rounded-xl text-slate-700 font-bold shadow-sm">
            System Status: <span className="text-emerald-600">Celebration Live</span>
          </div>
        </div>
      </div>

      {/* SUPER ADMIN ANALYTICS GRID (Only visible for Super Admin role) */}
      {isSuperAdmin && (
        <div className="space-y-8" id="super-admin-analytics-blocks">
          <h3 className="font-serif text-lg text-slate-800 flex items-center gap-2 border-b border-rose-100 pb-2">
            <Crown className="w-5 h-5 text-rose-400" />
            AI Operations & Revenue Intelligence
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Booking demand trends chart */}
            <div className="bg-white p-6 rounded-2xl border border-rose-100 space-y-4 shadow-sm">
              <div className="flex justify-between items-center">
                <h4 className="font-display font-bold text-sm text-slate-800">Event Booking Distribution Trends</h4>
                <span className="text-[10px] bg-emerald-50 text-emerald-600 border border-emerald-100 px-2 py-0.5 rounded uppercase font-sans font-bold">AI Forecast Loaded</span>
              </div>
              
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={BOOKING_TRENDS}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="month" stroke="#64748b" fontSize={10} fontWeight="bold" />
                    <YAxis stroke="#64748b" fontSize={10} fontWeight="bold" />
                    <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#ffe4e6', borderRadius: '12px' }} />
                    <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '10px', fontWeight: 'bold' }} />
                    <Bar dataKey="Weddings" fill="#fb7185" radius={[4, 4, 0, 0]} name="Weddings (Rose)" />
                    <Bar dataKey="Corporate" fill="#fb923c" radius={[4, 4, 0, 0]} name="Corporate (Peach)" />
                    <Bar dataKey="Parties" fill="#38bdf8" radius={[4, 4, 0, 0]} name="Parties (Sky)" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Platform Revenue Reports Area Chart */}
            <div className="bg-white p-6 rounded-2xl border border-rose-100 space-y-4 shadow-sm">
              <div className="flex justify-between items-center">
                <h4 className="font-display font-bold text-sm text-slate-800">Gross Platform Transaction Volume (₹)</h4>
                <span className="text-[10px] bg-rose-50 text-rose-500 border border-rose-100 px-2 py-0.5 rounded uppercase font-sans font-bold">Target: +150% Dec Peak</span>
              </div>

              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={REVENUE_DATA}>
                    <defs>
                      <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#fb7185" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#fb7185" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="month" stroke="#64748b" fontSize={10} fontWeight="bold" />
                    <YAxis stroke="#64748b" fontSize={10} fontWeight="bold" />
                    <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#ffe4e6', borderRadius: '12px' }} />
                    <Legend wrapperStyle={{ fontSize: '10px', paddingTop: '10px', fontWeight: 'bold' }} />
                    <Area type="monotone" dataKey="Revenue" stroke="#fb7185" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRev)" name="Actual Revenue" />
                    <Area type="monotone" dataKey="Target" stroke="#fb923c" fill="transparent" strokeDasharray="5 5" name="Platform Goal" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

          </div>

          {/* AI Event Success Conformance Predictions */}
          <div className="bg-white p-6 rounded-2xl border border-rose-100 space-y-4 shadow-sm">
            <h4 className="font-display font-bold text-sm text-slate-800 flex items-center gap-2">
              <Sparkles className="w-4.5 h-4.5 text-rose-400" />
              AI Celebration Success Predictor Log
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
              {savedPlans.map(plan => (
                <div key={plan.id} className="bg-rose-50/20 p-4 rounded-xl border border-rose-100 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-slate-700 truncate">{plan.name}</span>
                    <span className="font-sans text-rose-500 font-bold">98.4%</span>
                  </div>
                  <div className="w-full bg-rose-100/40 h-1.5 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-400 rounded-full" style={{ width: '98%' }} />
                  </div>
                  <p className="text-[10px] text-slate-500 font-semibold">Logistics setup indices are securely validated inside city-level guidelines.</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* ADMIN GENERAL TABS */}
      <div className="space-y-6">
        
        {/* Navigation row */}
        <div className="flex gap-2 border-b border-rose-100 pb-2" id="admin-sub-tabs">
          {[
            { id: 'verifications', label: 'Vendor Certifications' },
            { id: 'users', label: 'Celebration Log' },
            { id: 'settings', label: 'Platform Controls' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setAdminTab(tab.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-display font-bold transition-all cursor-pointer ${
                adminTab === tab.id
                  ? 'bg-gradient-to-r from-rose-400 to-amber-400 text-white shadow-sm'
                  : 'text-slate-500 hover:text-rose-500 hover:bg-rose-50/50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB CONTENT: VENDOR CERTIFICATION */}
        {adminTab === 'verifications' && (
          <div className="space-y-6" id="admin-tab-verifications">
            
            <div className="bg-white rounded-2xl border border-rose-100 overflow-hidden overflow-x-auto shadow-sm">
              <table className="w-full text-left text-xs">
                <thead className="bg-rose-50/70 font-sans uppercase tracking-wider text-slate-500 font-bold border-b border-rose-100">
                  <tr>
                    <th className="p-4">Partner Brand</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">License File Uploaded</th>
                    <th className="p-4">Verification State</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rose-100/40">
                  {vendors.map(vendor => (
                    <tr key={vendor.id} className="hover:bg-rose-50/20 transition-colors">
                      <td className="p-4">
                        <p className="font-bold text-slate-800">{vendor.businessName}</p>
                        <p className="text-[10px] text-slate-500 font-semibold">Owner: {vendor.ownerName}</p>
                      </td>
                      <td className="p-4">
                        <span className="font-sans font-bold bg-rose-50 border border-rose-100 text-rose-500 px-2 py-0.5 rounded">
                          {vendor.category}
                        </span>
                      </td>
                      <td className="p-4 font-sans font-medium text-slate-500">
                        {vendor.verificationDocuments.join(', ')}
                      </td>
                      <td className="p-4">
                        <span className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
                          vendor.verificationStatus === 'Approved'
                            ? 'bg-emerald-50 text-emerald-600 border-emerald-100'
                            : 'bg-amber-50 text-amber-600 border-amber-100'
                        }`}>
                          {vendor.verificationStatus}
                        </span>
                      </td>
                      <td className="p-4 text-right space-x-1.5">
                        {vendor.verificationStatus !== 'Approved' && (
                          <button
                            onClick={() => onUpdateVendorStatus(vendor.id, 'Approved')}
                            className="bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-500 hover:to-teal-500 text-white p-1.5 rounded cursor-pointer transition-colors shadow-sm"
                            title="Approve Credentials"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                        )}
                        {vendor.verificationStatus !== 'Rejected' && (
                          <button
                            onClick={() => onUpdateVendorStatus(vendor.id, 'Rejected')}
                            className="bg-rose-50 hover:bg-rose-100 text-rose-400 p-1.5 rounded cursor-pointer border border-rose-100 transition-colors shadow-sm font-bold"
                            title="Reject / Flag Credentials"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>            {/* Complaints resolution board */}
            <div className="bg-white p-6 rounded-2xl border border-rose-100 space-y-4 shadow-sm">
              <h3 className="font-display font-bold text-base text-slate-800">Logistics Complaints Escalation Board</h3>
              
              <div className="space-y-3">
                {complaints.map(comp => (
                  <div key={comp.id} className="bg-rose-50/30 p-4 rounded-xl border border-rose-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-semibold">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-700">Client: {comp.clientName}</span>
                        <span className="text-rose-400 font-bold">→</span>
                        <span className="text-amber-600 font-bold">Vendor: {comp.vendorName}</span>
                      </div>
                      <p className="text-slate-500 font-medium font-sans">{comp.issue}</p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className={`font-sans text-[9px] uppercase tracking-wider px-2 py-0.5 rounded font-bold ${
                        comp.status === 'Resolved'
                          ? 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                          : 'bg-rose-50 text-rose-500 border border-rose-100 animate-pulse'
                      }`}>
                        {comp.status}
                      </span>
                      {comp.status === 'Pending' && (
                        <button
                          onClick={() => handleResolveComplaint(comp.id)}
                          className="bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-500 hover:to-teal-500 text-white font-display font-bold text-[10px] tracking-wider uppercase px-3 py-1.5 rounded cursor-pointer shadow-sm"
                        >
                          Resolve Issue
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* TAB CONTENT: USER LOGS */}
        {adminTab === 'users' && (
          <div className="space-y-6" id="admin-tab-users">
            <div className="bg-white p-6 rounded-2xl border border-rose-100 space-y-4 shadow-sm animate-fade-in">
              <h3 className="font-display font-bold text-base text-slate-800">Active Celebration Activities</h3>
              <div className="space-y-2.5 font-sans text-xs text-slate-500 font-semibold">
                <p className="flex justify-between border-b border-rose-50 pb-2">
                  <span className="text-rose-500">✨ saumyajitray2006@gmail.com planned a lovely Wedding Ceremony (Kolkata) - Success</span>
                  <span className="text-slate-400 font-medium">Time: Just now</span>
                </p>
                <p className="flex justify-between border-b border-rose-50 pb-2">
                  <span className="text-slate-700">🌸 Divya Sen contacted Stellar Frame Photo for floral layout updates</span>
                  <span className="text-slate-400 font-medium">Time: 2 mins ago</span>
                </p>
                <p className="flex justify-between border-b border-rose-50 pb-2">
                  <span className="text-emerald-600">🎉 Amit Shah completed the banquet milestone task successfully</span>
                  <span className="text-slate-400 font-medium">Time: 10 mins ago</span>
                </p>
                <p className="flex justify-between border-b border-rose-50 pb-2">
                  <span className="text-amber-600">🎂 Saumyajit Ray updated budget configuration calculations - Success</span>
                  <span className="text-slate-400 font-medium">Time: 1 hour ago</span>
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB CONTENT: PLATFORM SETTINGS */}
        {adminTab === 'settings' && (
          <div className="space-y-6" id="admin-tab-settings">
            <div className="bg-white p-6 rounded-2xl border border-rose-100 space-y-4 shadow-sm animate-fade-in">
              <h3 className="font-display font-bold text-base text-slate-800">Global Control Toggles</h3>
              <div className="space-y-4 text-xs text-slate-600 font-semibold">
                <div className="flex justify-between items-center border-b border-rose-50 pb-3">
                  <div>
                    <p className="font-bold text-slate-700">Autonomous Vendor Commission Rates</p>
                    <p className="text-slate-400 font-medium font-sans">Configure platform cut across credit transactions.</p>
                  </div>
                  <span className="font-sans text-rose-500 font-bold text-sm">12.5%</span>
                </div>
                <div className="flex justify-between items-center border-b border-rose-50 pb-3">
                  <div>
                    <p className="font-bold text-slate-700">AI Response Grounding</p>
                    <p className="text-slate-400 font-medium font-sans">Enables deep real-time celebration rules indices retrieval.</p>
                  </div>
                  <span className="font-sans text-emerald-600 font-bold text-sm">Enabled</span>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

    </div>
  );
};
