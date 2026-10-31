import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function About() {
  const { t, isRTL } = useLanguage();
  const phases = [
    {
      phase: 'Phase 01',
      title: 'Facility Engineering & Free Zone Clearances',
      desc: 'Dubai industrial and precious metals trade licensing, high-security Deira Gold Souq vaulting infrastructure, and dual-airlock intake security engineering.'
    },
    {
      phase: 'Phase 02',
      title: 'Thermal Induction & Hydrometallurgical Plant',
      desc: 'High-frequency argon-shrouded induction smelting installation, automated closed-circuit aqua regia chemical reactors, and zero-effluent scrubber containment.'
    },
    {
      phase: 'Phase 03',
      title: 'ISO/IEC 17025 Analytical Testing Laboratory',
      desc: 'Classical lead cupellation (ISO 11426) fire assaying stations, calibrated ICP-OES spectroscopy, and Emirates International Accreditation Centre (EIAC) alignment.'
    },
    {
      phase: 'Phase 04',
      title: 'Good Delivery Minting & Physical Vaulting',
      desc: 'Precision hydraulic minting lines for 100g CertiPack and 10 Tola TT bars, induction casting of 1kg 999.9 Good Delivery ingots, and serial registration.'
    },
    {
      phase: 'Phase 05',
      title: 'Commercial Operations & Institutional Clearing',
      desc: 'Full-throughput physical doré intake, 24-hour analytical settlement, and daily Loco Dubai physical bullion market liquidity integration.'
    }
  ];

  return (
    <div>
      
      {/* Editorial Header */}
      <section className="section-white" style={{ padding: '6rem 0 4rem' }}>
        <div className="container">
          <span className="eyebrow">{t('aboutPage.eyebrow', 'Strategic Planning & Engineering')}</span>
          <h1 style={{ color: 'var(--corp-navy-primary)', marginBottom: '1.4rem' }}>
            {t('aboutPage.title', 'Precision Industrial Metallurgy in Dubai')}
          </h1>
          <p className="lead" style={{ maxWidth: '720px' }}>
            {t('aboutPage.lead', 'Simha Precious Metals is developing state-of-the-art metallurgical refining infrastructure in Dubai, bridging international mineral trade corridors with certified Good Delivery bullion standards.')}
          </p>
        </div>
      </section>

      {/* Narrative & Physical Infrastructure (Editorial Rows) */}
      <section className="section section-warm">
        <div className="container">
          
          <div className="editorial-row">
            <div>
              <span className="eyebrow">{t('aboutPage.metallurgyEyebrow', 'Physical Metallurgy')}</span>
              <h2 style={{ fontSize: '2.2rem', color: 'var(--corp-navy-primary)' }}>
                {t('aboutPage.metallurgyTitle', 'Controlled Induction Thermal Plant')}
              </h2>
            </div>
            <div>
              <p style={{ marginBottom: '1.4rem', lineHeight: 1.8 }}>
                {t('aboutPage.metallurgyP1', 'Unlike legacy operations that rely on open-flame smelting and manual crucible handling, Simha deploys high-frequency induction furnaces operating under an inert argon shroud to eliminate melt oxidation and achieve zero precious metal loss (<0.05% melt tolerance).')}
              </p>
              <p style={{ lineHeight: 1.8 }}>
                {t('aboutPage.metallurgyP2', 'Our hydrometallurgical aqua regia reactors operate in a closed-circuit titanium framework connected to automated scrubbers, ensuring zero hazardous atmospheric discharge and complete acid neutralization.')}
              </p>
            </div>
          </div>

          <div className="editorial-row" style={{ borderBottom: '1px solid var(--corp-border)' }}>
            <div>
              <span className="eyebrow">{t('aboutPage.benchmarksEyebrow', 'Operational Benchmarks')}</span>
              <h2 style={{ fontSize: '2.2rem', color: 'var(--corp-navy-primary)' }}>
                {t('aboutPage.benchmarksTitle', 'Refinery Throughput & Standards')}
              </h2>
            </div>
            <div>
              <table className="spec-table">
                <tbody>
                  <tr>
                    <td>{t('aboutPage.capacityLabel', 'Refinery Operating Capacity')}</td>
                    <td>{t('aboutPage.capacityVal', '200 kg Gold Capacity')}</td>
                  </tr>
                  <tr>
                    <td>{t('aboutPage.recoveryLabel', 'Physical Recovery Yield SLA')}</td>
                    <td>{t('aboutPage.recoveryVal', '99.98% Guaranteed')}</td>
                  </tr>
                  <tr>
                    <td>{t('aboutPage.assayStandardLabel', 'Fire Assay Standard')}</td>
                    <td>{t('aboutPage.assayStandardVal', 'ISO 11426 Lead Cupellation')}</td>
                  </tr>
                  <tr>
                    <td>{t('aboutPage.vaultLabel', 'Custodial Depository')}</td>
                    <td>{t('aboutPage.vaultVal', 'Biometric Vehicular Airlock (Deira Souq)')}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </section>

      {/* Commissioning Roadmap */}
      <section className="section section-white">
        <div className="container">
          
          <div style={{ marginBottom: '3rem' }}>
            <span className="eyebrow">{t('aboutPage.roadmapEyebrow', 'Operational Readiness')}</span>
            <h2>{t('aboutPage.roadmapTitle', 'Refinery Engineering & Commissioning Phases')}</h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {phases.map((p, idx) => (
              <div
                key={p.phase}
                className="roadmap-phase-row"
              >
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.15rem', fontWeight: 700, color: 'var(--corp-navy-primary)', letterSpacing: '0.04em' }}>
                  {p.phase}
                </div>
                <div>
                  <h3 style={{ fontSize: '1.3rem', color: 'var(--corp-navy-primary)', margin: '0 0 0.4rem' }}>
                    {t(`aboutPage.phase${idx + 1}Title`, p.title)}
                  </h3>
                  <p style={{ margin: 0, color: 'var(--corp-text-secondary)', lineHeight: 1.7 }}>
                    {t(`aboutPage.phase${idx + 1}Desc`, p.desc)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '3.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/team" className="btn btn-primary">
              <span>{t('home.viewFullBoard', 'Meet the Board of Directors & Leadership')}</span>
              <ArrowRight size={15} className={isRTL ? 'rtl-flip' : ''} />
            </Link>
            <Link to="/contact" className="btn btn-secondary">
              <span>{t('aboutPage.scheduleInspection', 'Schedule Technical Facility Audit')}</span>
            </Link>
          </div>

        </div>
      </section>

    </div>
  );
}
