/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'Client' | 'Vendor' | 'Admin' | 'Super Admin';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  avatar?: string;
}

export interface EventRequest {
  eventType: string;
  eventDate: string;
  eventTime: string;
  city: string;
  venue?: string;
  isOutdoor: boolean;
  guestsCount: number;
  budget: number;
  themePreference?: string;
  foodPreference?: string;
  specialRequirements?: string;
  pricingTier?: 'budget_friendly' | 'decent' | 'luxury';
}

export interface BudgetCategory {
  name: string;
  allocated: number;
  spent: number;
  status: 'Under' | 'On Track' | 'Over';
}

export interface RecommendedVendor {
  id: string;
  name: string;
  category: string;
  price: number;
  rating: number;
  experience: number; // in years
  matchScore: number; // AI match score (1-100)
  aiReason: string;
  portfolio: string[];
  availability: string;
  location: string;
  contactEmail: string;
}

export interface TimelineMilestone {
  id: string;
  timeframe: string; // e.g., "90 Days Before", "Event Day"
  title: string;
  tasks: string[];
  completed: boolean;
}

export interface ChecklistItem {
  id: string;
  task: string;
  category: string;
  completed: boolean;
  dueDate?: string;
}

export interface EventPlan {
  id: string;
  details: EventRequest;
  name: string;
  status: 'Planning' | 'Active' | 'Completed' | 'Cancelled';
  estimatedTotalBudget: number;
  budgetBreakdown: BudgetCategory[];
  recommendedVendors: RecommendedVendor[];
  timeline: TimelineMilestone[];
  checklist: ChecklistItem[];
  suggestedTeamSize: number;
  suggestedMenu: string[];
  decorationIdeas: string[];
  lightingIdeas: string[];
  entertainmentSuggestions: string[];
  photographySuggestions: string[];
  seatingArrangementIdeas: string[];
  backupPlans: string;
  weatherRecommendations?: string;
  riskAnalysis: string[];
  estimatedCompletionTimeline: string;
}

export interface Guest {
  id: string;
  name: string;
  email: string;
  phone: string;
  rsvp: 'Attending' | 'Declined' | 'Pending';
  tableNumber?: string;
  seatingPlan?: string;
  qrPassCode: string;
  sentInvitation: boolean;
}

export interface PaymentRecord {
  id: string;
  eventId: string;
  vendorName: string;
  category: string;
  amount: number;
  dueDate: string;
  paidDate?: string;
  status: 'Paid' | 'Pending' | 'Overdue';
  type: 'Advance' | 'Installment' | 'Final' | 'Full';
  invoiceNumber: string;
}

export interface VendorProfile {
  id: string;
  businessName: string;
  ownerName: string;
  email: string;
  phone: string;
  category: string;
  location: string;
  experience: number;
  pricing: number;
  portfolio: string[];
  gallery: string[];
  availabilityCalendar: string[]; // dates when NOT available
  description: string;
  verificationStatus: 'Pending' | 'Approved' | 'Rejected';
  verificationDocuments: string[]; // mock docs filenames
  socialLinks: {
    website?: string;
    instagram?: string;
    facebook?: string;
  };
  reviews: Review[];
  aiPricingSuggestion?: string;
  aiDemandForecast?: string;
  aiMarketingTip?: string;
}

export interface Review {
  id: string;
  authorName: string;
  rating: number;
  comment: string;
  date: string;
  aiSummary?: {
    strengths: string[];
    improvements: string[];
  };
}

export interface ChatMessage {
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}
