import type { SessionState } from './state';

/**
 * Encapsulates the logic of "Do we have enough information to give a final answer?"
 * and "What compliance paths apply based on the state?"
 */
export class ComplianceRulesEngine {
  
  /**
   * Evaluates the current state and returns a clarifying question if more info is needed.
   * If null is returned, it means we are ready to format a final answer.
   */
  public evaluateState(state: SessionState): string | null {
    if (state.intent === 'unknown') {
      return "I didn't quite catch that. Are you looking to start a new business, register a product with NAFDAC, get CAC setup, or understand labeling rules?";
    }

    if (state.intent === 'start_business') {
      if (state.food_category === 'unknown') {
        return "I can definitely help you start! What kind of food product are you planning to sell (e.g., snacks, drinks, spices, bakery)?";
      }
      if (state.cac_status === 'unknown') {
        return `Starting a ${state.food_category} business is a great idea. Do you already have a registered business name with CAC?`;
      }
      return null; // Ready for final answer
    }

    if (state.intent === 'nafdac_registration') {
      if (state.cac_status !== 'registered') {
        if (state.cac_status === 'unknown') {
          return "Before registering with NAFDAC, your business must be registered with CAC. Have you completed your CAC registration?";
        } else {
          // If not registered, we should redirect intent to CAC first.
          // For now, return a guidance message.
          return "You MUST complete your CAC registration before NAFDAC will accept your application. Do you need help starting the CAC process instead?";
        }
      }
      if (state.production_model === 'unknown') {
        return "Got it. For NAFDAC, they need to inspect your facility. Are you producing from home, a shared facility, or a dedicated factory?";
      }
      return null;
    }

    if (state.intent === 'food_labeling') {
      if (state.product_type === undefined) {
        return "I can help with label compliance. What specific product are you designing the label for?";
      }
      return null;
    }

    if (state.intent === 'cac_registration') {
       if (state.business_stage === 'unknown') {
           return "I can walk you through the CAC process. Just to be sure, have you already picked out a business name?";
       }
       return null;
    }

    return null;
  }
}
