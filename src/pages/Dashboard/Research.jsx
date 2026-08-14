import React from 'react';
import EmptyState from '../../components/Dashboard/EmptyState';

export default function Research() {
  return (
    <div className="dashboard-subpage">
      <div className="subpage-header">
        <h2 className="subpage-title">Research Intelligence</h2>
        <p className="subpage-desc">
          Explore anonymized patterns and relationships across study populations.
        </p>
      </div>

      <div className="subpage-content">
        <EmptyState 
          title="Research mode inactive" 
          desc="Access to aggregated, anonymized population health metrics and correlation plots requires research authorization." 
          iconType="research"
        />
      </div>
    </div>
  );
}
