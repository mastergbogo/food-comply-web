export interface FormattedOutput {
  overview: string;
  steps: string[];
  requirements: string[];
  costTimeline: string;
  proTips: string;
  commonMistakes: string;
  nextStep: string;
}

/**
 * Format the retrieved data into the exact 7-step structure markdown response.
 */
export function formatResponse(data: FormattedOutput): string {
  return `
### OVERVIEW
${data.overview}

### STEP-BY-STEP PROCESS
${data.steps.map((step, index) => `${index + 1}. **${step.split(':')[0]}**: ${step.split(':').slice(1).join(':').trim()}`).join('\n')}

### REQUIREMENTS / DOCUMENTS
${data.requirements.map(req => `- ${req}`).join('\n')}

### COST & TIMELINE
${data.costTimeline}

### PRO TIPS
${data.proTips}

### COMMON MISTAKES TO AVOID
${data.commonMistakes}

👉 **Next Step: ${data.nextStep}**
`;
}
