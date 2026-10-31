import React, { useState } from 'react';
import { PROCESS_STAGES } from '../data/processData';
import { ChevronRight, Thermometer, CheckCircle2, ShieldCheck, Cpu } from 'lucide-react';

export default function ProcessFlow() {
  const [activeStep, setActiveStep] = useState(0);
  const current = PROCESS_STAGES[activeStep];

  return (
    <div>
      
      {/* Stage Step Navigator Strip */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${PROCESS_STAGES.length}, 1fr)`,
        gap: '1px',
        background: 'var(--corp-border)',
        border: '1px solid var(--corp-border)',
        borderRadius: '6px',
        overflow: 'hidden',
        marginBottom: '1.5rem'
      }}>
        {PROCESS_STAGES.map((st, idx) => {
          const isSelected = activeStep === idx;
          return (
            <button
              key={st.step}
              onClick={() => setActiveStep(idx)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                padding: '0.85rem 1rem',
                background: isSelected ? '#1E293B' : '#0B1120',
                borderLeft: isSelected ? '3px solid #2563EB' : '3px solid transparent',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'background 0.2s ease'
              }}
            >
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                fontWeight: 700,
                color: isSelected ? '#60A5FA' : '#64748B',
                marginBottom: '2px'
              }}>
                STAGE {st.step}
              </span>
              <span style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.78rem',
                fontWeight: 600,
                color: isSelected ? '#F8FAFC' : '#94A3B8',
                lineHeight: 1.2
              }}>
                {st.subtitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Stage Engineering Dossier */}
      <div className="card" style={{
        background: '#0B1120',
        border: '1px solid var(--corp-border)',
        borderRadius: '8px',
        padding: '2.2rem'
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2.5rem', alignItems: 'center' }}>
          
          {/* Left Column: Process Description */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.8rem' }}>
              <span className="badge badge-blue">
                {current.tag}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#94A3B8' }}>
                <Thermometer size={13} style={{ color: '#2563EB' }} />
                OPERATING TEMP: {current.temperature}
              </span>
            </div>

            <h3 style={{ fontSize: '1.8rem', color: '#F8FAFC', lineHeight: 1.2, marginBottom: '0.6rem' }}>
              {current.title}
            </h3>

            <p style={{ fontSize: '0.9rem', color: '#CBD5E1', lineHeight: 1.65, marginBottom: '1.2rem' }}>
              {current.desc}
            </p>

            <div style={{
              background: '#070B14',
              border: '1px solid #1E293B',
              borderRadius: '4px',
              padding: '0.9rem 1.1rem',
              marginBottom: '1.4rem',
              fontSize: '0.8rem',
              color: '#94A3B8'
            }}>
              <strong style={{ color: '#60A5FA', fontFamily: 'var(--font-mono)' }}>METALLURGICAL STANDARD: </strong>
              {current.technicalDetail}
            </div>

            <div style={{ display: 'flex', gap: '0.6rem' }}>
              <button
                disabled={activeStep === 0}
                onClick={() => setActiveStep(s => s - 1)}
                className="btn btn-secondary btn-sm"
                style={{ opacity: activeStep === 0 ? 0.4 : 1, cursor: activeStep === 0 ? 'not-allowed' : 'pointer' }}
              >
                Previous Stage
              </button>
              <button
                disabled={activeStep === PROCESS_STAGES.length - 1}
                onClick={() => setActiveStep(s => s + 1)}
                className="btn btn-primary btn-sm"
                style={{ opacity: activeStep === PROCESS_STAGES.length - 1 ? 0.4 : 1, cursor: activeStep === PROCESS_STAGES.length - 1 ? 'not-allowed' : 'pointer' }}
              >
                <span>Next Stage</span>
                <ChevronRight size={13} />
              </button>
            </div>
          </div>

          {/* Right Column: Engineering Parameters Grid */}
          <div style={{
            background: '#070B14',
            border: '1px solid #1E293B',
            borderRadius: '6px',
            padding: '1.8rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.2rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #1E293B', paddingBottom: '0.6rem' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#94A3B8', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                TECHNICAL TOLERANCES & KPIS
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: '#059669' }}>
                AUDITED RESPONSIBLE SOURCING
              </span>
            </div>

            {current.keyStats.map((stat, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: i < current.keyStats.length - 1 ? '1px solid rgba(51,65,85,0.3)' : 'none', paddingBottom: '0.6rem' }}>
                <span style={{ fontSize: '0.82rem', color: '#94A3B8' }}>{stat.label}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', fontWeight: 700, color: '#F8FAFC' }}>
                  {stat.value}
                </span>
              </div>
            ))}

            <div style={{
              padding: '0.75rem',
              borderRadius: '4px',
              background: 'rgba(5, 150, 105, 0.08)',
              border: '1px solid rgba(5, 150, 105, 0.25)',
              fontSize: '0.72rem',
              color: '#34D399',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              <CheckCircle2 size={14} style={{ flexShrink: 0 }} />
              <span>Full CCTV chain of custody with continuous video archive per UAE refinery security directives.</span>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
