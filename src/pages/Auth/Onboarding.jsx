import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  Check, 
  Heart, 
  Moon, 
  Zap, 
  ShieldCheck, 
  Upload, 
  Watch, 
  Bell, 
  Loader2,
  CheckCircle2
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import './Onboarding.css';

export default function Onboarding() {
  const { currentUser, completeOnboarding } = useAuth();
  const navigate = useNavigate();

  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 5;

  // Onboarding Form State
  const [formData, setFormData] = useState({
    age: '',
    gender: 'Prefer not to say',
    height: '',
    weight: '',
    country: 'United States',
    language: 'English (US)',
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC',
    healthGoals: ['Improve Sleep', 'General Wellness'],
    notifications: true,
    privacyConsent: true,
    wearableSync: false
  });

  const [twinProgress, setTwinProgress] = useState(0);
  const [twinCreated, setTwinCreated] = useState(false);
  const [saving, setSaving] = useState(false);

  const goalOptions = [
    { id: 'Improve Sleep', label: 'Improve Sleep & Circadian Rest', icon: Moon },
    { id: 'Heart Health', label: 'Cardiovascular & Resting HR', icon: Heart },
    { id: 'Better Fitness', label: 'Endurance & Active Fitness', icon: Zap },
    { id: 'Lose Weight', label: 'Metabolic Pacing & Weight', icon: Sparkles },
    { id: 'Stress Reduction', label: 'Autonomic Balance & Stress', icon: ShieldCheck },
    { id: 'General Wellness', label: 'Longitudinal Longevity & Prevention', icon: Check }
  ];

  const toggleGoal = (goalId) => {
    setFormData(prev => {
      const exists = prev.healthGoals.includes(goalId);
      if (exists) {
        return { ...prev, healthGoals: prev.healthGoals.filter(g => g !== goalId) };
      } else {
        return { ...prev, healthGoals: [...prev.healthGoals, goalId] };
      }
    });
  };

  const handleNextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(prev => prev + 1);
    } else if (currentStep === 4) {
      // Transition to Step 5 (Building Digital Health Twin Animation)
      setCurrentStep(5);
      startTwinBuildAnimation();
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1 && currentStep < 5) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const startTwinBuildAnimation = async () => {
    setSaving(true);
    // Simulate gradual biological illumination progress
    let p = 0;
    const interval = setInterval(() => {
      p += 15;
      if (p >= 100) {
        p = 100;
        clearInterval(interval);
        setTwinProgress(100);
        setTwinCreated(true);
        // Persist to Firestore
        completeOnboarding(formData).catch(err => console.warn(err));
        setSaving(false);
      } else {
        setTwinProgress(p);
      }
    }, 280);
  };

  const handleFinishToDashboard = () => {
    navigate('/dashboard');
  };

  return (
    <div className="onboarding-viewport-root">
      
      {/* Top Header */}
      <header className="onboarding-top-bar">
        <div className="onboarding-brand">
          N<span className="brand-o-red">O</span>VA
        </div>

        {currentStep < 5 && (
          <div className="onboarding-progress-pill">
            <span>Step {currentStep} of {totalSteps}</span>
            <div className="mini-track">
              <div className="mini-fill" style={{ width: `${(currentStep / totalSteps) * 100}%` }}></div>
            </div>
          </div>
        )}
      </header>

      {/* Main Step Body */}
      <main className="onboarding-main-container">
        <AnimatePresence mode="wait">
          
          {/* STEP 1: WELCOME & VISION */}
          {currentStep === 1 && (
            <motion.div 
              key="step1" 
              className="onboarding-step-card"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
            >
              <div className="step-welcome-badge">
                <Sparkles size={14} />
                <span>WELCOME TO NOVA</span>
              </div>

              <h1 className="step-main-title">
                Your Health Journey<br />Starts Here.
              </h1>

              <p className="step-desc-p">
                NOVA is your personal health intelligence companion. By connecting your laboratory reports, wearable devices, and daily lifestyle routines, we construct your living <strong>Digital Health Twin</strong>.
              </p>

              <div className="welcome-pillars-list">
                <div className="welcome-pillar-row">
                  <div className="wp-dot"></div>
                  <div>
                    <strong>Unifies Fragmented Data</strong>
                    <p>Lab reports, sleep, activity, and symptoms in one longitudinal baseline.</p>
                  </div>
                </div>

                <div className="welcome-pillar-row">
                  <div className="wp-dot"></div>
                  <div>
                    <strong>Zero Fabricated Data</strong>
                    <p>Every insight is derived strictly from your verified physiological records.</p>
                  </div>
                </div>
              </div>

              <button className="btn btn-primary btn-onboard-action" onClick={handleNextStep}>
                <span>Let's Begin</span>
                <ArrowRight size={16} />
              </button>
            </motion.div>
          )}

          {/* STEP 2: BASIC INFORMATION */}
          {currentStep === 2 && (
            <motion.div 
              key="step2" 
              className="onboarding-step-card"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
            >
              <span className="step-micro-tag">PHYSIOLOGICAL BASELINE</span>
              <h2 className="step-main-title">Basic Information</h2>
              <p className="step-desc-p">
                This helps calibrate standardized clinical reference ranges for lab parameters.
              </p>

              <div className="onboard-form-grid">
                <div className="form-group-field">
                  <label>Age</label>
                  <input 
                    type="number" 
                    placeholder="e.g. 32"
                    value={formData.age}
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                  />
                </div>

                <div className="form-group-field">
                  <label>Biological Sex</label>
                  <select 
                    value={formData.gender}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                    <option value="Prefer not to say">Prefer not to say</option>
                  </select>
                </div>

                <div className="form-group-field">
                  <label>Height (cm)</label>
                  <input 
                    type="text" 
                    placeholder="e.g. 178 cm"
                    value={formData.height}
                    onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                  />
                </div>

                <div className="form-group-field">
                  <label>Weight (kg)</label>
                  <input 
                    type="text" 
                    placeholder="e.g. 72 kg"
                    value={formData.weight}
                    onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                  />
                </div>

                <div className="form-group-field full-width">
                  <label>Country / Region</label>
                  <input 
                    type="text" 
                    placeholder="e.g. United States"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  />
                </div>
              </div>

              <div className="onboard-button-row">
                <button className="btn btn-secondary" onClick={handlePrevStep}>
                  <ArrowLeft size={16} />
                  <span>Back</span>
                </button>
                <button className="btn btn-primary" onClick={handleNextStep}>
                  <span>Continue</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 3: HEALTH GOALS */}
          {currentStep === 3 && (
            <motion.div 
              key="step3" 
              className="onboarding-step-card"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
            >
              <span className="step-micro-tag">FOCUS PRIORITIES</span>
              <h2 className="step-main-title">What are your health goals?</h2>
              <p className="step-desc-p">
                Select areas you'd like your Digital Health Twin to monitor closely.
              </p>

              <div className="goals-selector-grid">
                {goalOptions.map((goal) => {
                  const Icon = goal.icon;
                  const selected = formData.healthGoals.includes(goal.id);
                  return (
                    <button 
                      key={goal.id}
                      type="button"
                      className={`goal-chip-item ${selected ? 'selected' : ''}`}
                      onClick={() => toggleGoal(goal.id)}
                    >
                      <div className="goal-icon-box">
                        <Icon size={18} />
                      </div>
                      <span className="goal-label">{goal.label}</span>
                      <div className="goal-check-indicator">
                        {selected && <Check size={14} />}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="onboard-button-row">
                <button className="btn btn-secondary" onClick={handlePrevStep}>
                  <ArrowLeft size={16} />
                  <span>Back</span>
                </button>
                <button className="btn btn-primary" onClick={handleNextStep}>
                  <span>Continue</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 4: PERMISSIONS & INTEGRATIONS (ALL OPTIONAL) */}
          {currentStep === 4 && (
            <motion.div 
              key="step4" 
              className="onboarding-step-card"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.35 }}
            >
              <span className="step-micro-tag">PERMISSIONS & SOURCES</span>
              <h2 className="step-main-title">Connect & Permissions</h2>
              <p className="step-desc-p">
                All integrations are completely optional and encrypted. You can adjust them anytime.
              </p>

              <div className="permissions-toggle-stack">
                
                <div className="permission-item-row">
                  <div className="perm-icon-wrap">
                    <Watch size={20} />
                  </div>
                  <div className="perm-text-meta">
                    <strong>Wearable Sensor Synchronization</strong>
                    <p>Sync Google Health Connect, Apple Health, or Garmin.</p>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={formData.wearableSync}
                    onChange={(e) => setFormData({ ...formData, wearableSync: e.target.checked })}
                  />
                </div>

                <div className="permission-item-row">
                  <div className="perm-icon-wrap">
                    <Bell size={20} />
                  </div>
                  <div className="perm-text-meta">
                    <strong>Proactive Health Signals</strong>
                    <p>Receive notifications when meaningful physiological trends emerge.</p>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={formData.notifications}
                    onChange={(e) => setFormData({ ...formData, notifications: e.target.checked })}
                  />
                </div>

                <div className="permission-item-row">
                  <div className="perm-icon-wrap">
                    <ShieldCheck size={20} />
                  </div>
                  <div className="perm-text-meta">
                    <strong>Zero-Knowledge Research Contribution</strong>
                    <p>Contribute de-identified aggregate trends to public health research.</p>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={formData.privacyConsent}
                    onChange={(e) => setFormData({ ...formData, privacyConsent: e.target.checked })}
                  />
                </div>

              </div>

              <div className="onboard-button-row">
                <button className="btn btn-secondary" onClick={handlePrevStep}>
                  <ArrowLeft size={16} />
                  <span>Back</span>
                </button>
                <button className="btn btn-primary" onClick={handleNextStep}>
                  <span>Create Digital Health Twin</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 5: CREATING DIGITAL HEALTH TWIN ANIMATION */}
          {currentStep === 5 && (
            <motion.div 
              key="step5" 
              className="onboarding-step-card twin-creation-stage"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              {!twinCreated ? (
                <div className="twin-building-flow">
                  
                  {/* Holographic Silhouette Visual */}
                  <div className="twin-hologram-visual">
                    <svg className="twin-svg-anim" viewBox="0 0 160 300" fill="none">
                      <path 
                        d="M 80 20 C 90 20 98 28 98 40 C 98 52 90 60 80 60 C 70 60 62 52 62 40 C 62 28 70 20 80 20 Z
                           M 74 65 L 86 65 L 110 80 L 118 130 L 125 180 L 115 182 L 105 135 L 100 110 L 100 165 L 108 225 L 102 290 L 88 290 L 84 190 L 76 190 L 72 290 L 58 290 L 52 225 L 60 165 L 60 110 L 55 135 L 45 182 L 35 180 L 42 130 L 50 80 Z"
                        stroke="rgba(48, 74, 150, 0.4)" 
                        strokeWidth="1.5" 
                        fill="rgba(48, 74, 150, 0.05)"
                      />
                      {/* Node illuminations */}
                      <circle cx="80" cy="40" r="6" fill="#304A96" opacity={twinProgress > 25 ? 1 : 0.2} />
                      <circle cx="80" cy="98" r="7" fill="#ED1C24" opacity={twinProgress > 50 ? 1 : 0.2} />
                      <circle cx="80" cy="140" r="6" fill="#10b981" opacity={twinProgress > 75 ? 1 : 0.2} />
                    </svg>
                  </div>

                  <h2 className="twin-build-heading">Building Your Digital Health Twin...</h2>
                  <p className="twin-build-sub">Synthesizing baseline parameters and initializing privacy enclaves.</p>

                  <div className="twin-progress-track-outer">
                    <div className="twin-progress-fill-bar" style={{ width: `${twinProgress}%` }}></div>
                  </div>
                  <span className="twin-pct-display">{twinProgress}%</span>

                </div>
              ) : (
                <div className="twin-complete-state">
                  <div className="twin-success-badge">
                    <CheckCircle2 size={44} className="check-success-icon" />
                  </div>

                  <h2 className="twin-success-title">Welcome to NOVA</h2>
                  <p className="twin-success-sub">
                    Your Digital Health Twin baseline has been initialized. You are ready to explore your intelligence center.
                  </p>

                  <button className="btn btn-primary btn-launch-dash" onClick={handleFinishToDashboard}>
                    <span>Launch Mission Control</span>
                    <ArrowRight size={18} />
                  </button>
                </div>
              )}
            </motion.div>
          )}

        </AnimatePresence>
      </main>

    </div>
  );
}
