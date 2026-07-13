/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import { 
  calculateSmartBudget, 
  getBudgetBreakdown, 
  PERCENTAGE_DISTRIBUTION, 
  getCityMultiplier,
  getSeasonMultiplier,
  calculateSmartBudgetEngine
} from './src/budgetEngine.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini API
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
  try {
    ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("Gemini Client initialized successfully with API Key.");
  } catch (err) {
    console.error("Failed to initialize Gemini Client:", err);
  }
} else {
  console.warn("GEMINI_API_KEY is not defined or is placeholder. Falling back to dynamic mock generation.");
}

// Helper to generate mock backup plan when AI is not configured
function getMockEventPlan(reqBody: any) {
  const { eventType, budget, guestsCount, city } = reqBody;
  const numBudget = Number(budget) || 100000;
  const guests = Number(guestsCount) || 100;
  
  // Use exact percentages to allocate budgets
  const foodAndCateringAlloc = Math.round(numBudget * 0.38);
  const venueAlloc = Math.round(numBudget * 0.18);
  const decorAlloc = Math.round(numBudget * 0.15);
  const lightingSoundAlloc = Math.round(numBudget * 0.08);
  const photographyAlloc = Math.round(numBudget * 0.06);
  const entertainmentAlloc = Math.round(numBudget * 0.06);
  const managementAlloc = Math.round(numBudget * 0.05);
  const miscAlloc = Math.round(numBudget * 0.04);

  return {
    id: 'mock-' + Date.now(),
    details: reqBody,
    name: `Premium AI-Optimized ${eventType} in ${city || 'Kolkata'}`,
    status: 'Planning',
    estimatedTotalBudget: numBudget,
    budgetBreakdown: [
      { name: 'Food & Catering', allocated: foodAndCateringAlloc, spent: 0, status: 'On Track' },
      { name: 'Venue', allocated: venueAlloc, spent: 0, status: 'On Track' },
      { name: 'Decoration', allocated: decorAlloc, spent: 0, status: 'On Track' },
      { name: 'Lighting & Sound', allocated: lightingSoundAlloc, spent: 0, status: 'On Track' },
      { name: 'Photography/Videography', allocated: photographyAlloc, spent: 0, status: 'On Track' },
      { name: 'Entertainment', allocated: entertainmentAlloc, spent: 0, status: 'On Track' },
      { name: 'Event Management', allocated: managementAlloc, spent: 0, status: 'On Track' },
      { name: 'Miscellaneous & Permissions', allocated: miscAlloc, spent: 0, status: 'On Track' },
    ],
    recommendedVendors: [
      {
        id: 'v1',
        name: `${city || 'Grand'} Royal Caterers`,
        category: 'Caterers',
        price: Math.max(150, Math.round(foodAndCateringAlloc / guests)), // Per-plate rate fitting budget
        rating: 4.9,
        experience: 12,
        matchScore: 98,
        aiReason: `Excellent custom reviews for traditional menu, perfectly fitting your plate count of ${guests} guests within the allocated ₹${foodAndCateringAlloc.toLocaleString('en-IN')} catering budget.`,
        portfolio: ['gourmet_cuisine', 'buffet_spread'],
        availability: 'Available on requested date',
        location: city || 'Kolkata',
        contactEmail: 'contact@royal-catering.com'
      },
      {
        id: 'v2',
        name: `${city || 'Aetheria'} Theme Decorators`,
        category: 'Decorators',
        price: decorAlloc, // Matches Decoration budget
        rating: 4.8,
        experience: 8,
        matchScore: 95,
        aiReason: `Specializes in custom-themed staging and floral installations that perfectly fit your decoration budget of ₹${decorAlloc.toLocaleString('en-IN')}.`,
        portfolio: ['stage_setup', 'entrance_floral'],
        availability: 'Available on requested date',
        location: city || 'Kolkata',
        contactEmail: 'design@aetheria.com'
      },
      {
        id: 'v3',
        name: `${city || 'Lumina'} Sound & Light Solutions`,
        category: 'Lighting Services',
        price: lightingSoundAlloc, // Matches Lighting & Sound budget
        rating: 4.7,
        experience: 5,
        matchScore: 92,
        aiReason: `Provides state-of-the-art warm illumination and audio rigs conforming exactly to your sound/lighting budget of ₹${lightingSoundAlloc.toLocaleString('en-IN')}.`,
        portfolio: ['concert_trussing', 'warm_ambient_lighting'],
        availability: 'Available on requested date',
        location: city || 'Kolkata',
        contactEmail: 'lumina@gmail.com'
      },
      {
        id: 'v4',
        name: `${city || 'Focus'} Cinematic Frames`,
        category: 'Photographers',
        price: photographyAlloc, // Matches Photography budget
        rating: 4.9,
        experience: 9,
        matchScore: 96,
        aiReason: `Highly vetted candid specialists to document your celebrations perfectly within your ₹${photographyAlloc.toLocaleString('en-IN')} photo allocation.`,
        portfolio: ['candid_cinematography', 'couple_shoot'],
        availability: 'Available on requested date',
        location: city || 'Kolkata',
        contactEmail: 'contact@focusframes.com'
      }
    ],
    timeline: [
      { id: 't1', timeframe: '90 Days Before', title: 'Conceptualization & Venue Booking', tasks: ['Finalize the event theme options', 'Secure the physical venue contract', 'Draft preliminary guest count'], completed: true },
      { id: 't2', timeframe: '60 Days Before', title: 'Vendor Contracts & Invitations', tasks: ['Book caterer and decorator', 'Finalize stage and seating layouts', 'Design custom QR-code invitation passes'], completed: false },
      { id: 't3', timeframe: '30 Days Before', title: 'Media & Sound Confirmation', tasks: ['Appoint photographer and high-res videographer', 'Define musical playlist and DJ sets', 'Send digital invitation RSVP tracking requests'], completed: false },
      { id: 't4', timeframe: '15 Days Before', title: 'Fittings & Menu Tasting', tasks: ['Run menu tasting checks with caterer', 'Do walkthrough rehearsal at the venue', 'Assign preliminary guest table layouts'], completed: false },
      { id: 't5', timeframe: 'Event Day', title: 'Execution & Coordination', tasks: ['Morning crew briefing and venue layout hand-off', 'Setup lighting, sound, and decorator alignment', 'Receive guests via real-time QR-code validation check'], completed: false }
    ],
    checklist: [
      { id: 'c1', task: 'Approve final venue booking and deposit payment', category: 'Venue', completed: true },
      { id: 'c2', task: 'Book Caterer and lock menu details', category: 'Catering', completed: false },
      { id: 'c3', task: 'Review floral and fabric staging proposals from Decorator', category: 'Decoration', completed: false },
      { id: 'c4', task: 'Confirm professional photographer contract details', category: 'Photography', completed: false },
      { id: 'c5', task: 'Finalize core guest listing spreadsheet', category: 'Guest Management', completed: false },
      { id: 'c6', task: 'Publish digital invitations and set up automated RSVPs', category: 'Invitations', completed: false },
      { id: 'c7', task: 'Setup the safety team and check emergency exits', category: 'Security', completed: false }
    ],
    suggestedTeamSize: Math.max(3, Math.round(guests / 30)),
    suggestedMenu: ['Gourmet Hors d\'oeuvres', 'Signature Welcome Elixirs', 'Artisanal Charcuterie Stalls', 'Traditional Live Kitchen Entrées', 'Warm Soufflés & Gold-Leaf Dessert Assortment'],
    decorationIdeas: ['Golden fairy-light curtain drapings', 'Emerald green velvet linen overlays', 'Minimalist glass card holders', 'Scented wax candles in gold geometric cases'],
    lightingIdeas: ['Warm tungsten ambient wash', 'Strategic pinspot lighting on dining tables', 'Intelligent automated moving head beams'],
    entertainmentSuggestions: ['Live unplugged acoustic duo', 'Interactive custom trivia session', 'Visual photo booth with custom filter frames'],
    photographySuggestions: ['Candid photojournalism style capturing genuine emotion', 'Traditional family framing and high-resolution drone wide shots'],
    seatingArrangementIdeas: ['Lounge seating format in key social corners', 'Symmetrical round dining tables of 8 for premium flow'],
    backupPlans: 'In case of inclement weather, staging can easily transition to our partner indoor banquet space. Maintain standard power backup with 125KVA silent generators on site.',
    weatherRecommendations: 'As this is planned as an indoor event, weather will not significantly impact logistics, but keep the air conditioning level set at an optimized 21°C for guest comfort.',
    riskAnalysis: [
      'High-attendance overflow: Addressed by maintaining 10% safety margin in buffer catering plates.',
      'Power interruptions: Mitigated by standard automated generator backup options.',
      'Logistics delay: Caterers and decorators briefed to set up 4 hours prior to guests entrance.'
    ],
    estimatedCompletionTimeline: 'Total 12 weeks of structured preparation.'
  };
}

// API: EventAI Backend Calculation Engine
const handleCalculation = (req: express.Request, res: express.Response) => {
  try {
    const input = {
      eventType: req.body.eventType || req.query.eventType,
      guestCount: Number(req.body.guestCount || req.body.guestsCount || req.query.guestCount || req.query.guestsCount || 100),
      city: req.body.city || req.query.city,
      tier: req.body.tier || req.body.pricingTier || req.query.tier || req.query.pricingTier,
      season: req.body.season || req.query.season,
      budgetCategory: req.body.budgetCategory || req.query.budgetCategory,
      venueType: req.body.venueType || req.query.venueType,
      foodPreference: req.body.foodPreference || req.query.foodPreference,
      transportation: req.body.transportation !== undefined ? req.body.transportation : (req.query.transportation === 'true'),
      accommodation: req.body.accommodation !== undefined ? req.body.accommodation : (req.query.accommodation === 'true'),
      photography: req.body.photography !== undefined ? req.body.photography : (req.query.photography !== 'false'),
      videography: req.body.videography !== undefined ? req.body.videography : (req.query.videography !== 'false'),
      entertainment: req.body.entertainment !== undefined ? req.body.entertainment : (req.query.entertainment !== 'false')
    };

    const output = calculateSmartBudgetEngine(input);
    return res.json(output);
  } catch (error: any) {
    console.error("Calculation failed", error);
    return res.status(500).json({ error: "Calculation failed", details: error.message });
  }
};

app.post('/api/calculate', handleCalculation);
app.get('/api/calculate', handleCalculation);
app.post('/api/calculate-budget', handleCalculation);
app.get('/api/calculate-budget', handleCalculation);

// 1. API: Plan Generation
app.post('/api/ai/plan', async (req, res) => {
  const eventDetails = req.body;
  if (!eventDetails.eventType) {
    return res.status(400).json({ error: 'eventType is required' });
  }

  // Fallback if Gemini client is not initialized
  if (!ai) {
    console.log("Using Mock Event Plan (AI not configured/available)");
    return res.json(getMockEventPlan(eventDetails));
  }

  try {
    console.log(`Generating AI Event Plan for a ${eventDetails.eventType} in ${eventDetails.city}`);
    
    const prompt = `You are an elite, luxurious, and highly meticulous AI Event Planner. 
    Analyze the following event parameters and generate a premium, fully customized, high-fidelity event plan:
    
    Event Parameters:
    - Event Type: ${eventDetails.eventType}
    - Date: ${eventDetails.eventDate}
    - Time: ${eventDetails.eventTime}
    - City/Location: ${eventDetails.city}
    - Venue (if specified): ${eventDetails.venue || 'To be determined'}
    - Setting: ${eventDetails.isOutdoor ? 'Outdoor' : 'Indoor'}
    - Guests Count: ${eventDetails.guestsCount}
    - Budget: ₹${eventDetails.budget}
    - Theme Preference: ${eventDetails.themePreference || 'Classic Premium Elegance'}
    - Food Preference: ${eventDetails.foodPreference || 'Any fine-dining'}
    - Special Requirements: ${eventDetails.specialRequirements || 'None'}

    CRITICAL INSTRUCTION ON BUDGET ALLOCATION:
    You MUST split the total budget of ₹${eventDetails.budget} using these exact percentage distribution rules:
    - Food & Catering: 38% (Amount: ₹${Math.round(eventDetails.budget * 0.38)})
    - Venue: 18% (Amount: ₹${Math.round(eventDetails.budget * 0.18)})
    - Decoration: 15% (Amount: ₹${Math.round(eventDetails.budget * 0.15)})
    - Lighting & Sound: 8% (Amount: ₹${Math.round(eventDetails.budget * 0.08)})
    - Photography/Videography: 6% (Amount: ₹${Math.round(eventDetails.budget * 0.06)})
    - Entertainment: 6% (Amount: ₹${Math.round(eventDetails.budget * 0.06)})
    - Event Management: 5% (Amount: ₹${Math.round(eventDetails.budget * 0.05)})
    - Miscellaneous & Permissions: 4% (Amount: ₹${Math.round(eventDetails.budget * 0.04)})

    Ensure that the 'budgetBreakdown' array in your JSON output uses these exact names and allocations.
    For recommended vendors in 'recommendedVendors', make sure their price quotes strictly align with these categories:
    - Caterers category price: approx. ₹${Math.round(eventDetails.budget * 0.38 / eventDetails.guestsCount)} per plate
    - Decorators category price: approx. ₹${Math.round(eventDetails.budget * 0.15)}
    - Lighting Services category price: approx. ₹${Math.round(eventDetails.budget * 0.08)}
    - Photographers category price: approx. ₹${Math.round(eventDetails.budget * 0.06)}

    Your plan must be luxurious, professional, and contain ultra-realistic recommendations tailored specifically to this budget, location, and guest scale. Return the response in a complete and valid JSON format conforming exactly to the schema requested. All price figures should be in Rupees (₹).`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING, description: "A elegant, luxury-sounding name for this event plan." },
            estimatedTotalBudget: { type: Type.INTEGER, description: "Total estimated budget in Rupees." },
            suggestedTeamSize: { type: Type.INTEGER, description: "Recommended number of on-site event staff needed." },
            backupPlans: { type: Type.STRING, description: "A realistic, detailed contingency backup plan." },
            weatherRecommendations: { type: Type.STRING, description: "Detailed advice based on setting, season, and indoor/outdoor choice." },
            estimatedCompletionTimeline: { type: Type.STRING, description: "E.g., '12-week structured schedule'" },
            budgetBreakdown: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING, description: "Category name e.g., Catering, Decor, Venue, Lighting, Security" },
                  allocated: { type: Type.INTEGER, description: "Amount allocated in Rupees" }
                },
                required: ["name", "allocated"]
              }
            },
            recommendedVendors: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  category: { type: Type.STRING, description: "Caterers, Decorators, Photographers, DJs, Florists, Transport" },
                  price: { type: Type.INTEGER, description: "Realistic cost estimate in Rupees" },
                  rating: { type: Type.NUMBER },
                  experience: { type: Type.INTEGER, description: "Years of experience" },
                  matchScore: { type: Type.INTEGER, description: "AI match score percentage (1-100)" },
                  aiReason: { type: Type.STRING, description: "A professional 2-sentence explanation of why they are a perfect match." },
                  portfolio: { type: Type.ARRAY, items: { type: Type.STRING } },
                  availability: { type: Type.STRING },
                  location: { type: Type.STRING },
                  contactEmail: { type: Type.STRING }
                },
                required: ["name", "category", "price", "rating", "experience", "matchScore", "aiReason"]
              }
            },
            timeline: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  timeframe: { type: Type.STRING, description: "E.g. '90 Days Before', 'Event Day'" },
                  title: { type: Type.STRING, description: "Milestone name" },
                  tasks: { type: Type.ARRAY, items: { type: Type.STRING } }
                },
                required: ["timeframe", "title", "tasks"]
              }
            },
            checklist: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  task: { type: Type.STRING },
                  category: { type: Type.STRING }
                },
                required: ["task", "category"]
              }
            },
            suggestedMenu: { type: Type.ARRAY, items: { type: Type.STRING } },
            decorationIdeas: { type: Type.ARRAY, items: { type: Type.STRING } },
            lightingIdeas: { type: Type.ARRAY, items: { type: Type.STRING } },
            entertainmentSuggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
            photographySuggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
            seatingArrangementIdeas: { type: Type.ARRAY, items: { type: Type.STRING } },
            riskAnalysis: { type: Type.ARRAY, items: { type: Type.STRING }, description: "List of key logistical risks and their pre-designed remedies." }
          },
          required: [
            "name", "estimatedTotalBudget", "suggestedTeamSize", "backupPlans", 
            "budgetBreakdown", "recommendedVendors", "timeline", "checklist", 
            "suggestedMenu", "decorationIdeas", "lightingIdeas", "riskAnalysis"
          ]
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No text response received from Gemini.");
    }

    const parsedPlan = JSON.parse(text);
    
    // Add additional fields that UI needs but aren't strictly generated
    const completePlan = {
      id: 'plan-' + Date.now(),
      details: eventDetails,
      status: 'Planning',
      ...parsedPlan,
      // Map budgetBreakdown to include spent & status
      budgetBreakdown: parsedPlan.budgetBreakdown.map((item: any) => ({
        ...item,
        spent: 0,
        status: 'On Track'
      })),
      // Ensure checklist has ids & completed flag
      checklist: parsedPlan.checklist.map((item: any, idx: number) => ({
        id: `c-${idx}`,
        ...item,
        completed: false
      })),
      // Ensure timeline has ids & completed flag
      timeline: parsedPlan.timeline.map((item: any, idx: number) => ({
        id: `t-${idx}`,
        ...item,
        completed: idx === 0 // Mark first milestone completed as default
      })),
      // Ensure recommended vendors have standard portfolios & emails if not generated
      recommendedVendors: parsedPlan.recommendedVendors.map((vendor: any, idx: number) => ({
        id: `v-${idx}`,
        portfolio: vendor.portfolio || ['portfolio_stage', 'portfolio_candid'],
        availability: vendor.availability || 'Available on requested date',
        location: vendor.location || eventDetails.city,
        contactEmail: vendor.contactEmail || `services@${vendor.name.toLowerCase().replace(/[^a-z0-9]/g, '')}.com`,
        ...vendor
      }))
    };

    return res.json(completePlan);

  } catch (err) {
    console.error("Gemini AI plan generation failed. Returning mock plan.", err);
    return res.json(getMockEventPlan(eventDetails));
  }
});

// 2. API: Assistant Chatbot
app.post('/api/ai/chat', async (req, res) => {
  const { messages, currentPlan } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'messages array is required' });
  }

  const userMessage = messages[messages.length - 1]?.text || '';

  // Fallback if Gemini client is not initialized
  if (!ai) {
    console.log("Using Mock AI Assistant Response (AI not configured)");
    let reply = "Hello! I am your AI Event Planning Assistant. Since the main Gemini API is offline, I am running in local-assist mode. Let me help you! \n\n" +
      "• If you have a budget of ₹5,00,000 for a wedding: I recommend allocating 35% (₹1,75,000) for the venue/catering and 15% (₹75,000) for decor. You should opt for a high-quality local banquet with a beautiful gold theme and live music.\n" +
      "• To reduce cost: Focus on reducing the guest list size, choosing in-season local flowers instead of imported ones, and booking a composite Decorator + Lighting vendor to get bundle discount offers.\n\n" +
      "How else can I help you customize your event milestones today?";
    
    if (userMessage.toLowerCase().includes('bengali') || userMessage.toLowerCase().includes('wedding schedule')) {
      reply = "A traditional Bengali Wedding schedule typically unfolds as follows:\n\n" +
        "1. **Pre-wedding (1-2 Days Prior):** *Aashirvad* (blessings), *Gaye Holud* (turmeric ceremony with custom hand-ground pastes), and *Dodhi Mongol* (morning meal).\n" +
        "2. **Wedding Day Evening:**\n" +
        "   - **7:00 PM:** *Bor Boron* (welcoming the groom with holy water and lamps).\n" +
        "   - **8:00 PM:** *Saat Paak* (bride is carried on a *Pidi* wooden stool seven times around the groom) and *Subho Drishti* (first gaze exchange).\n" +
        "   - **9:00 PM:** *Mala Bodol* (exchange of flower garlands) and *Sampradan* (giving away the bride).\n" +
        "   - **10:00 PM:** *Yagna* (sacred fire rituals) and *Saptapadi* (seven steps around the fire).\n" +
        "   - **11:00 PM:** *Sindoor Daan* (groom applies vermilion).\n\n" +
        "Would you like me to budget-optimize this custom timeline for your specific guest count?";
    }
    
    return res.json({ text: reply });
  }

  try {
    const chatHistory = messages.slice(0, -1).map((msg: any) => ({
      role: msg.sender === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    }));

    // Inject system context & current plan context
    const systemInstruction = `You are "AuraPlan AI", a luxurious, elite, and ultra-creative Event Planner and Concierge Assistant.
    Your tone is elegant, helpful, professional, and sophisticated.
    You assist clients with planning their events, optimizing budgets, recommending local Indian/international vendor options, designing luxury schedules, and troubleshooting logistical risks.
    
    Current Event Plan Context (if available):
    ${currentPlan ? JSON.stringify(currentPlan) : 'No active plan loaded yet.'}
    
    Always address the user's specific questions regarding event management, checklists, vendors, seating arrangements, budgets, etc., with high precision and localized context (e.g., recommend appropriate styles for city-specific events, traditional schedules like Bengali, Punjabi, corporate events, or elegant birthdays). Suggest realistic figures, and provide structured, readable formatting with lists and bullet points.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: [
        ...chatHistory,
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    return res.json({ text: response.text });

  } catch (err) {
    console.error("Gemini AI chatbot failed:", err);
    return res.status(500).json({ error: "AI Assistant error, please try again." });
  }
});

// 3. API: Budget Optimization Suggestion
app.post('/api/ai/budget-optimize', async (req, res) => {
  const { budget, categories, eventType } = req.body;
  if (!budget) {
    return res.status(400).json({ error: 'budget is required' });
  }

  if (!ai) {
    return res.json({
      suggestion: `For a budget of ₹${budget} for your ${eventType || 'Event'}, we recommend allocating 40% to Catering & Venue, 15% to Decor, 10% to Photography, and keeping a 10% emergency reserve. Try booking a combined DJ & Sound system to shave off 5% from miscellaneous, and choose a weekday or daytime venue slot to secure up to a 20% discount.`
    });
  }

  try {
    const prompt = `Analyze this budget breakdown for a ${eventType || 'Event'}:
    - Total Budget: ₹${budget}
    - Current Categories: ${JSON.stringify(categories)}
    
    Provide a professional, clever, and luxurious set of recommendations to optimize this budget. If the budget is low for this event type, suggest realistic alternatives (such as switching to a cocktail-style menu, reducing non-essential elements like live bands, or opting for a boutique indoor venue). Keep the response elegant, clear, and highly practical.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        temperature: 0.6,
      }
    });

    return res.json({ suggestion: response.text });
  } catch (err) {
    console.error("Gemini AI budget optimization failed:", err);
    return res.json({ suggestion: "Could not retrieve automated recommendations. Try reducing non-essential elements such as full live orchestras, customized heavy staging, or imported flower choices." });
  }
});

// Vite server setup or static serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Configuring development server with Vite middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving production build from dist...");
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
