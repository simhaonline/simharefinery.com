import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import logoNavWebp from '../assets/brand/simha_logo_nav.webp';
import logoOfficialWebp from '../assets/brand/simha_logo_official.webp';
import logoHeaderLight from '../assets/brand/svg/simha_dashboard-header_light.svg';
import logoHeaderDark from '../assets/brand/svg/simha_dashboard-header_dark.svg';
import logoHorizontalColor from '../assets/brand/svg/simha_horizontal_color.svg';
import logoHorizontalDark from '../assets/brand/svg/simha_horizontal_dark.svg';
import logoLionColor from '../assets/brand/svg/simha_lion_color.svg';

export default function SimhaBrandLogo({
  size = 46,
  lightMode = false,
  variant = 'header',
  showBadge = false,
  className = ''
}) {
  const { t } = useLanguage();
  // Use crisp, zero-overhead SVG vector logo
  let logoSrc = logoHorizontalColor;
  if (variant === 'symbol-only') {
    logoSrc = logoLionColor;
  } else if (variant === 'footer') {
    logoSrc = lightMode ? logoHorizontalDark : logoHorizontalColor;
  } else {
    // Header & primary variant: uses crisp vector SVG logo
    logoSrc = logoHorizontalColor;
  }

  if (variant === 'footer' || variant === 'full') {
    return (
      <div
        className={`simha-brand-lockup-footer ${className}`}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: '0.65rem',
          textDecoration: 'none'
        }}
      >
        <img
          src={logoSrc}
          alt="SIMHA Precious Metals"
          width="125"
          height={size}
          style={{
            height: `${size}px`,
            width: 'auto',
            maxWidth: '100%',
            display: 'block',
            objectFit: 'contain'
          }}
          loading="lazy"
        />

        {showBadge && (
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                fontWeight: 700,
                padding: '3px 8px',
                borderRadius: '3px',
                background: 'rgba(255, 255, 255, 0.1)',
                color: '#E2E8F0',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                letterSpacing: '0.08em',
                lineHeight: 1.1,
                userSelect: 'none'
              }}
            >
              {t('footer.dubaiRefineryBadge', 'DUBAI REFINERY')}
            </span>
            <span style={{ fontSize: '0.72rem', color: '#94A3B8', fontFamily: 'var(--font-mono)', letterSpacing: '0.05em' }}>
              {t('footer.preciousMetalsBadge', 'PRECIOUS METALS')}
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={`simha-brand-lockup ${className}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.65rem',
        textDecoration: 'none',
        whiteSpace: 'nowrap',
        flexShrink: 0,
        minWidth: '130px'
      }}
    >
      <img
        src={logoSrc}
        alt="SIMHA Precious Metals"
        width="125"
        height={size}
        style={{
          height: `${size}px`,
          width: 'auto',
          minWidth: '125px',
          maxWidth: '180px',
          display: 'block',
          objectFit: 'contain',
          flexShrink: 0
        }}
        loading="eager"
      />
    </div>
  );
}
