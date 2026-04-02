import knowledgeData from '../data/knowledge_seed.json';
import type { FormattedOutput } from './formatter';
import type { Intent } from './state';

export interface IRetrievalAdapter {
  getTemplateForIntent(intent: Intent): FormattedOutput | null;
}

export class MockRetrievalAdapter implements IRetrievalAdapter {
  getTemplateForIntent(intent: Intent): FormattedOutput | null {
    const data = knowledgeData as Record<string, FormattedOutput>;
    
    // Map intents to json keys
    let key = '';
    if (intent === 'start_business') key = 'general_start';
    if (intent === 'nafdac_registration') key = 'nafdac_registration';
    if (intent === 'cac_registration') key = 'cac_registration';
    if (intent === 'food_labeling') key = 'food_labeling';

    return data[key] || null;
  }
}
