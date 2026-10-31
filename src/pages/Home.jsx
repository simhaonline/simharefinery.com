import React from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../data/productsData';
import { useLanguage } from '../context/LanguageContext';
import { ArrowRight, ShieldCheck, ArrowUpRight } from 'lucide-react';

export default function Home({ onOpenQuote, onOpenVerify }) {
  const { t, isRTL } = useLanguage();

  return (
    <div>
      
      {/* Editorial Luxury Hero */}
      <section className="section-white" style={{ padding: '6.5rem 0 5.5rem' }}>
        <div className="container">
          
          <div style={{ maxWidth: '860px' }}>
            <span className="eyebrow">
              {t('hero.eyebrow')}
            </span>

            <h1 style={{ marginBottom: '1.6rem', color: 'var(--corp-navy-primary)' }}>
              {t('hero.title')}
            </h1>

            <p className="lead" style={{ maxWidth: '680px', marginBottom: '2.5rem' }}>
              {t('hero.lead')}
            </p>

            <div className="hero-cta-group" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/services" className="btn btn-primary">
                <span>{t('hero.ctaCapabilities')}</span>
                <ArrowRight size={15} className={isRTL ? 'rtl-flip' : ''} />
              </Link>

              <Link to="/contact" className="btn btn-secondary">
                <span>{t('hero.ctaInquiries')}</span>
              </Link>
            </div>
          </div>

          {/* Operational Metrics (Editorial Horizontal Split) */}
          <div className="hero-stats-grid">
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.4rem', fontWeight: 600, color: 'var(--corp-navy-primary)' }}>
                {t('hero.stat1Val')}
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--corp-text-muted)', marginTop: '2px' }}>
                {t('hero.stat1Label')}
              </div>
            </div>

            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.4rem', fontWeight: 600, color: 'var(--corp-navy-primary)' }}>
                {t('hero.stat2Val')}
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--corp-text-muted)', marginTop: '2px' }}>
                {t('hero.stat2Label')}
              </div>
            </div>

            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.4rem', fontWeight: 600, color: 'var(--corp-navy-primary)' }}>
                {t('hero.stat3Val')}
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--corp-text-muted)', marginTop: '2px' }}>
                {t('hero.stat3Label')}
              </div>
            </div>

            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.4rem', fontWeight: 600, color: 'var(--corp-navy-primary)' }}>
                {t('hero.stat4Val')}
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--corp-text-muted)', marginTop: '2px' }}>
                {t('hero.stat4Label')}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Core Metallurgy Divisions — Editorial Horizontal Architecture (Zero Boxes) */}
      <section className="section section-warm">
        <div className="container">
          
          <div style={{ marginBottom: '3rem' }}>
            <span className="eyebrow">{t('home.coreCapabilitiesEyebrow')}</span>
            <h2>{t('home.coreCapabilitiesTitle')}</h2>
            <p className="lead" style={{ maxWidth: '640px' }}>
              {t('home.coreCapabilitiesLead')}
            </p>
          </div>

          {/* Division 1 */}
          <div className="editorial-row">
            <div>
              <span className="eyebrow" style={{ color: 'var(--corp-text-muted)' }}>{t('home.goldRefiningCategory')}</span>
              <h3 style={{ margin: '0.2rem 0 0.5rem', color: 'var(--corp-navy-primary)' }}>
                {t('home.goldRefiningTitle')}
              </h3>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--corp-text-muted)' }}>
                {t('home.goldRefiningSpec')}
              </div>
            </div>

            <div>
              <p style={{ marginBottom: '1.2rem' }}>
                {t('home.goldRefiningDesc')}
              </p>
              <Link to="/services" style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--corp-navy-primary)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <span>{t('viewDetails')}</span>
                <ArrowRight size={14} className={isRTL ? 'rtl-flip' : ''} />
              </Link>
            </div>
          </div>

          {/* Division 2 */}
          <div className="editorial-row">
            <div>
              <span className="eyebrow" style={{ color: 'var(--corp-text-muted)' }}>{t('home.fireAssayCategory')}</span>
              <h3 style={{ margin: '0.2rem 0 0.5rem', color: 'var(--corp-navy-primary)' }}>
                {t('home.fireAssayTitle')}
              </h3>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--corp-text-muted)' }}>
                {t('home.fireAssaySpec')}
              </div>
            </div>

            <div>
              <p style={{ marginBottom: '1.2rem' }}>
                {t('home.fireAssayDesc')}
              </p>
              <Link to="/services" style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--corp-navy-primary)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <span>{t('viewDetails')}</span>
                <ArrowRight size={14} className={isRTL ? 'rtl-flip' : ''} />
              </Link>
            </div>
          </div>

          {/* Division 3 */}
          <div className="editorial-row">
            <div>
              <span className="eyebrow" style={{ color: 'var(--corp-text-muted)' }}>{t('home.mintingCategory')}</span>
              <h3 style={{ margin: '0.2rem 0 0.5rem', color: 'var(--corp-navy-primary)' }}>
                {t('home.mintingTitle')}
              </h3>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--corp-text-muted)' }}>
                {t('home.mintingSpec')}
              </div>
            </div>

            <div>
              <p style={{ marginBottom: '1.2rem' }}>
                {t('home.mintingDesc')}
              </p>
              <Link to="/products" style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--corp-navy-primary)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <span>{t('viewDetails')}</span>
                <ArrowRight size={14} className={isRTL ? 'rtl-flip' : ''} />
              </Link>
            </div>
          </div>

          {/* Division 4 */}
          <div className="editorial-row" style={{ borderBottom: '1px solid var(--corp-border)' }}>
            <div>
              <span className="eyebrow" style={{ color: 'var(--corp-text-muted)' }}>{t('home.silverRefiningCategory')}</span>
              <h3 style={{ margin: '0.2rem 0 0.5rem', color: 'var(--corp-navy-primary)' }}>
                {t('home.silverRefiningTitle')}
              </h3>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--corp-text-muted)' }}>
                {t('home.silverRefiningSpec')}
              </div>
            </div>

            <div>
              <p style={{ marginBottom: '1.2rem' }}>
                {t('home.silverRefiningDesc')}
              </p>
              <Link to="/services" style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--corp-navy-primary)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <span>{t('viewDetails')}</span>
                <ArrowRight size={14} className={isRTL ? 'rtl-flip' : ''} />
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* Physical Good Delivery Bullion Register (Clean Editorial Table) */}
      <section className="section section-white">
        <div className="container">
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '3rem' }}>
            <div>
              <span className="eyebrow">{t('home.bullionRangeEyebrow', 'Physical Commodities')}</span>
              <h2>{t('home.bullionRangeTitle', 'Good Delivery Bullion Range')}</h2>
              <p className="lead" style={{ maxWidth: '600px', margin: 0 }}>
                {t('home.bullionRangeLead', 'Cast and minted precious metal bars manufactured strictly to international Good Delivery physical standards.')}
              </p>
            </div>
            <Link to="/products" className="btn btn-secondary btn-sm">
              <span>{t('home.viewFullCatalog', 'View Full Bullion Catalog')}</span>
              <ArrowRight size={14} className={isRTL ? 'rtl-flip' : ''} />
            </Link>
          </div>

          {/* Editorial Clean Spec Rows */}
          <div style={{ borderTop: '1px solid var(--corp-border)' }}>
            {PRODUCTS.slice(0, 4).map((p) => (
              <div
                key={p.id}
                className="home-product-row"
              >
                <div>
                  <h3 style={{ fontSize: '1.35rem', margin: '0 0 2px', color: 'var(--corp-navy-primary)' }}>
                    {t(`products.${p.id}.name`, p.name)}
                  </h3>
                  <div style={{ fontSize: '0.84rem', color: 'var(--corp-text-muted)' }}>
                    {t(`metal.${p.metal}`, p.metal.toUpperCase())} &bull; {t(`type.${p.type}`, p.type.toUpperCase())}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--corp-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    {t('home.finenessLabel', 'Fineness')}
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1rem', fontWeight: 600, color: 'var(--corp-text-primary)' }}>
                    {p.purity} {t('home.fineLabel', 'Fine')}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--corp-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    {t('home.nominalWeightLabel', 'Nominal Weight')}
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1rem', fontWeight: 600, color: 'var(--corp-text-primary)' }}>
                    {p.weight}
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.8rem' }}>
                  <Link
                    to="/contact"
                    className="btn btn-primary btn-sm"
                  >
                    <span>{t('home.requestAllocation', 'Request Allocation')}</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Valuation & Settlement Banner */}
      <section className="section section-warm">
        <div className="container valuation-banner-grid">
          <div>
            <span className="eyebrow">{t('home.valuationEyebrow', 'Settlement Transparency')}</span>
            <h2>{t('home.valuationTitle', 'Instant Scrap & Doré Valuation')}</h2>
            <p className="lead" style={{ marginBottom: '1.8rem' }}>
              {t('home.valuationLead', 'Calculate preliminary net and gross payout benchmarks for commercial scrap, jewelry lots, and unrefined mining doré using live Dubai Gold Souq spot fixings.')}
            </p>
            <Link to="/calculator" className="btn btn-primary">
              <span>{t('home.openValuationCalc', 'Open Valuation Calculator')}</span>
              <ArrowRight size={15} className={isRTL ? 'rtl-flip' : ''} />
            </Link>
          </div>

          <div style={{ background: '#FFFFFF', border: '1px solid var(--corp-border)', padding: '2rem', borderRadius: '4px' }}>
            <h3 style={{ margin: '0 0 0.8rem', color: 'var(--corp-navy-primary)', fontSize: '1.25rem', fontWeight: 600 }}>
              {t('home.commercialHighlights', 'Commercial Settlement Highlights')}
            </h3>
            <table className="spec-table">
              <tbody>
                <tr>
                  <td>{t('home.benchmarkRef', 'Benchmark Reference')}</td>
                  <td>{t('home.benchmarkRefVal', 'Loco Dubai Spot Fixing')}</td>
                </tr>
                <tr>
                  <td>{t('home.meltTolerance', 'Melt Tolerance')}</td>
                  <td>{t('home.meltToleranceVal', '< 0.05% Certified')}</td>
                </tr>
                <tr>
                  <td>{t('home.settlementCurrencies', 'Settlement Currencies')}</td>
                  <td>{t('home.settlementCurrenciesVal', 'AED (د.إ) & USD ($)')}</td>
                </tr>
                <tr>
                  <td>{t('home.witnessMelt', 'Witness Melt Access')}</td>
                  <td>{t('home.witnessMeltVal', 'Statutory for lots > 5.0 kg')}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Institutional Governance (Quiet Hairline Architecture) */}
      <section className="section section-white">
        <div className="container">
          
          <div style={{ marginBottom: '3rem' }}>
            <span className="eyebrow">{t('home.govEyebrow', 'Regulatory Clearances')}</span>
            <h2>{t('home.govTitle', 'Institutional Governance Framework')}</h2>
            <p className="lead" style={{ maxWidth: '640px' }}>
              {t('home.govLead', 'Operating strictly under UAE Federal Law and Dubai Precious Metals Delivery Standards.')}
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2.5rem' }}>
            <div style={{ borderTop: '2px solid var(--corp-navy-primary)', paddingTop: '1.4rem' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--corp-navy-primary)' }}>
                {t('home.govUaeTitle', 'UAE Regulatory Framework')}
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--corp-text-secondary)', lineHeight: 1.65 }}>
                {t('home.govUaeDesc', 'Fully licensed precious metals refiner adhering to UAE Practical Guidance for Responsible Sourcing and Risk-Based Due Diligence.')}
              </p>
            </div>

            <div style={{ borderTop: '2px solid var(--corp-navy-primary)', paddingTop: '1.4rem' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--corp-navy-primary)' }}>
                {t('home.govOecdTitle', 'OECD 5-Step Due Diligence')}
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--corp-text-secondary)', lineHeight: 1.65 }}>
                {t('home.govOecdDesc', 'Conforming strictly to OECD Guidance for Responsible Supply Chains of Minerals from Conflict-Affected and High-Risk Areas (Annex II).')}
              </p>
            </div>

            <div style={{ borderTop: '2px solid var(--corp-navy-primary)', paddingTop: '1.4rem' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--corp-navy-primary)' }}>
                {t('home.govIsoTitle', 'ISO/IEC 17025:2017')}
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--corp-text-secondary)', lineHeight: 1.65 }}>
                {t('home.govIsoDesc', 'Testing laboratory accreditation ensuring technical competence and analytical impartiality for fire assay cupellation.')}
              </p>
            </div>

            <div style={{ borderTop: '2px solid var(--corp-navy-primary)', paddingTop: '1.4rem' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--corp-navy-primary)' }}>
                {t('home.govAmlTitle', 'UAE AML/CFT Federal Laws')}
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--corp-text-secondary)', lineHeight: 1.65 }}>
                {t('home.govAmlDesc', 'Full compliance with UAE Federal Decree Law No. (20) of 2018 and Cabinet Decision No. (10) of 2019 regarding AML/CFT protocols.')}
              </p>
            </div>
          </div>

          <div style={{ marginTop: '2.5rem' }}>
            <Link to="/compliance" style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--corp-navy-primary)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <span>{t('home.readFullSourcingPolicy', 'Read Full Sourcing Policy & Assurance Disclosures')}</span>
              <ArrowRight size={14} className={isRTL ? 'rtl-flip' : ''} />
            </Link>
          </div>

        </div>
      </section>

      {/* Executive Leadership & Governance Preview */}
      <section className="section section-warm">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1.5rem' }}>
            <div>
              <span className="eyebrow">{t('home.leadershipEyebrow', 'Corporate Governance')}</span>
              <h2 style={{ fontSize: '2.2rem', color: 'var(--corp-navy-primary)', margin: '0 0 0.5rem' }}>
                {t('home.leadershipTitle', 'Steered by Industry Leadership')}
              </h2>
              <p style={{ color: 'var(--corp-text-secondary)', fontSize: '0.95rem', margin: 0, maxWidth: '640px' }}>
                {t('home.leadershipLead', 'Simha Precious Metals is governed by an executive board combining sovereign GCC relations, international bullion investment corridors, and precision metallurgical management.')}
              </p>
            </div>
            <Link to="/team" className="btn btn-outline">
              <span>{t('home.viewFullBoard', 'View Full Board of Directors')}</span>
              <ArrowRight size={14} className={isRTL ? 'rtl-flip' : ''} />
            </Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
            {[
              {
                id: 'mehul-bhatt',
                name: 'Mehulkumar Bhatt',
                title: 'Founder & Strategic Director',
                focus: 'Strategic Decision Making • International Relations',
                img: '/team/mehul-bhatt-card.webp'
              },
              {
                id: 'yahya-alsuwaidi',
                name: 'Yahya Abu Matar Alsuwaidi',
                title: 'Board of Directors',
                focus: 'GCC Coordination & Government Relations',
                img: '/team/yahya-alsuwaidi-card.webp'
              },
              {
                id: 'mahaveer-bhandari',
                name: 'Mahaveer Chand Bhandari',
                title: 'Board of Directors',
                focus: 'Finance & Treasury Management',
                img: '/team/mahaveer-bhandari-card.webp'
              },
              {
                id: 'nikhil-chavan',
                name: 'Nikhil Chavan',
                title: 'Board of Directors',
                focus: 'Refinery Operations & Production',
                img: '/team/nikhil-chavan-card.webp'
              }
            ].map((leader, i) => (
              <Link
                key={i}
                to="/team"
                style={{
                  textDecoration: 'none',
                  background: '#FFFFFF',
                  border: '1px solid var(--corp-border)',
                  borderRadius: '6px',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                }}
              >
                <div style={{ width: '100%', aspectRatio: '4 / 5', overflow: 'hidden', background: '#0C1E36' }}>
                  <img
                    src={leader.img}
                    alt={leader.name}
                    width="300"
                    height="375"
                    loading="lazy"
                    decoding="async"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
                <div style={{ padding: '1.25rem' }}>
                  <div style={{ fontSize: '0.72rem', color: '#0369A1', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '2px' }}>
                    {t(`team.${leader.id}.title`, leader.title)}
                  </div>
                  <h3 style={{ fontSize: '1.15rem', color: 'var(--corp-navy-primary)', margin: '0 0 0.35rem' }}>
                    {t(`team.${leader.id}.name`, leader.name)}
                  </h3>
                  <div style={{ fontSize: '0.78rem', color: 'var(--corp-text-muted)' }}>
                    {t(`team.${leader.id}.focus`, leader.focus)}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Direct Dealing Desk CTA */}
      <section className="section-navy" style={{ padding: '5.5rem 0' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem' }}>
          <div>
            <h2 style={{ fontSize: '2.4rem', color: '#FFFFFF', marginBottom: '0.6rem' }}>
              {t('home.dealingDeskCtaTitle', 'Connect with Our Bullion Dealing Desk')}
            </h2>
            <p className="lead" style={{ color: '#CBD5E1', maxWidth: '600px', margin: 0 }}>
              {t('home.dealingDeskCtaLead', 'Speak directly with an authorized bullion officer in Dubai or Sharjah to coordinate consignment delivery, melt tickets, or institutional trades.')}
            </p>
          </div>

          <div className="hero-cta-group" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link
              to="/contact"
              className="btn btn-white"
            >
              <span>{t('home.submitInquiry', 'Submit Institutional Inquiry')}</span>
              <ArrowRight size={15} className={isRTL ? 'rtl-flip' : ''} />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
