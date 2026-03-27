# FoodComply AI - MVP

An intelligent, state-aware Nigerian food business compliance assistant built with React and Vite.

## Architecture

This project strictly separates the UI from the AI business logic:
- \`src/components/\`: React UI logic (Sidebar, Chat, State Inspector).
- \`src/ai/\`: Core AI logic.
  - \`state.ts\`: Defines the SessionState to track user intent and profile.
  - \`prompts.ts\`: Where the main \`SYSTEM_PROMPT\` instructions live.
  - \`rules.ts\`: The logical constraints mapping intents to requested information (e.g., CAC status must be verified before NAFDAC).
  - \`orchestrator.ts\`: Acts as a mock LLM routing messages and structuring responses.
  - \`formatter.ts\`: Enforces the 7-step mandatory markdown structure.

## Setup Instructions

1. Ensure you have Node.js installed.
2. In the project directory, run:
   \`\`\`bash
   npm install
   \`\`\`
3. Run the development server:
   \`\`\`bash
   npm run dev
   \`\`\`
   
## Plugging in a Real Action-Oriented LLM (Future Scope)

To move past the currently mocked NLP extraction layer inside \`orchestrator.ts\`:
1. Remove or adapt the \`simulateExtraction\` keyword engine.
2. Pass the \`SYSTEM_PROMPT\` (from \`prompts.ts\`) as the system instruction to an LLM like Gemini Pro.
3. Pass the \`SessionState\` definition as an output JSON-schema or Function Call schema.
4. Let the LLM naturally parse user intent into the State and decide whether to call a clarifying question or the final \`formatResponse\` knowledge function.
