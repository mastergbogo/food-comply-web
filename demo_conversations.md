# 5 Sample User Flows

These flows demonstrate how FoodComply AI uses its state schema and rules engine to mimic the behavior of a professional compliance consultant.

### Flow 1: Broad Startup Question
**User:** "I want to start a food business."
**AI (Intent: start_business, Category: unknown):** "I can definitely help you start! What kind of food product are you planning to sell (e.g., snacks, drinks, spices, bakery) before we dive into the requirements?"

### Flow 2: Snacks Startup
**User:** "I want to start making and selling chin-chin from my house."
**AI (Intent: start_business, Category: snacks, Production: home, CAC: unknown):** "Starting a snacks business from home is a great idea. Do you already have a registered business name with CAC?"
**User:** "Yes, I have it registered."
**AI (Intent: start_business, CAC: registered):** *[Generates final 7-step overview for home-based snacks startup, highlighting MSME NAFDAC processes and GMP requirements for a dedicated room.]*

### Flow 3: NAFDAC Registration
**User:** "I need to register my bottled Zobo drink with NAFDAC."
**AI (Intent: nafdac_registration, Category: drinks, CAC: unknown):** "Before registering with NAFDAC, your business must be registered with CAC. Have you completed your CAC registration?"
**User:** "Yes, I have."
**AI (Intent: nafdac_registration, CAC: registered, Production: unknown):** "Got it. For NAFDAC, they need to inspect your facility. Are you producing your Zobo from home, a shared facility, or a dedicated factory?"
**User:** "A factory."
**AI (Intent: nafdac_registration, Production: factory):** *[Generates the final 7-step NAFDAC registration flow for a factory-scale beverage business.]*

### Flow 4: Label Help
**User:** "Can you help me with food labeling requirements?"
**AI (Intent: food_labeling, Product: unknown):** "I can help with label compliance! What specific product are you designing the label for?"
**User:** "Packaged Beans flour."
**AI (Intent: food_labeling, Product: Packaged staples):** *[Generates the 7-step labeling compliance checklist based on Nigerian standards, highlighting ingredient weighting, net volumes, and NAFDAC numeral whitespace.]*

### Flow 5: CAC Registration
**User:** "What do I need to register my business with CAC?"
**AI (Intent: cac_registration, Name: unknown):** "I can walk you through the CAC process. Just to be sure, have you already picked out a proposed business name?"
**User:** "Yes."
**AI (Intent: cac_registration, Name: ready):** *[Generates the 7-step business name registration flow with costs, reminding them to use 'Food Processing' as their nature of business to avoid NAFDAC issues later.]*
