import { useState, useRef } from 'react';
import { Sidebar } from './components/Sidebar';
import { ChatInterface } from './components/ChatInterface';
import type { ChatMessage } from './components/ChatInterface';
import { StateInspector } from './components/StateInspector';
import { INITIAL_STATE } from './ai/state';
import type { SessionState, Intent } from './ai/state';
import { Orchestrator } from './ai/orchestrator';

function App() {
  const [sessionState, setSessionState] = useState<SessionState>(INITIAL_STATE);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome_1',
      isUser: false,
      content: `Welcome! I am **FoodComply AI**, your Nigerian Food Business Compliance Expert and Consultant. My goal is to help you legally start, structure, and scale your food business with full regulatory compliance in Nigeria.

What are you currently working on?
* Starting a new food business from scratch?
* Registering an existing food product with NAFDAC?
* Setting up your CAC business registration?
* Designing compliant food labels?

👉 **Reply with what you need help with right now, or use the quick assist options on the left!**`
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  
  // Use a ref for the orchestrator to keep its internal state intact if it had any,
  // though it's mostly stateless in this mock besides providing methods.
  const orchestratorRef = useRef(new Orchestrator());

  const handleSendMessage = async (msgContent: string) => {
    // Add user message
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      isUser: true,
      content: msgContent
    };
    
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    try {
      // Simulate network delay
      await new Promise(r => setTimeout(r, 800 + Math.random() * 600));

      const aiResponse = await orchestratorRef.current.processMessage(
        msgContent,
        sessionState,
        (newState) => {
          setSessionState(prev => ({ ...prev, ...newState }));
        }
      );

      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        isUser: false,
        content: aiResponse
      };

      setMessages(prev => [...prev, aiMsg]);

    } catch (e) {
      console.error(e);
    } finally {
      setIsTyping(false);
    }
  };

  const handleQuickAction = (actionText: string, intent: Intent) => {
    // Preset the intent before sending the message to jumpstart the orchestrator
    setSessionState(prev => ({ ...prev, intent }));
    handleSendMessage(actionText);
  };

  return (
    <div className="app-container">
      <Sidebar onQuickAction={handleQuickAction} />
      <ChatInterface 
        messages={messages} 
        isTyping={isTyping} 
        onSendMessage={handleSendMessage} 
      />
      <StateInspector state={sessionState} />
    </div>
  );
}

export default App;
