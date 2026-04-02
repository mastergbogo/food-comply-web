export type Intent = 'start_business' | 'nafdac_registration' | 'cac_registration' | 'food_labeling' | 'gmp_setup' | 'general' | 'unknown';

export type FoodCategory = 'snacks' | 'drinks' | 'spices' | 'bakery' | 'catering' | 'restaurant' | 'frozen_foods' | 'packaged_staples' | 'unknown';

export interface SessionState {
  user_country?: string;
  user_state?: string;
  intent: Intent;
  food_category: FoodCategory;
  product_type?: string;
  sales_mode?: 'online' | 'retail' | 'wholesale' | 'unknown';
  production_model?: 'home' | 'factory' | 'unknown';
  business_stage?: 'idea' | 'registered' | 'operating' | 'unknown';
  cac_status?: 'registered' | 'not_registered' | 'unknown';
  nafdac_status?: 'registered' | 'not_registered' | 'in_progress' | 'unknown';
  label_help_needed?: boolean;
  facility_status?: 'ready' | 'not_ready' | 'shared' | 'unknown';
  delivered_intents?: Intent[];
}

export const INITIAL_STATE: SessionState = {
  user_country: 'Nigeria', // Default to Nigeria
  intent: 'unknown',
  food_category: 'unknown',
  cac_status: 'unknown',
  nafdac_status: 'unknown',
  business_stage: 'unknown',
  production_model: 'unknown',
  delivered_intents: []
};
