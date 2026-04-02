import React from 'react';
import type { SessionState } from '../ai/state';
import { Activity } from 'lucide-react';

interface StateInspectorProps {
  state: SessionState;
}

export const StateInspector: React.FC<StateInspectorProps> = ({ state }) => {
  return (
    <aside className="state-panel glass-panel" style={{ backgroundColor: 'var(--panel-bg)'}}>
      <h3><Activity size={20} color="var(--primary-light)" /> Session State</h3>
      
      <div className="state-item">
        <div className="state-label">Location (Country)</div>
        <div className={`state-value ${state.user_country === 'unknown' ? 'unset' : ''}`}>
          {state.user_country || 'Not Set'}
        </div>
      </div>
      
      <div className="state-item">
        <div className="state-label">Current Intent</div>
        <div className={`state-value ${state.intent === 'unknown' ? 'unset' : ''}`}>
          {state.intent?.toUpperCase().replace('_', ' ') ?? 'UNSET'}
        </div>
      </div>

      <div className="state-item">
        <div className="state-label">Food Category</div>
        <div className={`state-value ${state.food_category === 'unknown' ? 'unset' : ''}`}>
          {state.food_category?.toUpperCase().replace('_', ' ') ?? 'UNSET'}
        </div>
      </div>

      <div className="state-item">
        <div className="state-label">CAC Status</div>
        <div className={`state-value ${state.cac_status === 'unknown' ? 'unset' : ''}`}>
          {state.cac_status?.toUpperCase().replace('_', ' ') ?? 'UNSET'}
        </div>
      </div>

      <div className="state-item">
        <div className="state-label">NAFDAC Status</div>
        <div className={`state-value ${state.nafdac_status === 'unknown' ? 'unset' : ''}`}>
          {state.nafdac_status?.toUpperCase().replace('_', ' ') ?? 'UNSET'}
        </div>
      </div>
      
      <div className="state-item">
        <div className="state-label">Production Model</div>
        <div className={`state-value ${state.production_model === 'unknown' ? 'unset' : ''}`}>
          {state.production_model?.toUpperCase().replace('_', ' ') ?? 'UNSET'}
        </div>
      </div>
      
      <div className="state-item" style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--glass-border)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        <p>This panel shows the AI's internal state extraction, avoiding repeated questions.</p>
      </div>
    </aside>
  );
};
