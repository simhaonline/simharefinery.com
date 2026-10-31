import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import SimhaBrandLogo from './SimhaBrandLogo';
import { useLanguage } from '../context/LanguageContext';
import { Menu, X, ArrowUpRight, ShieldCheck, ChevronRight, Phone, Mail, Award, Globe } from 'lucide-react';

export default function Navbar({ onOpenQuote, onOpenVerify }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { language, setLanguage, t, isRTL, languages } = useLanguage();

  useEffect(() => {
    setMobileOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileOpen]);

  const navLinks = [
    { num: '01', name: t('nav.services'), path: '/services', desc: t('nav.servicesDesc') },
    { num: '02', name: t('nav.products'), path: '/products', desc: t('nav.productsDesc') },
    { num: '03', name: t('nav.calculator'), path: '/calculator', desc: t('nav.calculatorDesc') },
    { num: '04', name: t('nav.team'), path: '/team', desc: t('nav.teamDesc') },
    { num: '05', name: t('nav.compliance'), path: '/compliance', desc: t('nav.complianceDesc') },
    { num: '06', name: t('nav.about'), path: '/about', desc: t('nav.aboutDesc') }
  ];

  return (
    <>
      {/* Pristine Modern Sticky Header */}
      <header className="navbar">
        <div className="container-wide" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', gap: '1rem' }}>
          
          {/* Corporate Identity */}
          <Link
            to="/"
            style={{
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              flexShrink: 0,
              marginRight: isRTL ? '0' : '1.5rem',
              marginLeft: isRTL ? '1.5rem' : '0'
            }}
          >
            <SimhaBrandLogo size={42} variant="header" lightMode={false} showBadge={false} />
          </Link>

          {/* Clean Desktop Navigation */}
          <nav className="nav-links">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`nav-link ${isActive ? 'active' : ''}`}
                  style={{
                    color: isActive ? 'var(--corp-navy-primary)' : 'var(--corp-text-secondary)',
                    fontWeight: isActive ? 600 : 500,
                    borderBottom: isActive ? '1.5px solid var(--corp-navy-primary)' : '1.5px solid transparent',
                    paddingBottom: '2px',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Header Action Elements */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexShrink: 0 }}>
            
            {/* Desktop Language Switcher (EN | العربية | FR) */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              background: 'var(--corp-canvas-elevated)',
              border: '1px solid var(--corp-border)',
              borderRadius: '20px',
              padding: '2px',
              gap: '2px'
            }}>
              <Globe size={12} style={{ color: 'var(--corp-text-muted)', marginLeft: isRTL ? '0' : '6px', marginRight: isRTL ? '6px' : '0' }} />
              {languages.map((l) => {
                const isSelected = language === l.code;
                return (
                  <button
                    key={l.code}
                    onClick={() => setLanguage(l.code)}
                    style={{
                      padding: '0.2rem 0.5rem',
                      borderRadius: '16px',
                      fontSize: '0.7rem',
                      fontWeight: isSelected ? 700 : 500,
                      color: isSelected ? '#FFFFFF' : 'var(--corp-text-secondary)',
                      background: isSelected ? 'var(--corp-navy-primary)' : 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                      fontFamily: l.code === 'ar' ? 'var(--font-display)' : 'var(--font-mono)'
                    }}
                    title={l.label}
                  >
                    {l.short}
                  </button>
                );
              })}
            </div>

            <button
              onClick={onOpenVerify}
              className="btn btn-outline btn-sm desktop-only-btn desktop-verify-btn"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                fontSize: '0.78rem',
                padding: '0.42rem 0.85rem'
              }}
              title="Verify bar serial against refinery registry"
            >
              <ShieldCheck size={13} style={{ color: 'var(--corp-navy-primary)' }} />
              <span>{t('verifyIngot')}</span>
            </button>

            <Link
              to="/contact"
              className="btn btn-primary btn-sm desktop-contact-btn"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
            >
              <span>{t('inquiriesDesk')}</span>
              <ArrowUpRight size={13} className={isRTL ? 'rtl-flip' : ''} />
            </Link>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="mobile-toggle"
              aria-label="Toggle navigation"
              style={{
                padding: '0.45rem',
                color: mobileOpen ? '#FFFFFF' : 'var(--corp-navy-primary)',
                background: mobileOpen ? 'var(--corp-navy-primary)' : 'var(--corp-canvas-warm)',
                border: '1px solid var(--corp-border-strong)',
                borderRadius: '6px',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

        </div>
      </header>

      {/* Luxury Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div style={{
          position: 'fixed',
          top: 'var(--nav-height)',
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(180deg, #071324 0%, #0A1B33 100%)',
          zIndex: 1999,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          overflowY: 'auto',
          WebkitOverflowScrolling: 'touch',
          padding: '1.25rem 1.25rem 2rem',
          borderTop: '1px solid rgba(212, 175, 55, 0.25)',
          animation: 'mobileDrawerFadeIn 0.2s ease-out'
        }}>
          
          {/* Top Brand Tag inside Drawer */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingBottom: '0.85rem',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            marginBottom: '0.8rem'
          }}>
            <span style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.72rem',
              color: '#F59E0B',
              letterSpacing: '0.12em',
              fontWeight: 700
            }}>
              {t('brandName').toUpperCase()} &bull; DUBAI
            </span>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '0.68rem',
              color: '#94A3B8',
              fontFamily: 'var(--font-mono)'
            }}>
              <Award size={11} color="#F59E0B" />
              <span>{t('isoBadge')}</span>
            </span>
          </div>

          {/* Mobile Language Switcher Bar */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            padding: '0.45rem',
            background: 'rgba(255, 255, 255, 0.04)',
            borderRadius: '8px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            marginBottom: '0.85rem'
          }}>
            {languages.map((l) => {
              const isSelected = language === l.code;
              return (
                <button
                  key={l.code}
                  onClick={() => setLanguage(l.code)}
                  style={{
                    flex: 1,
                    padding: '0.45rem 0.5rem',
                    borderRadius: '6px',
                    fontSize: '0.82rem',
                    fontWeight: isSelected ? 700 : 500,
                    color: isSelected ? '#FBBF24' : '#94A3B8',
                    background: isSelected ? 'rgba(245, 158, 11, 0.16)' : 'transparent',
                    border: isSelected ? '1px solid rgba(245, 158, 11, 0.45)' : '1px solid transparent',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px'
                  }}
                >
                  <span style={{ fontSize: '1rem' }}>{l.flag}</span>
                  <span style={{ fontFamily: l.code === 'ar' ? 'var(--font-display)' : 'var(--font-body)' }}>{l.native}</span>
                </button>
              );
            })}
          </div>

          {/* Navigation Links list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.75rem 0.85rem',
                    borderRadius: '8px',
                    background: isActive ? 'rgba(245, 158, 11, 0.14)' : 'rgba(255, 255, 255, 0.02)',
                    border: isActive ? '1px solid rgba(245, 158, 11, 0.45)' : '1px solid rgba(255, 255, 255, 0.04)',
                    textDecoration: 'none',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                    <span style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      color: isActive ? '#F59E0B' : '#64748B',
                      fontWeight: 700
                    }}>
                      {link.num}
                    </span>
                    <div>
                      <div style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.25rem',
                        fontWeight: 600,
                        color: isActive ? '#FBBF24' : '#FFFFFF',
                        lineHeight: 1.2
                      }}>
                        {link.name}
                      </div>
                      <div style={{ fontSize: '0.7rem', color: isActive ? '#E2E8F0' : '#94A3B8', marginTop: '2px' }}>
                        {link.desc}
                      </div>
                    </div>
                  </div>

                  <ChevronRight size={18} color={isActive ? '#F59E0B' : '#64748B'} className={isRTL ? 'rtl-flip' : ''} />
                </Link>
              );
            })}
          </div>

          {/* Quick Institutional Action Cards */}
          <div style={{ marginTop: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <button
              onClick={() => { setMobileOpen(false); onOpenVerify(); }}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '0.85rem 1rem',
                borderRadius: '8px',
                background: 'rgba(212, 175, 55, 0.15)',
                border: '1px solid #F59E0B',
                color: '#FFFFFF',
                fontWeight: 600,
                fontSize: '0.9rem',
                cursor: 'pointer'
              }}
            >
              <ShieldCheck size={17} color="#F59E0B" />
              <span>{t('verifySerialBtn')}</span>
            </button>

            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="btn btn-primary"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                padding: '0.85rem 1rem',
                fontSize: '0.9rem'
              }}
            >
              <span>{t('transmitRequisition')}</span>
              <ArrowUpRight size={15} className={isRTL ? 'rtl-flip' : ''} />
            </Link>
          </div>

          {/* Direct Contact & Support Bar */}
          <div style={{
            marginTop: '1.5rem',
            paddingTop: '1rem',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.6rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
              <a
                href="tel:+971585689509"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: '#CBD5E1',
                  textDecoration: 'none',
                  fontSize: '0.78rem',
                  fontFamily: 'var(--font-mono)'
                }}
              >
                <Phone size={13} color="#F59E0B" />
                <span dir="ltr">+971 58 568 9509</span>
              </a>

              <a
                href="mailto:inquiry@simharefinery.com"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: '#CBD5E1',
                  textDecoration: 'none',
                  fontSize: '0.78rem'
                }}
              >
                <Mail size={13} color="#F59E0B" />
                <span>inquiry@simharefinery.com</span>
              </a>
            </div>

            <div style={{
              textAlign: 'center',
              fontSize: '0.68rem',
              color: '#64748B',
              marginTop: '4px'
            }}>
              {t('dubaiLocation')}
            </div>
          </div>

        </div>
      )}

      <style>{`
        @keyframes mobileDrawerFadeIn {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 1180px) {
          .nav-links { display: none !important; }
          .desktop-only-btn { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
        @media (max-width: 480px) {
          .desktop-contact-btn { display: none !important; }
        }
      `}</style>
    </>
  );
}
