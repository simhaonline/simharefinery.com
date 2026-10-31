import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { TEAM_MEMBERS, GOVERNANCE_PILLARS } from '../data/teamData';
import { ArrowRight, CheckCircle2, Mail, Briefcase, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function TeamPage({ onOpenQuote }) {
  const { t, isRTL } = useLanguage();
  const [selectedMember, setSelectedMember] = useState(null);

  return (
    <div>
      {/* Editorial Hero Header */}
      <section className="section-white" style={{ padding: '5.5rem 0 3.5rem', borderBottom: '1px solid var(--corp-border)' }}>
        <div className="container">
          <div style={{ maxWidth: '840px' }}>
            <span className="eyebrow">{t('teamPage.eyebrow', 'Corporate Governance')}</span>
            <h1 style={{ color: 'var(--corp-navy-primary)', marginBottom: '1.25rem', fontSize: 'clamp(2.4rem, 4.5vw, 3.6rem)' }}>
              {t('teamPage.title', 'Board of Directors')}
            </h1>
            <p className="lead" style={{ maxWidth: '760px', marginBottom: '2.5rem' }}>
              {t('teamPage.lead', 'Simha Precious Metals is governed by an executive board combining decades of international bullion trading, sovereign GCC governmental relations, institutional treasury management, and industrial metallurgical engineering in Dubai.')}
            </p>

            {/* Quick Metrics Bar */}
            <div className="team-metrics-bar">
              <div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--corp-navy-primary)', display: 'block' }}>
                  {String(TEAM_MEMBERS.length).padStart(2, '0')}
                </span>
                <span style={{ fontSize: '0.78rem', color: 'var(--corp-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  {t('teamPage.boardDirectors', 'Board Directors')}
                </span>
              </div>
              <div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--corp-navy-primary)', display: 'block' }}>
                  100%
                </span>
                <span style={{ fontSize: '0.78rem', color: 'var(--corp-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  {t('teamPage.dueDiligence', 'OECD Due Diligence')}
                </span>
              </div>
              <div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--corp-navy-primary)', display: 'block' }}>
                  ISO 17025
                </span>
                <span style={{ fontSize: '0.78rem', color: 'var(--corp-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  {t('teamPage.testing', 'Analytical Testing')}
                </span>
              </div>
              <div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--corp-navy-primary)', display: 'block' }}>
                  Dubai, UAE
                </span>
                <span style={{ fontSize: '0.78rem', color: 'var(--corp-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  {t('teamPage.hub', 'Global Bullion Hub')}
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Unified Board of Directors Gallery */}
      <section className="section section-warm">
        <div className="container">
          
          <div style={{ marginBottom: '3rem' }}>
            <span className="eyebrow">{t('teamPage.executiveLeadership', 'Executive Leadership')}</span>
            <h2 style={{ fontSize: '2.2rem', color: 'var(--corp-navy-primary)', margin: '0 0 0.5rem' }}>
              {t('teamPage.roster', 'Leadership Roster')}
            </h2>
            <p style={{ color: 'var(--corp-text-secondary)', fontSize: '0.95rem', margin: 0, maxWidth: '720px' }}>
              {t('teamPage.rosterLead', "Steering Simha's industrial refinery capacity, bilateral sovereign trade corridorés, and institutional bullion clearing with unified corporate governance.")}
            </p>
          </div>

          {/* Grid of All Board Members in Strict Hierarchy */}
          <div className="team-gallery-grid">
            {TEAM_MEMBERS.map((member, index) => (
              <div
                key={member.id}
                className="card"
                onClick={(e) => {
                  if (e.target.closest('a') || e.target.closest('button')) return;
                  setSelectedMember(member);
                }}
                style={{
                  padding: 0,
                  overflow: 'hidden',
                  background: '#FFFFFF',
                  border: '1px solid var(--corp-border)',
                  borderRadius: '6px',
                  display: 'flex',
                  flexDirection: 'column',
                  cursor: 'pointer',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                }}
              >
                {/* Full Uncut Photo with Exact 4:5 Aspect Ratio */}
                <div style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '4 / 5',
                  background: '#0C1E36',
                  overflow: 'hidden'
                }}>
                  <img
                    src={member.image}
                    alt={member.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block'
                    }}
                    loading="eager"
                    decoding="async"
                  />
                  
                  {/* Sequence & Role Badge Overlay */}
                  <div style={{
                    position: 'absolute',
                    top: '1rem',
                    left: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    background: 'rgba(12, 30, 54, 0.85)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    padding: '3px 8px',
                    borderRadius: '3px'
                  }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', fontWeight: 700, color: '#93C5FD' }}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span style={{ width: '1px', height: '10px', background: 'rgba(255,255,255,0.3)' }} />
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', fontWeight: 600, color: '#F8FAFC', letterSpacing: '0.04em' }}>
                      {t(`team.${member.id}.roleLabel`, member.roleLabel).toUpperCase()}
                    </span>
                  </div>
                </div>

                {/* Director Information */}
                <div style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <div style={{ marginBottom: '1rem' }}>
                    <h3 style={{ fontSize: '1.45rem', color: 'var(--corp-navy-primary)', margin: '0 0 0.3rem' }}>
                      {t(`team.${member.id}.name`, member.name)}
                    </h3>
                    <div style={{ fontSize: '0.84rem', color: '#0369A1', fontWeight: 600, marginBottom: '0.6rem' }}>
                      {t(`team.${member.id}.title`, member.title)}
                    </div>
                    <div style={{
                      display: 'inline-block',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      background: 'var(--corp-canvas-warm)',
                      border: '1px solid var(--corp-border)',
                      padding: '3px 8px',
                      borderRadius: '3px',
                      color: 'var(--corp-text-secondary)',
                      lineHeight: 1.4
                    }}>
                      {t(`team.${member.id}.focus`, member.primaryFocus)}
                    </div>
                  </div>

                  <p style={{ fontSize: '0.88rem', color: 'var(--corp-text-secondary)', lineHeight: 1.65, marginBottom: '1.5rem', flex: 1 }}>
                    {t(`team.${member.id}.bio`, member.bio)}
                  </p>

                  {/* Responsibilities bullets */}
                  <div style={{ borderTop: '1px solid var(--corp-border)', paddingTop: '1.1rem', marginBottom: '1.4rem' }}>
                    <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--corp-navy-primary)', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: '0.5rem' }}>
                      Key Mandate:
                    </span>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                      {member.responsibilities.slice(0, 2).map((resp, i) => (
                        <li key={i} style={{ fontSize: '0.8rem', color: 'var(--corp-text-muted)', display: 'flex', alignItems: 'flex-start', gap: '6px', lineHeight: 1.45 }}>
                          <CheckCircle2 size={13} style={{ color: '#059669', flexShrink: 0, marginTop: '2px' }} />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div style={{ display: 'flex', gap: '0.8rem', marginTop: 'auto' }}>
                    <button
                      onClick={() => setSelectedMember(member)}
                      className="btn btn-outline btn-sm"
                      style={{ flex: 1, justifyContent: 'center', fontSize: '0.78rem' }}
                    >
                      <Briefcase size={13} />
                      <span>View Dossier</span>
                    </button>
                    <Link
                      to="/contact"
                      className="btn btn-primary btn-sm"
                      style={{ flex: 1, justifyContent: 'center', fontSize: '0.78rem' }}
                    >
                      <span>Contact Office</span>
                    </Link>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Governance & Fiduciary Pillars */}
      <section className="section section-white">
        <div className="container">
          <div style={{ marginBottom: '3rem', textAlign: 'center', maxWidth: '720px', margin: '0 auto 3rem' }}>
            <span className="eyebrow">Board Commitments</span>
            <h2 style={{ fontSize: '2.2rem', color: 'var(--corp-navy-primary)', margin: '0 0 0.5rem' }}>
              Four Pillars of Corporate Governance
            </h2>
            <p style={{ color: 'var(--corp-text-secondary)', fontSize: '0.95rem' }}>
              Our board upholds the highest standards of international bullion refining, fiduciary segregation, and sovereign compliance.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem' }}>
            {GOVERNANCE_PILLARS.map((pillar) => (
              <div
                key={pillar.code}
                style={{
                  background: 'var(--corp-canvas-warm)',
                  border: '1px solid var(--corp-border)',
                  padding: '2rem',
                  borderRadius: '6px',
                  position: 'relative'
                }}
              >
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '1.8rem',
                  fontWeight: 700,
                  color: 'rgba(12, 30, 54, 0.15)',
                  marginBottom: '0.75rem'
                }}>
                  {pillar.code}
                </div>
                <h3 style={{ fontSize: '1.2rem', color: 'var(--corp-navy-primary)', marginBottom: '0.6rem' }}>
                  {pillar.title}
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--corp-text-secondary)', lineHeight: 1.65, margin: 0 }}>
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Direct Executive Contact Banner */}
      <section className="section" style={{ background: '#071324', color: '#FFFFFF', padding: '4.5rem 0' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '2rem' }}>
          <div style={{ maxWidth: '640px' }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#60A5FA', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Institutional &amp; Sovereign Engagements
            </span>
            <h2 style={{ fontSize: '2rem', color: '#FFFFFF', margin: '0.5rem 0 0.8rem' }}>
              Engage with Simha Executive Leadership
            </h2>
            <p style={{ color: '#94A3B8', fontSize: '0.95rem', lineHeight: 1.6, margin: 0 }}>
              For high-volume doréé intake agreements, sovereign bullion swaps, long-term tolling contracts, or regulatory inquiries, our directors and dealing desk are accessible directly.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn btn-primary" style={{ background: '#FFFFFF', color: '#071324' }}>
              <span>Institutional Inquiries</span>
              <ArrowRight size={14} />
            </Link>
            <button
              onClick={() => onOpenQuote && onOpenQuote()}
              className="btn btn-outline"
              style={{ color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.3)' }}
            >
              <span>Schedule Intake Meeting</span>
            </button>
          </div>
        </div>
      </section>

      {/* Detailed Executive Dossier Modal */}
      {selectedMember && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(7, 19, 36, 0.75)',
          backdropFilter: 'blur(6px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2000,
          padding: '1.5rem'
        }}>
          <div style={{
            background: '#FFFFFF',
            borderRadius: '8px',
            maxWidth: '680px',
            width: '100%',
            maxHeight: '90vh',
            overflowY: 'auto',
            position: 'relative',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            border: '1px solid var(--corp-border)'
          }}>
            {/* Modal Header */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '1.25rem 1.75rem',
              borderBottom: '1px solid var(--corp-border)',
              background: 'var(--corp-canvas-warm)'
            }}>
              <div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#0369A1', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  {t(`team.${selectedMember.id}.roleLabel`, selectedMember.roleLabel)}
                </span>
                <h3 style={{ fontSize: '1.4rem', color: 'var(--corp-navy-primary)', margin: '2px 0 0' }}>
                  {t(`team.${selectedMember.id}.name`, selectedMember.name)}
                </h3>
              </div>
              <button
                onClick={() => setSelectedMember(null)}
                style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--corp-text-muted)' }}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div style={{ padding: '1.75rem' }}>
              <div className="team-modal-profile-row">
                <div style={{ width: '160px', aspectRatio: '4 / 5', borderRadius: '4px', overflow: 'hidden', background: '#0C1E36' }}>
                  <img
                    src={selectedMember.image}
                    alt={selectedMember.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--corp-navy-primary)', marginBottom: '0.25rem' }}>
                    {t(`team.${selectedMember.id}.title`, selectedMember.title)}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--corp-text-muted)', marginBottom: '0.75rem' }}>
                    {t('teamPage.primaryFocus', 'Focus')}: <strong style={{ color: 'var(--corp-text-secondary)' }}>{t(`team.${selectedMember.id}.focus`, selectedMember.primaryFocus)}</strong>
                  </div>
                  <p style={{ fontSize: '0.88rem', color: 'var(--corp-text-secondary)', lineHeight: 1.65, margin: 0 }}>
                    {t(`team.${selectedMember.id}.bio`, selectedMember.bio)}
                  </p>
                </div>
              </div>

              {/* Responsibilities & Mandates */}
              <div style={{ background: 'var(--corp-canvas-warm)', border: '1px solid var(--corp-border)', borderRadius: '6px', padding: '1.25rem', marginBottom: '1.5rem' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--corp-navy-primary)', textTransform: 'uppercase', letterSpacing: '0.06em', display: 'block', marginBottom: '0.75rem' }}>
                  {t('teamPage.keyResponsibilities', 'Key Board & Executive Responsibilities')}
                </span>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                  {selectedMember.responsibilities.map((resp, i) => (
                    <li key={i} style={{ fontSize: '0.84rem', color: 'var(--corp-text-secondary)', display: 'flex', alignItems: 'flex-start', gap: '8px', lineHeight: 1.5 }}>
                      <CheckCircle2 size={14} style={{ color: '#059669', flexShrink: 0, marginTop: '2px' }} />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action buttons */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.8rem' }}>
                <button
                  onClick={() => setSelectedMember(null)}
                  className="btn btn-secondary btn-sm"
                >
                  {t('teamPage.close', 'Close Profile')}
                </button>
                <Link
                  to="/contact"
                  className="btn btn-primary btn-sm"
                  onClick={() => setSelectedMember(null)}
                >
                  <Mail size={13} />
                  <span>{t('contactDealingDesk', 'Contact Dealing Desk')}</span>
                </Link>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
