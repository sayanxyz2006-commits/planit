/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { VendorProfile, Guest, PaymentRecord, EventPlan } from './types';

export const INITIAL_VENDORS: VendorProfile[] = [
  {
    id: 'v-caterer-1',
    businessName: 'Royal Saffron Banquet & Catering',
    ownerName: 'Chef Ranveer Oberoi',
    email: 'ranveer@royalsaffron.com',
    phone: '+91 98300 12345',
    category: 'Caterers',
    location: 'Kolkata',
    experience: 15,
    pricing: 1800, // Per plate
    portfolio: ['Fine Dining Plating', 'Sufi Live Kitchen Counter', 'Mughlai Fusion Spread'],
    gallery: [
      'https://images.unsplash.com/photo-1555244162-803834f70033?w=600&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&auto=format&fit=crop&q=60'
    ],
    availabilityCalendar: ['2026-11-14', '2026-12-25'],
    description: 'We serve royal Awadhi, Mughlai, and traditional Bengali heritage food with modern fine-dining presentation. Operating across premium locations for over 15 years.',
    verificationStatus: 'Approved',
    verificationDocuments: ['FSSAI_License.pdf', 'GST_Certificate.pdf'],
    socialLinks: {
      website: 'https://royalsaffron.com',
      instagram: 'https://instagram.com/royalsaffron'
    },
    reviews: [
      {
        id: 'r-1',
        authorName: 'Aishwarya Sen',
        rating: 5,
        comment: 'Absolutely spectacular food! Guests are still talking about the live gold-leaf sandesh station and the Sufi galouti kebabs. AI matching was spot on!',
        date: '2026-05-10',
        aiSummary: {
          strengths: ['Exquisite dessert craftsmanship', 'Impeccable premium service', 'Traditional live counter setup'],
          improvements: ['Response time during high-peak winter wedding season can be slightly improved']
        }
      },
      {
        id: 'r-2',
        authorName: 'Vikram Aditya',
        rating: 4.8,
        comment: 'Amazing culinary execution. The presentation was like a five-star hotel. Extremely professional staff.',
        date: '2026-06-18',
        aiSummary: {
          strengths: ['Creative presentation', 'Highly professional service staff'],
          improvements: ['Slightly premium pricing, but worth every rupee']
        }
      }
    ],
    aiPricingSuggestion: 'Current demand for catering is up 18% in November. Optimize per-plate pricing to ₹1,950 for weekend bookings to boost profit margins by 7%.',
    aiDemandForecast: 'High booking density predicted for upcoming winter wedding season. Expect 120% capacity in Dec-Jan.',
    aiMarketingTip: 'Upload high-resolution video of your live molecular dessert station to double your profile conversion score.'
  },
  {
    id: 'v-decor-1',
    businessName: 'Vanguard Floral & Concept Designs',
    ownerName: 'Meera Krishnan',
    email: 'meera@vanguardconcepts.com',
    phone: '+91 98450 67890',
    category: 'Decorators',
    location: 'Mumbai',
    experience: 9,
    pricing: 150000, // Fixed
    portfolio: ['Enchanted Glass Greenhouse Theme', 'Royalty Marigold Drapes', 'Minimalist Geometric Pastel Canopy'],
    gallery: [
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=600&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=600&auto=format&fit=crop&q=60'
    ],
    availabilityCalendar: ['2026-10-31'],
    description: 'Specialists in immersive floral art installations and high-contrast scenic styling. We create worlds, not just stages.',
    verificationStatus: 'Approved',
    verificationDocuments: ['Company_PAN.pdf'],
    socialLinks: {
      website: 'https://vanguardconcepts.com',
      instagram: 'https://instagram.com/vanguardconcepts'
    },
    reviews: [
      {
        id: 'r-3',
        authorName: 'Rajesh Nair',
        rating: 4.9,
        comment: 'Transformational. The glasshouse theme felt completely surreal. Elegant lighting and crystal work.',
        date: '2026-06-01',
        aiSummary: {
          strengths: ['Breathtaking floral architecture', 'Excellent space utilization', 'Timely setup completions'],
          improvements: ['Needs faster teardown logistics coordination']
        }
      }
    ]
  },
  {
    id: 'v-photo-1',
    businessName: 'Stellar Frame Cine & Photo',
    ownerName: 'Anirudh Das',
    email: 'anirudh@stellarframes.com',
    phone: '+91 98311 22334',
    category: 'Photographers',
    location: 'Kolkata',
    experience: 7,
    pricing: 80000,
    portfolio: ['Candid Cinema Highlights', 'Vintage Monochrome Album', 'Aerial Landscape Pre-Weddings'],
    gallery: [
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&auto=format&fit=crop&q=60',
      'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=600&auto=format&fit=crop&q=60'
    ],
    availabilityCalendar: [],
    description: 'Award-winning photojournalists capturing raw, unscripted emotions. Equipped with full 4K cinematic systems and dynamic aerial drones.',
    verificationStatus: 'Approved',
    verificationDocuments: ['Anirudh_ID.pdf'],
    socialLinks: {
      instagram: 'https://instagram.com/stellarframes'
    },
    reviews: [
      {
        id: 'r-4',
        authorName: 'Pritha Sen',
        rating: 5,
        comment: 'They do not make you do cheesy poses. Every photo felt like a classic movie scene. Incredible candid style!',
        date: '2026-04-20',
        aiSummary: {
          strengths: ['Flawless candid timing', 'Warm cinematic color grading', 'Quick 14-day digital album hand-off'],
          improvements: ['None! They were extremely cordial and perfect']
        }
      }
    ]
  }
];

export const INITIAL_GUESTS: Guest[] = [
  { id: 'g-1', name: 'Dr. Sourav Ganguly', email: 'sourav@cricketbengal.org', phone: '+91 98300 99999', rsvp: 'Attending', tableNumber: 'Table 1', seatingPlan: 'VIP Ring', qrPassCode: 'AURA-G-0921', sentInvitation: true },
  { id: 'g-2', name: 'Rohan Sen & Family', email: 'rohan.sen@techleads.com', phone: '+91 98322 45454', rsvp: 'Attending', tableNumber: 'Table 2', seatingPlan: 'Main Banquet Left', qrPassCode: 'AURA-G-8219', sentInvitation: true },
  { id: 'g-3', name: 'Arpita Roy', email: 'arpita.roy@bengalart.in', phone: '+91 98344 12121', rsvp: 'Pending', qrPassCode: 'AURA-G-1102', sentInvitation: true },
  { id: 'g-4', name: 'Neil Mukherjee', email: 'neil.m@financecorp.co.in', phone: '+91 98311 88776', rsvp: 'Declined', qrPassCode: 'AURA-G-7112', sentInvitation: true },
  { id: 'g-5', name: 'Sanjana Chanda', email: 'sanjana@chandafabrics.com', phone: '+91 98399 23232', rsvp: 'Pending', qrPassCode: 'AURA-G-5541', sentInvitation: false }
];

export const INITIAL_PAYMENTS: PaymentRecord[] = [
  { id: 'p-1', eventId: 'mock-1', vendorName: 'Royal Saffron Banquet & Catering', category: 'Catering', amount: 45000, dueDate: '2026-08-01', paidDate: '2026-07-10', status: 'Paid', type: 'Advance', invoiceNumber: 'INV-2026-001' },
  { id: 'p-2', eventId: 'mock-1', vendorName: 'Vanguard Floral & Concept Designs', category: 'Decoration', amount: 50000, dueDate: '2026-09-01', status: 'Pending', type: 'Installment', invoiceNumber: 'INV-2026-012' },
  { id: 'p-3', eventId: 'mock-1', vendorName: 'Stellar Frame Cine & Photo', category: 'Photography', amount: 80000, dueDate: '2026-10-15', status: 'Pending', type: 'Full', invoiceNumber: 'INV-2026-044' }
];

export const SAMPLE_SAVED_EVENT: EventPlan = {
  id: 'saved-wedding',
  name: 'Ritwik & Soumili\'s Heritage Bengali Wedding',
  status: 'Planning',
  details: {
    eventType: 'Wedding',
    eventDate: '2026-12-18',
    eventTime: '18:30',
    city: 'Kolkata',
    venue: 'Taj Bengal Pavilions',
    isOutdoor: false,
    guestsCount: 150,
    budget: 800000,
    themePreference: 'Zardozi Gold & Crimson Marigold Heritage',
    foodPreference: 'Gourmet Bengali Grand Banquet',
    specialRequirements: 'Live Shehnai player at welcome entrance, live sandesh vapor station.'
  },
  estimatedTotalBudget: 800000,
  suggestedTeamSize: 6,
  backupPlans: 'In case of utility outages, automated diesel generator sets with 10-second automatic line transfer triggers are fully wired. Rain contingency covered inside the enclosed Taj banquet ballroom.',
  weatherRecommendations: 'Mid-December in Kolkata features exceptionally pleasant cool evenings. Keep the banquet hall thermostatic climate controllers fixed at 22°C to match heavy traditional attire comforts.',
  estimatedCompletionTimeline: '16-week meticulous pre-wedding build schedule.',
  suggestedMenu: ['Luchi & Cholar Dal with gold-leaf saffron', 'Crispy Golden Bhetki Gondhoraj Cutlets', 'Heritage Mutton Kosha in copper vessels', 'Traditional Basanti Saffron Pulao', 'Live Molecular Sandesh & Baked Rosogolla stations'],
  decorationIdeas: ['Hand-strung orange and yellow marigold curtains', 'Intricately stitched Crimson Velvet backdrops with zardozi borders', 'Polished brass hanging lamps and fresh lotus bud centerpieces'],
  lightingIdeas: ['Warm low-intensity tungsten fill wash', 'Strategic focus pinspots illuminating table flower arrangements', 'Traditional brass lamp arrays for ceremonial lighting highlights'],
  entertainmentSuggestions: ['Traditional live instrumental Shehnai welcome players', 'Heritage Sufi-Baul fusion acoustic set during appetizers', 'Post-ceremony family video montage projection'],
  photographySuggestions: ['Candid photojournalism focused on capture of raw emotional tears during bidai', 'Classic formal staging with families using high-definition drone lighting setups'],
  seatingArrangementIdeas: ['Symmetrical circular group tables seating 8 guests', 'Traditional elevated wooden Pidi stage centering traditional floral arches'],
  riskAnalysis: [
    'Traditional Muhurat delays: Countered by extending catering buffet closing hours to 1:00 AM.',
    'VIP transport gridlock: Addressed by arranging private luxury shuttles via Taj hotel lanes.'
  ],
  budgetBreakdown: [
    { name: 'Venue & Staging', allocated: 280000, spent: 0, status: 'On Track' },
    { name: 'Catering & Beverages', allocated: 220000, spent: 45000, status: 'On Track' },
    { name: 'Decor & Theme Staging', allocated: 120000, spent: 0, status: 'On Track' },
    { name: 'Photography & Media', allocated: 80000, spent: 0, status: 'On Track' },
    { name: 'Lighting & Sound', allocated: 50000, spent: 0, status: 'On Track' },
    { name: 'Emergency Reserve', allocated: 50000, spent: 0, status: 'On Track' }
  ],
  recommendedVendors: [
    {
      id: 'v-caterer-1',
      name: 'Royal Saffron Banquet & Catering',
      category: 'Caterers',
      price: 1800,
      rating: 4.9,
      experience: 15,
      matchScore: 98,
      aiReason: 'Chef Ranveer specializes in high-concept heritage Bengali food. Perfectly fits Taj setup constraints and guest expectations.',
      portfolio: ['Fine Dining Plating', 'Sufi Live Kitchen Counter'],
      availability: 'Available',
      location: 'Kolkata',
      contactEmail: 'ranveer@royalsaffron.com'
    },
    {
      id: 'v-decor-1',
      name: 'Vanguard Floral & Concept Designs',
      category: 'Decorators',
      price: 150000,
      rating: 4.9,
      experience: 9,
      matchScore: 95,
      aiReason: 'Meera has curated over 40 high-end wedding staging designs at Taj. Highly certified for complex floral backdrops.',
      portfolio: ['Heritage Canopy Design', 'Entry Marigold Installation'],
      availability: 'Available',
      location: 'Kolkata',
      contactEmail: 'meera@vanguardconcepts.com'
    }
  ],
  timeline: [
    { id: 't1', timeframe: '90 Days Before', title: 'Venue Booking Lock & Base Menu Design', tasks: ['Deposit taj contract confirmation signature', 'Select base menus for modern and traditional courses', 'Design structural layout of elevated ceremonial stage'], completed: true },
    { id: 't2', timeframe: '60 Days Before', title: 'Invitations & Guest RSVP Setup', tasks: ['Generate QR-code invitations in client dashboard', 'Set up automated RSVP system to coordinate seating count', 'Assign preliminary layout styles for dining tables'], completed: true },
    { id: 't3', timeframe: '30 Days Before', title: 'Lighting & Sound Detailing', tasks: ['Confirm brass hanging lamp placement layout', 'Coordinate acoustic Shehnai player timing', 'Agree on wedding video highlight reels duration details'], completed: false },
    { id: 't4', timeframe: '15 Days Before', title: 'Rehearsals & Tastings', tasks: ['Do food tasting trial check at Taj kitchens', 'Finalize stage layout dimensions', 'Issue entry codes to key event coordinators'], completed: false },
    { id: 't5', timeframe: 'Event Day', title: 'Traditional Execution', tasks: ['Groom welcoming Shehnai play sequence start', 'Saat Paak bridal ceremony stool carriage checking', 'Check warm ambient tungsten lighting intensity matches photography specifications'], completed: false }
  ],
  checklist: [
    { id: 'c1', task: 'Review floral and fabric staging proposals from Vanguard', category: 'Decoration', completed: true },
    { id: 'c2', task: 'Book Royal Saffron catering service', category: 'Catering', completed: true },
    { id: 'c3', task: 'Finalize core guest listing spreadsheet and tables', category: 'Guest Management', completed: true },
    { id: 'c4', task: 'Distribute QR entry passes and digital invites', category: 'Invitations', completed: false },
    { id: 'c5', task: 'Confirm professional wedding cinematographers', category: 'Photography', completed: false },
    { id: 'c6', task: 'Arrange Taj valet slots for luxury vehicle entries', category: 'Transportation', completed: false }
  ]
};
