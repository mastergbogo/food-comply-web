import React from 'react';
import { Rocket, Building2, CheckCircle, Tag } from 'lucide-react';
import type { Intent } from '../ai/state';

interface SidebarProps {
  onQuickAction: (actionText: string, intent: Intent) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onQuickAction }) => {
  return (
    <aside className="sidebar glass-panel">
      <div className="brand">
        <div className="logo">FC</div>
        <h2>FoodComply <span>AI</span></h2>
      </div>

      <div className="quick-actions">
        <h3>Quick Assist</h3>
        <button 
          className="action-btn" 
          onClick={() => onQuickAction("I want to start a food business", 'start_business')}
        >
          <Rocket size={18} /> Start Food Business
        </button>
        <button 
          className="action-btn" 
          onClick={() => onQuickAction("What do I need to register my business with CAC?", 'cac_registration')}
        >
          <Building2 size={18} /> CAC Registration
        </button>
        <button 
          className="action-btn" 
          onClick={() => onQuickAction("I want to register my product with NAFDAC.", 'nafdac_registration')}
        >
          <CheckCircle size={18} /> NAFDAC Process
        </button>
        <button 
          className="action-btn" 
          onClick={() => onQuickAction("Can you help me with food labeling requirements?", 'food_labeling')}
        >
          <Tag size={18} /> Labeling Rules
        </button>
      </div>

      <div className="sidebar-footer">
        <p>Expert Nigerian Compliance Consultant</p>
      </div>
    </aside>
  );
};
