import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FileText, 
  Watch, 
  HeartPulse, 
  Sparkles, 
  ArrowDown, 
  ShieldCheck, 
  Lock, 
  Check 
} from 'lucide-react';
import './AuthLayout.css';

export default function AuthLayout() {
  const convergenceNodes = [
    { title: "Lab Reports", desc: "Diagnostic biochemistry & metabolic panels", icon: FileText },
    { title: "Wearables", desc: "Continuous heart rate, sleep & recovery feeds", icon: Watch },
    { title: "Lifestyle", desc: "Daily hydration, activity pacing & circadian habits", icon: HeartPulse },
    { title: "Digital Health Twin", desc: "Your unified, evolving biological model", icon: Sparkles },
    { title: "Better Decisions", desc: "Explainable insights & doctor visit preparation", icon: Check }
  ];

  return (
    <div className="auth-split-viewport">
      
      {/* ──────────────── LEFT PANEL (65% on Desktop) ──────────────── */}
      <aside className="auth-left-brand-panel">
        
        {/* Top Logo */}
        <div className="left-brand-top">
          <Link to="/" className="split-brand-logo">
            N<span className="split-brand-red">O</span>VA
          </Link>
          <span className="split-brand-tag">AI Healthcare Intelligence</span>
        </div>

        {/* Center Vision Statement & Vertical Flow */}
        <div className="left-brand-body">
          <h1 className="split-hero-headline">
            Healthcare shouldn't begin when you're sick.<br />
            <span>It should begin every single day.</span>
          </h1>

          <div className="vertical-convergence-stream">
            {convergenceNodes.map((node, idx) => {
              const Icon = node.icon;
              const isTwin = node.title === "Digital Health Twin";
              return (
                <React.Fragment key={idx}>
                  <motion.div 
                    className={`stream-node-box ${isTwin ? 'node-twin-highlight' : ''}`}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.08, duration: 0.3 }}
                  >
                    <div className="stream-node-icon">
                      <Icon size={17} />
                    </div>
                    <div className="stream-node-text">
                      <span className="stream-node-title">{node.title}</span>
                      <span className="stream-node-desc">{node.desc}</span>
                    </div>
                  </motion.div>

                  {idx < convergenceNodes.length - 1 && (
                    <div className="stream-down-arrow">
                      <ArrowDown size={14} />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Bottom Trust Pillars */}
        <div className="left-brand-footer">
          <span className="trust-pill-item"><Check size={14} /> Private</span>
          <span className="trust-pill-item"><Check size={14} /> Secure</span>
          <span className="trust-pill-item"><Check size={14} /> Explainable</span>
          <span className="trust-pill-item"><Check size={14} /> Human First</span>
        </div>

      </aside>

      {/* ──────────────── RIGHT PANEL (35% on Desktop) ──────────────── */}
      <main className="auth-right-form-panel">
        <div className="form-panel-inner">
          <Outlet />
        </div>
      </main>

    </div>
  );
}
