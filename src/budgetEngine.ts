/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface BudgetTierValues {
  budget_friendly: number;
  decent: number;
  luxury: number;
}

export const BASE_BUDGETS: Record<string, BudgetTierValues> = {
  "Traditional Bengali Wedding": { budget_friendly: 1800000, decent: 4000000, luxury: 12000000 },
  "Traditional Hindu Wedding": { budget_friendly: 2000000, decent: 4500000, luxury: 15000000 },
  "South Indian Wedding": { budget_friendly: 1800000, decent: 4000000, luxury: 13000000 },
  "Sikh Wedding": { budget_friendly: 2200000, decent: 5000000, luxury: 18000000 },
  "Muslim Wedding (Nikah + Reception)": { budget_friendly: 2000000, decent: 4500000, luxury: 15000000 },
  "Christian Wedding": { budget_friendly: 1800000, decent: 4000000, luxury: 14000000 },
  "Jain Wedding": { budget_friendly: 1800000, decent: 3800000, luxury: 12000000 },
  "Interfaith Wedding": { budget_friendly: 2200000, decent: 5000000, luxury: 16000000 },
  "Court Marriage + Reception": { budget_friendly: 1200000, decent: 2500000, luxury: 6000000 },
  "Destination Wedding (Goa/Udaipur etc.)": { budget_friendly: 7000000, decent: 20000000, luxury: 80000000 },
  "Beach Wedding": { budget_friendly: 5500000, decent: 15000000, luxury: 60000000 },
  "Garden Wedding": { budget_friendly: 1800000, decent: 4200000, luxury: 13000000 },
  "Palace Wedding": { budget_friendly: 8000000, decent: 25000000, luxury: 100000000 },
  "Engagement Ceremony": { budget_friendly: 1000000, decent: 2000000, luxury: 7000000 },
  "Haldi Ceremony": { budget_friendly: 400000, decent: 1000000, luxury: 3500000 },
  "Mehendi Ceremony": { budget_friendly: 500000, decent: 1200000, luxury: 4000000 },
  "Sangeet Night": { budget_friendly: 800000, decent: 2000000, luxury: 8000000 },
  "Wedding Reception": { budget_friendly: 1800000, decent: 4000000, luxury: 15000000 },
  "Anniversary Celebration": { budget_friendly: 800000, decent: 1800000, luxury: 6000000 },
  "Birthday Party (Adult)": { budget_friendly: 700000, decent: 1800000, luxury: 7000000 },
  "Kids Birthday Party": { budget_friendly: 500000, decent: 1500000, luxury: 5000000 },
  "Baby Shower": { budget_friendly: 500000, decent: 1200000, luxury: 3500000 },
  "Naming Ceremony": { budget_friendly: 500000, decent: 1200000, luxury: 3000000 },
  "Housewarming (Griha Pravesh)": { budget_friendly: 600000, decent: 1500000, luxury: 4000000 },
  "Retirement Party": { budget_friendly: 700000, decent: 1800000, luxury: 6000000 },
  "Family Reunion": { budget_friendly: 800000, decent: 2000000, luxury: 7000000 },
  "Reunion Party (School/College)": { budget_friendly: 1000000, decent: 2500000, luxury: 8000000 },
  "Farewell Party": { budget_friendly: 800000, decent: 1800000, luxury: 6000000 },
  "Freshers Party": { budget_friendly: 800000, decent: 2000000, luxury: 7000000 },
  "College Fest": { budget_friendly: 2000000, decent: 6000000, luxury: 20000000 },
  "School Annual Function": { budget_friendly: 1500000, decent: 4000000, luxury: 12000000 },
  "Cultural Festival": { budget_friendly: 2000000, decent: 7000000, luxury: 30000000 },
  "Music Festival": { budget_friendly: 6000000, decent: 20000000, luxury: 100000000 },
  "EDM Concert": { budget_friendly: 10000000, decent: 40000000, luxury: 200000000 },
  "Live Band Concert": { budget_friendly: 5000000, decent: 15000000, luxury: 60000000 },
  "Stand-up Comedy Show": { budget_friendly: 2000000, decent: 6000000, luxury: 20000000 },
  "Fashion Show": { budget_friendly: 3000000, decent: 10000000, luxury: 50000000 },
  "Award Ceremony": { budget_friendly: 3000000, decent: 9000000, luxury: 40000000 },
  "Corporate Conference": { budget_friendly: 2500000, decent: 8000000, luxury: 30000000 },
  "Product Launch": { budget_friendly: 3500000, decent: 12000000, luxury: 50000000 },
  "Business Expo": { budget_friendly: 6000000, decent: 20000000, luxury: 80000000 },
  "Startup Summit": { budget_friendly: 3000000, decent: 9000000, luxury: 30000000 },
  "Tech Hackathon": { budget_friendly: 2000000, decent: 6000000, luxury: 20000000 },
  "Sports Tournament": { budget_friendly: 3000000, decent: 10000000, luxury: 50000000 },
  "Marathon Event": { budget_friendly: 5000000, decent: 15000000, luxury: 60000000 },
  "Charity Gala": { budget_friendly: 2000000, decent: 8000000, luxury: 40000000 },
  "NGO Fundraiser": { budget_friendly: 1500000, decent: 5000000, luxury: 20000000 },
  "Religious Festival": { budget_friendly: 2500000, decent: 8000000, luxury: 30000000 },
  "Durga Puja (Community)": { budget_friendly: 3500000, decent: 15000000, luxury: 80000000 },
  "Ganesh Chaturthi Celebration": { budget_friendly: 2000000, decent: 7000000, luxury: 30000000 },
  "Eid Celebration": { budget_friendly: 1500000, decent: 4500000, luxury: 20000000 },
  "Christmas Celebration": { budget_friendly: 2000000, decent: 6000000, luxury: 30000000 },
  "New Year Party": { budget_friendly: 3000000, decent: 10000000, luxury: 50000000 },
  "Diwali Celebration": { budget_friendly: 2000000, decent: 8000000, luxury: 40000000 },
  "Holi Festival": { budget_friendly: 2000000, decent: 7000000, luxury: 30000000 },
  "Navratri/Dandiya Night": { budget_friendly: 2500000, decent: 8000000, luxury: 40000000 },
  "Food Festival": { budget_friendly: 5000000, decent: 20000000, luxury: 80000000 },
  "Film Screening/Premiere": { budget_friendly: 2500000, decent: 8000000, luxury: 30000000 },
  "Carnival": { budget_friendly: 6000000, decent: 20000000, luxury: 100000000 },
  "Community Meetup": { budget_friendly: 1000000, decent: 2500000, luxury: 8000000 },
  "Alumni Meet": { budget_friendly: 1500000, decent: 4000000, luxury: 15000000 },
  "Political Rally": { budget_friendly: 6000000, decent: 20000000, luxury: 80000000 }
};

export const PERCENTAGE_DISTRIBUTION = [
  { name: 'Food & Catering', pct: 0.38 },
  { name: 'Venue', pct: 0.18 },
  { name: 'Decoration', pct: 0.15 },
  { name: 'Lighting & Sound', pct: 0.08 },
  { name: 'Photography/Videography', pct: 0.06 },
  { name: 'Entertainment', pct: 0.06 },
  { name: 'Event Management', pct: 0.05 },
  { name: 'Miscellaneous & Permissions', pct: 0.04 }
];

export function getCityMultiplier(city: string): number {
  if (!city) return 0.90; // Default to Tier 2 if not provided
  const norm = city.trim().toLowerCase();

  if (norm.includes('mumbai') || norm === 'bombay') return 1.30;
  if (norm.includes('delhi ncr') || norm.includes('delhi') || norm.includes('ncr') || norm.includes('noida') || norm.includes('gurgaon') || norm.includes('gurugram')) return 1.20;
  if (norm.includes('bengaluru') || norm.includes('bangalore')) return 1.15;
  if (norm.includes('goa')) return 1.25;
  if (norm.includes('udaipur')) return 1.40;
  if (norm === 'tier1' || norm === 'tier 1') return 1.00;
  if (norm === 'tier2' || norm === 'tier 2') return 0.90;
  if (norm === 'tier3' || norm === 'tier 3') return 0.75;

  // Tier 1 Cities
  const tier1 = ['kolkata', 'calcutta', 'chennai', 'madras', 'hyderabad', 'pune', 'ahmedabad', 'surat'];
  if (tier1.some(t => norm.includes(t))) return 1.00;

  // Tier 2 Cities
  const tier2 = [
    'jaipur', 'lucknow', 'patna', 'indore', 'bhopal', 'chandigarh', 'kochi', 'coimbatore',
    'visakhapatnam', 'vizag', 'vadodara', 'baroda', 'nagpur', 'ludhiana', 'agra', 'nashik',
    'meerut', 'rajkot', 'varanasi', 'srinagar', 'aurangabad', 'amritsar', 'allahabad',
    'prayagraj', 'ranchi', 'howrah', 'jabalpur', 'gwalior', 'vijayawada', 'jodhpur',
    'madurai', 'raipur', 'guwahati', 'solapur', 'hubli', 'dharwad'
  ];
  if (tier2.some(t => norm.includes(t))) return 0.90;

  // Default to Tier 3
  return 0.75;
}

export function getSeasonMultiplier(seasonOrDate: string): number {
  if (!seasonOrDate) return 1.00;
  const norm = seasonOrDate.trim().toLowerCase();
  
  if (norm === 'offseason' || norm.includes('off') || norm.includes('monsoon')) return 0.90;
  if (norm === 'weddingseason' || norm.includes('wedding')) return 1.25;
  if (norm === 'festivalseason' || norm.includes('festival')) return 1.35;
  if (norm === 'normal') return 1.00;

  try {
    const date = new Date(seasonOrDate);
    if (!isNaN(date.getTime())) {
      const month = date.getMonth(); // 0-11 (Jan is 0, Dec is 11)
      
      // Peak Wedding/Festive Season in India (Oct, Nov, Dec, Jan, Feb)
      if (month === 9 || month === 10 || month === 11 || month === 0 || month === 1) {
        return 1.25; 
      }
      
      // Monsoon/Off-Season (Jul, Aug, Sep)
      if (month === 6 || month === 7 || month === 8) {
        return 0.90;
      }
    }
  } catch (e) {}
  
  return 1.00;
}

/**
 * AI Budget Scaling Formula:
 * Estimated Budget = Base Budget * (Guests / 1000) ^ 0.9 * City Multiplier * Season Multiplier
 */
export function calculateSmartBudget(
  eventType: string,
  tier: 'budget_friendly' | 'decent' | 'luxury',
  guestsCount: number,
  city: string,
  dateStr: string
): number {
  // Find event type base budgets. Default to standard "Traditional Hindu Wedding" if not found
  const baseObj = BASE_BUDGETS[eventType] || BASE_BUDGETS["Traditional Hindu Wedding"];
  const baseBudget = baseObj ? baseObj[tier] : 2000000; // default decent base of 20L
  
  const guestRatio = guestsCount / 1000;
  const guestScale = Math.pow(guestRatio, 0.9);
  const cityMult = getCityMultiplier(city);
  const seasonMult = getSeasonMultiplier(dateStr);
  
  const estimated = baseBudget * guestScale * cityMult * seasonMult;
  
  // Return rounded to nearest thousand for clean Indian Rupee visual representation
  return Math.round(estimated / 1000) * 1000;
}

export interface CalculationInput {
  eventType: string;
  guestCount: number;
  city: string;
  tier: string;
  season: string;
  budgetCategory?: string;
  venueType?: string;
  foodPreference?: string;
  transportation?: boolean;
  accommodation?: boolean;
  photography?: boolean;
  videography?: boolean;
  entertainment?: boolean;
}

export interface CalculationOutput {
  estimatedBudget: number;
  minimumBudget: number;
  maximumBudget: number;
  budgetBreakdown: {
    food: number;
    venue: number;
    decoration: number;
    lighting: number;
    photographyVideography: number;
    entertainment: number;
    eventManagement: number;
    miscellaneous: number;
  };
  warnings: string[];
  recommendations: string[];
}

export function calculateSmartBudgetEngine(input: CalculationInput): CalculationOutput {
  const eventType = input.eventType || "Traditional Hindu Wedding";
  const guests = Number(input.guestCount) || 100;
  const city = input.city || "Tier2";
  const season = input.season || "Normal";
  
  let mappedTier: 'budget_friendly' | 'decent' | 'luxury' = 'decent';
  const tierLower = (input.tier || '').trim().toLowerCase();
  if (tierLower === 'budget' || tierLower === 'budget_friendly' || tierLower === 'budgetfriendly' || tierLower === 'low') {
    mappedTier = 'budget_friendly';
  } else if (tierLower === 'luxury' || tierLower === 'royal' || tierLower === 'high') {
    mappedTier = 'luxury';
  }

  // Get base budgets for calculation
  const baseObj = BASE_BUDGETS[eventType] || BASE_BUDGETS["Traditional Hindu Wedding"];
  const baseBudgetEstimate = baseObj ? baseObj[mappedTier] : 2000000;
  const baseBudgetMin = baseObj ? baseObj['budget_friendly'] : 1500000;
  const baseBudgetMax = baseObj ? baseObj['luxury'] : 5000000;

  // Multipliers
  const cityMult = getCityMultiplier(city);
  const seasonMult = getSeasonMultiplier(season);
  const guestRatio = guests / 1000;
  const guestScale = Math.pow(guestRatio, 0.9);

  // Estimates
  const estimatedBudget = Math.round((baseBudgetEstimate * guestScale * cityMult * seasonMult) / 1000) * 1000;
  const minimumBudget = Math.round((baseBudgetMin * guestScale * cityMult * seasonMult) / 1000) * 1000;
  const maximumBudget = Math.round((baseBudgetMax * guestScale * cityMult * seasonMult) / 1000) * 1000;

  // Breakdown Allocations (38%, 18%, 15%, 8%, 6%, 6%, 5%, 4%)
  let food = Math.round(estimatedBudget * 0.38);
  let venue = Math.round(estimatedBudget * 0.18);
  let decoration = Math.round(estimatedBudget * 0.15);
  let lighting = Math.round(estimatedBudget * 0.08);
  let photographyVideography = Math.round(estimatedBudget * 0.06);
  let entertainment = Math.round(estimatedBudget * 0.06);
  let eventManagement = Math.round(estimatedBudget * 0.05);
  let miscellaneous = Math.round(estimatedBudget * 0.04);

  // Reconcile rounding to sum up to exactly estimatedBudget
  const sum = food + venue + decoration + lighting + photographyVideography + entertainment + eventManagement + miscellaneous;
  const diff = estimatedBudget - sum;
  food += diff; // adjust catering with minor rounding difference

  // Dynamic Warnings & Recommendations
  const warnings: string[] = [];
  const recommendations: string[] = [];

  const perPlateCost = Math.round(food / guests);
  if (perPlateCost < 180) {
    warnings.push(`Low catering allocation (₹${perPlateCost} per plate) for ${guests} guests. Consider increasing budget or reducing guest count.`);
  }

  if (cityMult >= 1.3) {
    recommendations.push(`Mumbai/Udaipur premium city rates applied. Sourcing vendors locally can save 12% on transportation fees.`);
  }

  if (seasonMult >= 1.25) {
    warnings.push(`Peak wedding/festive season premium multiplier is active. Book venue immediately to lock in rates.`);
  } else if (seasonMult <= 0.90) {
    recommendations.push(`Off-season monsoon pricing applied. Plan for waterproof covered rain backup staging.`);
  }

  if (input.foodPreference) {
    recommendations.push(`Menu customized for ${input.foodPreference} cuisine selection.`);
  }

  if (input.venueType) {
    recommendations.push(`Staging tailored to ${input.venueType} style setup.`);
  }

  return {
    estimatedBudget,
    minimumBudget,
    maximumBudget,
    budgetBreakdown: {
      food,
      venue,
      decoration,
      lighting,
      photographyVideography,
      entertainment,
      eventManagement,
      miscellaneous
    },
    warnings,
    recommendations
  };
}

export function getBudgetBreakdown(totalBudget: number) {
  return PERCENTAGE_DISTRIBUTION.map(item => ({
    name: item.name,
    allocated: Math.round(totalBudget * item.pct),
    spent: 0,
    status: 'On Track' as const
  }));
}
