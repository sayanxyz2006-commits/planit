/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { UserRole } from '../types';
import { Sparkles, Shield, User, Crown, KeyRound, Radio } from 'lucide-react';

interface NavbarProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  onNavigate: (section: string) => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRole,
  onRoleChange,
  onNavigate,
  activeSection
}) => {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'planner', label: 'AI Planner' },
    { id: 'dashboard', label: 'My Dashboard' },
    { id: 'vendors', label: 'Vendors' },
    { id: 'pricing', label: 'Pricing' }
  ];

  const getRoleIcon = (role: UserRole) => {
    switch (role) {
      case 'Super Admin':
        return <Crown className="w-4 h-4 text-rose-500" />;
      case 'Admin':
        return <Shield className="w-4 h-4 text-sky-400" />;
      case 'Vendor':
        return <KeyRound className="w-4 h-4 text-amber-500" />;
      default:
        return <User className="w-4 h-4 text-rose-300" />;
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-rose-100 bg-white/75 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Logo and brand name */}
        <div 
          onClick={() => onNavigate('home')} 
          className="flex items-center gap-2.5 cursor-pointer group"
          id="navbar-logo"
        >
          <div className="w-9 h-9 bg-gradient-to-br from-rose-300 via-pink-300 to-amber-200 rounded-full flex items-center justify-center text-white shadow-md shadow-rose-200 group-hover:scale-105 transition-transform">
            <Sparkles className="w-4.5 h-4.5 text-white" />
          </div>
          <div>
            <span className="font-serif text-xl font-bold tracking-tight text-rose-600 group-hover:text-rose-500 transition-colors">
              AURA<span className="text-amber-500">PLAN</span>
            </span>
            <span className="block font-mono text-[8px] text-rose-400 tracking-widest uppercase font-semibold">
              Celebration Magic
            </span>
          </div>
        </div>

        {/* Navigation links */}
        <nav className="hidden md:flex items-center gap-1.5" id="navbar-links">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`px-4 py-2 rounded-full font-display text-sm font-medium transition-all duration-250 ${
                activeSection === item.id
                  ? 'bg-rose-500 text-white shadow-sm'
                  : 'text-slate-600 hover:text-rose-500 hover:bg-rose-50/50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Interactive Demonstration Controls (Role Selection) */}
        <div className="flex items-center gap-3" id="navbar-controls">
          <div className="flex items-center gap-2 bg-white border border-rose-100 px-3 py-1.5 rounded-full shadow-sm">
            <span className="font-mono text-[10px] text-slate-400 tracking-wider uppercase">
              Choose View:
            </span>
            <div className="relative inline-block">
              <select
                value={currentRole}
                onChange={(e) => onRoleChange(e.target.value as UserRole)}
                className="bg-transparent border-none text-xs font-display font-semibold text-rose-500 focus:outline-none focus:ring-0 cursor-pointer pr-1"
                id="role-selector-dropdown"
              >
                <option value="Client" className="bg-white text-slate-700">Client Profile</option>
                <option value="Vendor" className="bg-white text-slate-700">Vendor Center</option>
                <option value="Admin" className="bg-white text-slate-700">Admin Panel</option>
                <option value="Super Admin" className="bg-white text-slate-700">Super Suite</option>
              </select>
            </div>
            <div className="pl-1 border-l border-rose-100 flex items-center justify-center">
              {getRoleIcon(currentRole)}
            </div>
          </div>

          <button 
            onClick={() => onNavigate('planner')}
            className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-rose-400 to-amber-400 hover:from-rose-500 hover:to-amber-500 text-white font-display font-bold text-xs tracking-wider uppercase px-5 py-2.5 rounded-full transition-all shadow-md shadow-rose-200"
            id="navbar-cta-planner"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Plan My Event
          </button>
        </div>

      </div>
    </header>
  );
};
