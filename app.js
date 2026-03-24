document.addEventListener('DOMContentLoaded', () => {
    const chatForm = document.getElementById('chatForm');
    const userInput = document.getElementById('userInput');
    const chatContainer = document.getElementById('chatContainer');
    const actionBtns = document.querySelectorAll('.action-btn');

    const scrollToBottom = () => {
        chatContainer.scrollTop = chatContainer.scrollHeight;
    };

    const addMessage = (content, isUser = false) => {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${isUser ? 'user' : 'ai'} slide-up`;
        
        msgDiv.innerHTML = `
            <div class="avatar">${isUser ? 'U' : 'AI'}</div>
            <div class="bubble">${content}</div>
        `;
        
        chatContainer.appendChild(msgDiv);
        scrollToBottom();
    };

    const showTypingIndicator = () => {
        const msgDiv = document.createElement('div');
        msgDiv.className = 'message ai slide-up';
        msgDiv.id = 'typingIndicator';
        
        msgDiv.innerHTML = `
            <div class="avatar">AI</div>
            <div class="bubble">
                <div class="typing-indicator">
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                </div>
            </div>
        `;
        
        chatContainer.appendChild(msgDiv);
        scrollToBottom();
    };

    const hideTypingIndicator = () => {
        const indicator = document.getElementById('typingIndicator');
        if (indicator) indicator.remove();
    };

    const RESPONSES = {
        roadmap: `
            <h3>1. OVERVIEW</h3>
            <p>You want to start a food business from scratch in Nigeria. This is entirely achievable with the right sequential framework.</p>
            <h3>2. STEP-BY-STEP PROCESS</h3>
            <p>1. <strong>Business Registration:</strong> Register your business name or company with the Corporate Affairs Commission (CAC).</p>
            <p>2. <strong>Facility Setup:</strong> Secure a clean production space. It must have distinct areas for raw materials, production, and packaging.</p>
            <p>3. <strong>Standard Operating Procedures (SOPs):</strong> Document your recipes, cleaning schedules, and staff hygiene rules.</p>
            <p>4. <strong>NAFDAC Registration:</strong> Submit your product for testing, facility inspection, and formal approval.</p>
            <h3>3. REQUIREMENTS / DOCUMENTS</h3>
            <ul>
                <li>Valid ID and Passport photographs</li>
                <li>CAC Certificate</li>
                <li>Fumigation Certificate (for facility)</li>
                <li>Food Handlers Test Certificates for staff</li>
            </ul>
            <h3>4. COST & TIMELINE</h3>
            <ul>
                <li><strong>CAC:</strong> ₦20,000 - ₦60,000 (1 - 2 weeks)</li>
                <li><strong>NAFDAC (MSME):</strong> ₦35,000 - ₦55,000 (2 - 4 months)</li>
            </ul>
            <h3>5. PRO TIPS</h3>
            <p>Start small using NAFDAC's MSME Micro-scale provisions. You can use a dedicated room in your house or a shared kitchen if it meets basic hygiene standards.</p>
            <h3>6. COMMON MISTAKES TO AVOID</h3>
            <p>Do NOT print your product packaging in bulk until NAFDAC has approved your label design.</p>
            <p>👉 <strong>Next Step: Should we discuss how to register your business with CAC today?</strong></p>
        `,
        nafdac: `
            <h3>1. OVERVIEW</h3>
            <p>You want to register your food product with NAFDAC to legally sell in supermarkets across Nigeria.</p>
            <h3>2. STEP-BY-STEP PROCESS</h3>
            <p>1. <strong>Document Preparation:</strong> Gather all required documents.</p>
            <p>2. <strong>Application:</strong> Submit your application via the NAFDAC NAPIL portal.</p>
            <p>3. <strong>Facility Inspection:</strong> NAFDAC officials will inspect your production site for Good Manufacturing Practices (GMP).</p>
            <p>4. <strong>Laboratory Analysis:</strong> Submit product samples for safety and quality testing.</p>
            <p>5. <strong>Approval & Number Gathering:</strong> Once passed, you receive your NAFDAC certificate and number.</p>
            <h3>3. REQUIREMENTS / DOCUMENTS</h3>
            <ul>
                <li>CAC Registration Certificate</li>
                <li>Comprehensive product recipe & production process</li>
                <li>Facility layout documentation</li>
                <li>Food Handlers Certificate</li>
                <li>Fumigation Certificate</li>
                <li>Trademark approval (optional but recommended)</li>
            </ul>
            <h3>4. COST & TIMELINE</h3>
            <p>Expect ₦35,000 - ₦60,000 for Micro-Scale enterprises. Timeline is typically 60 to 90 working days.</p>
            <h3>5. PRO TIPS</h3>
            <p>Always ensure your production area is well-ventilated, pest-free, and has washable walls/floors before inspection day.</p>
            <h3>6. COMMON MISTAKES TO AVOID</h3>
            <p>Failing to separate the toilet facilities from the production area is an automatic failure during inspection.</p>
            <p>👉 <strong>Next Step: Do you need a checklist of what NAFDAC inspectors look for during a facility check?</strong></p>
        `,
        cac: `
            <h3>1. OVERVIEW</h3>
            <p>You need to register your food business with the Corporate Affairs Commission (CAC) to make it a legal entity.</p>
            <h3>2. STEP-BY-STEP PROCESS</h3>
            <p>1. <strong>Name Search:</strong> Search and reserve your proposed business name on the CAC Pre-CAC portal.</p>
            <p>2. <strong>Create Account:</strong> Set up an account on the CAC portal.</p>
            <p>3. <strong>Complete Forms:</strong> Fill out the required business details (address, nature of business, proprietor details).</p>
            <p>4. <strong>Payment:</strong> Pay the statutory fees via Remita.</p>
            <p>5. <strong>Upload Documents:</strong> Upload your ID and signatures.</p>
            <p>6. <strong>Approval & Download:</strong> Wait for approval and download your digital certificate.</p>
            <h3>3. REQUIREMENTS / DOCUMENTS</h3>
            <ul>
                <li>Two proposed business names</li>
                <li>Valid Means of Identification (NIN, Drivers License, etc.)</li>
                <li>Passport Photograph</li>
                <li>Signature on a plain white paper</li>
                <li>Valid email and phone number</li>
            </ul>
            <h3>4. COST & TIMELINE</h3>
            <p>Business Name Registration natively costs about ₦10,000 - ₦15,000 online. Engaging an agent may cost ₦20,000 - ₦30,000. It typically takes 3 to 7 working days.</p>
            <h3>5. PRO TIPS</h3>
            <p>Clearly state "Food Processing and Packaging" as your nature of business, as NAFDAC will check this later.</p>
            <h3>6. COMMON MISTAKES TO AVOID</h3>
            <p>Using a name that is already trademarked by another food company, which can lead to legal issues later.</p>
            <p>👉 <strong>Next Step: Do you have a business name in mind so we can check if it sounds compliant?</strong></p>
        `,
        labeling: `
            <h3>1. OVERVIEW</h3>
            <p>You need to design a compliant food product label meeting Nigerian regulatory standards.</p>
            <h3>2. STEP-BY-STEP PROCESS</h3>
            <p>1. <strong>Draft Content:</strong> Write out all required information (brand, ingredients, etc.).</p>
            <p>2. <strong>Design Draft:</strong> Have a graphic designer create a mock-up incorporating the content.</p>
            <p>3. <strong>Internal Review:</strong> Check the mock-up against NAFDAC requirements.</p>
            <p>4. <strong>Submission:</strong> Submit the draft to NAFDAC during your registration process.</p>
            <h3>3. REQUIREMENTS / MANDATORY LABEL COMPONENTS</h3>
            <ul>
                <li>Brand Name / Product Name</li>
                <li>List of Ingredients (in descending order of weight)</li>
                <li>Net Weight / Volume</li>
                <li>Manufacturer's Full Address (No P.O. Box)</li>
                <li>Batch Number</li>
                <li>Production and Expiry Dates (or Best Before)</li>
                <li>Storage Instructions</li>
                <li>Space for NAFDAC Registration Number</li>
            </ul>
            <h3>4. COST & TIMELINE</h3>
            <p>Design costs vary (₦10,000 - ₦50,000+). No separate NAFDAC fee; it's part of your product registration. NAFDAC reviews it closely.</p>
            <h3>5. PRO TIPS</h3>
            <p>Do NOT make medical claims (e.g., "Cures diabetes") on your food label unless it is registered as a drug or herbal remedy.</p>
            <h3>6. COMMON MISTAKES TO AVOID</h3>
            <p>Providing an incomplete address or failing to leave a visible, blank space for where the NAFDAC number will eventually be printed.</p>
            <p>👉 <strong>Next Step: Would you like me to review the draft text for your label?</strong></p>
        `,
        default: `
            <p>I can certainly assist with that. To give you the best guidance, could you clarify:</p>
            <ul>
                <li>Are you asking about starting a brand new business?</li>
                <li>Do you need help with CAC business registration?</li>
                <li>Are you looking for NAFDAC product registration steps?</li>
                <li>Or do you need help with your product labeling requirements?</li>
            </ul>
            <p>👉 <strong>Reply with one of the above topics, or click a Quick Assist button on the left!</strong></p>
        `
    };

    const processUserMessage = (msg) => {
        const lowerMsg = msg.toLowerCase();
        let responseKey = 'default';

        if (lowerMsg.includes('start') || lowerMsg.includes('business') || lowerMsg.includes('roadmap') || lowerMsg.includes('scratch')) {
            responseKey = 'roadmap';
        } else if (lowerMsg.includes('register') || lowerMsg.includes('nafdac') || lowerMsg.includes('product') || lowerMsg.includes('inspection')) {
            responseKey = 'nafdac';
        } else if (lowerMsg.includes('cac') || lowerMsg.includes('corporate') || lowerMsg.includes('name')) {
            responseKey = 'cac';
        } else if (lowerMsg.includes('label') || lowerMsg.includes('packaging') || lowerMsg.includes('design')) {
            responseKey = 'labeling';
        }

        setTimeout(() => {
            hideTypingIndicator();
            addMessage(RESPONSES[responseKey], false);
        }, 1200 + Math.random() * 800); // Simulate network thinking time
    };

    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const msg = userInput.value.trim();
        if (!msg) return;

        addMessage(`<p>${msg}</p>`, true);
        userInput.value = '';
        
        showTypingIndicator();
        processUserMessage(msg);
    });

    actionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const action = btn.getAttribute('data-action');
            let msgText = '';
            
            if (action === 'start') msgText = 'I want to start a food business from scratch.';
            else if (action === 'cac') msgText = 'What do I need to register my business with CAC?';
            else if (action === 'nafdac') msgText = 'I want to register my product with NAFDAC.';
            else if (action === 'labeling') msgText = 'Can you help me with food labeling requirements?';

            addMessage(`<p>${msgText}</p>`, true);
            showTypingIndicator();
            
            setTimeout(() => {
                hideTypingIndicator();
                addMessage(RESPONSES[action === 'start' ? 'roadmap' : action] || RESPONSES.default, false);
            }, 1200);
        });
    });
});
