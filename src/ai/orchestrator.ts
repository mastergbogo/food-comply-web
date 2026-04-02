import type { SessionState, FoodCategory } from './state';
import { ComplianceRulesEngine } from './rules';
import { MockRetrievalAdapter } from './retrieval';
import { formatResponse } from './formatter';

export class Orchestrator {
  private rulesEngine = new ComplianceRulesEngine();
  private retriever = new MockRetrievalAdapter();

  /**
   * Main entrypoint. Simulates an LLM parsing the user message, updating the state,
   * and then deciding what to say next.
   */
  public async processMessage(
    message: string, 
    currentState: SessionState, 
    updateState: (newState: Partial<SessionState>) => void
  ): Promise<string> {

    // 1. Simulate LLM Intent & Entity Extraction
    this.simulateExtraction(message, currentState, updateState);

    // Wait a brief moment to make state updates "tick" before reading
    await new Promise(r => setTimeout(r, 50)); 
    // In a real React app, state updates are async, but since we are mutating a copy or 
    // relying on the next render cycle, let's just use a local merged state for evaluation
    const mergedState = { ...currentState };
    this.simulateExtraction(message, mergedState, (partial) => Object.assign(mergedState, partial));

    // 2. Check if we need clarifying questions
    const clarifyingQuestion = this.rulesEngine.evaluateState(mergedState);
    if (clarifyingQuestion) {
      return clarifyingQuestion; // Return the question to the user
    }

    // 3. We have enough info. Retrieve knowledge and format final response.
    
    // Prevent looping on the same checklist if the user is just replying to the "Next Step" prompt
    if (mergedState.delivered_intents?.includes(mergedState.intent) && mergedState.intent !== 'unknown') {
      return "Got it! I've already provided the complete guide for this topic just above. What would you like to tackle next? (e.g., NAFDAC processes, Food Labeling Rules, or GMP Setup)";
    }

    const knowledge = this.retriever.getTemplateForIntent(mergedState.intent);
    if (!knowledge) {
      return "I have everything I need, but I couldn't find the specific compliance template for this. Let's try picking one of the quick actions on the left.";
    }

    // Mark this flow as delivered
    const newDelivered = [...(mergedState.delivered_intents || [])];
    if (!newDelivered.includes(mergedState.intent) && mergedState.intent !== 'unknown') {
      newDelivered.push(mergedState.intent);
      // We must await the update back to React or trigger it
      updateState({ delivered_intents: newDelivered });
    }

    const finalResponse = formatResponse(knowledge);
    
    // Add specific personalization based on state
    return finalResponse.replace('OVERVIEW', `OVERVIEW\n\n*Welcome! I see you are working on ${mergedState.food_category !== 'unknown' ? mergedState.food_category : 'your food business'}. Here is your tailored guide:*`);
  }

  /**
   * Very basic keyword-based extraction to proxy LLM structured JSON output.
   */
  private simulateExtraction(message: string, state: SessionState, updateFn: (newState: Partial<SessionState>) => void) {
    const msg = message.toLowerCase();
    const updates: Partial<SessionState> = {};

    // Intent check
    if (msg.includes('start') || msg.includes('scratch') || msg.includes('new business')) {
      updates.intent = 'start_business';
    } else if (msg.includes('nafdac') || msg.includes('register product')) {
      updates.intent = 'nafdac_registration';
    } else if (msg.includes('cac') || msg.includes('corporate affairs')) {
      updates.intent = 'cac_registration';
    } else if (msg.includes('label') || msg.includes('package') || msg.includes('design')) {
      updates.intent = 'food_labeling';
    }

    // If waiting for product type, just capture the whole message as the product type
    if (state.intent === 'food_labeling' && !state.product_type) {
      updates.product_type = message.trim();
    }

    // Food category check
    const categories: FoodCategory[] = ['snacks', 'drinks', 'spices', 'bakery', 'catering', 'restaurant', 'frozen_foods', 'packaged_staples'];
    for (const cat of categories) {
      if (msg.includes(cat.replace('_', ' '))) {
        updates.food_category = cat;
      }
    }

    // specific product match to catch stuff like "I sell chin-chin" or "zobo"
    if (msg.includes('chin-chin') || msg.includes('plantain chips')) {
       updates.food_category = 'snacks';
       updates.product_type = 'snacks';
    }

    // CAC check
    if (
      msg.includes('already registered with cac') || 
      msg.includes('have cac') || 
      msg.includes('yes i have a business name') || 
      ((msg === 'yes' || msg.includes('yes')) && (state.intent === 'nafdac_registration' || state.intent === 'start_business') && state.cac_status === 'unknown')
    ) {
      updates.cac_status = 'registered';
    } else if (
      msg.includes('no cac') || 
      msg.includes('not registered') || 
      msg.includes("don't have cac") ||
      ((msg === 'no' || msg.includes('no')) && (state.intent === 'nafdac_registration' || state.intent === 'start_business') && state.cac_status === 'unknown')
    ) {
      updates.cac_status = 'not_registered';
    }

    // Production check
    if (msg.includes('home') || msg.includes('house')) {
      updates.production_model = 'home';
    } else if (msg.includes('factory') || msg.includes('facility')) {
      updates.production_model = 'factory';
    }

    // Name check
    if (msg.includes('picked out a name') || msg.includes('yes i have a name')) {
      updates.business_stage = 'idea'; // Has a name ready
    } else if (state.intent === 'cac_registration' && state.business_stage === 'unknown') {
      if (msg === 'yes' || msg.includes('yes')) {
        updates.business_stage = 'idea';
      } else if (msg === 'no' || msg.includes('no')) {
        updates.business_stage = 'idea'; // Moves forward even if they say no
      }
    }

    // Apply updates
    if (Object.keys(updates).length > 0) {
      updateFn(updates);
    }
  }
}
