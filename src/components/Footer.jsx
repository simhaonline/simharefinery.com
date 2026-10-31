import React from 'react';
import { Link } from 'react-router-dom';
import SimhaBrandLogo from './SimhaBrandLogo';
import { useLanguage } from '../context/LanguageContext';
import { MapPin, Phone, Mail, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function Footer({ onOpenQuote, onOpenVerify }) {
  const { t, isRTL } = useLanguage();
  return (
    <footer className="footer">
      
      {/* Institutional Regulatory Hallmarks (Continuous Infinite Scrolling Marquee) */}
      <div className="footer-hallmarks">
        <div className="footer-hallmarks-marquee">
          {[1, 2].map((set) => (
            <div key={set} className="footer-hallmarks-track">
              {[
                { code: 'GOOD DELIVERY MEMBER', desc: t('hallmark.goodDelivery', 'Accredited Refinery') },
                { code: 'ISO/IEC 17025:2017', desc: t('hallmark.iso17025', 'Analytical Fire Assay Laboratory') },
                { code: 'ISO 9001 & 14001', desc: t('hallmark.isoStandards', 'Refining & Environmental Standards') },
                { code: 'OECD 5-STEP', desc: t('hallmark.oecdProtocol', 'Responsible Sourcing Protocol') },
                { code: 'GOOD DELIVERY MEMBER', desc: t('hallmark.goodDelivery', 'Accredited Refinery') },
                { code: 'ISO/IEC 17025:2017', desc: t('hallmark.iso17025', 'Analytical Fire Assay Laboratory') },
                { code: 'ISO 9001 & 14001', desc: t('hallmark.isoStandards', 'Refining & Environmental Standards') },
                { code: 'OECD 5-STEP', desc: t('hallmark.oecdProtocol', 'Responsible Sourcing Protocol') }
              ].map((item, idx, arr) => (
                <React.Fragment key={idx}>
                  <div className="footer-hallmark-item">
                    <CheckCircle2 size={13} style={{ color: '#4ADE80', flexShrink: 0 }} />
                    <span className="footer-hallmark-code">{item.code}</span>
                    <span className="footer-hallmark-desc">&bull; {item.desc}</span>
                  </div>
                  {idx < arr.length - 1 && <span className="footer-hallmark-divider" />}
                </React.Fragment>
              ))}
              <span className="footer-hallmark-divider" />
            </div>
          ))}
        </div>
      </div>

      {/* Main Footer Directory */}
      <div className="footer-main">
        <div className="container-wide">
          <div className="footer-grid">
            
            {/* Corporate Identity & Physical Desks */}
            <div>
              <Link to="/" style={{ textDecoration: 'none', display: 'inline-block' }}>
                <SimhaBrandLogo size={72} variant="footer" lightMode={true} showBadge={true} />
              </Link>
              
              <p style={{
                fontSize: '0.88rem',
                color: '#94A3B8',
                marginTop: '1.25rem',
                lineHeight: 1.7,
                maxWidth: '380px'
              }}>
                {t('footer.overview', 'Simha Precious Metals operates licensed industrial precious metals refining, ISO 17025 accredited analytical fire assay testing, and investment bullion minting in Dubai, United Arab Emirates.')}
              </p>

              <div style={{ marginTop: '1.75rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <div className="footer-contact-row">
                  <MapPin size={15} className="footer-contact-icon" />
                  <span>{t('headquarters')}</span>
                </div>
                <div className="footer-contact-row">
                  <MapPin size={15} className="footer-contact-icon" />
                  <span>{t('refineryVault')}</span>
                </div>
                <div className="footer-contact-row">
                  <Phone size={15} className="footer-contact-icon" />
                  <span style={{ fontFamily: 'var(--font-mono)', color: '#CBD5E1' }} dir="ltr">{t('dealingDeskPhone')}</span>
                </div>
                <div className="footer-contact-row">
                  <Mail size={15} className="footer-contact-icon" />
                  <span style={{ fontFamily: 'var(--font-mono)', color: '#CBD5E1' }}>{t('dealingDeskEmail')}</span>
                </div>
              </div>
            </div>

            {/* Refining & Laboratory Services */}
            <div>
              <h3 className="footer-col-title">{t('nav.services')}</h3>
              <div className="footer-links-list">
                <Link to="/services#gold-refining">{t('footer.aquaRegiaRefining', 'Aqua Regia Refining (999.9)')}</Link>
                <Link to="/services#silver-refining">{t('footer.electrolyticSilver', 'Electrolytic Silver Parting')}</Link>
                <Link to="/services#fire-assay-lab">{t('footer.fireAssayLab', 'ISO 17025 Fire Assay Cupellation')}</Link>
                <Link to="/services#smelting-melting">{t('footer.smeltingSampling', 'Induction Smelting & Sampling')}</Link>
                <Link to="/services#gemstone-separation">{t('footer.sweepsRecovery', 'Jewelry Sweeps & Scrap Recovery')}</Link>
                <Link to="/services#ewaste-scrap-recovery">{t('footer.catalystParting', 'Industrial Catalyst Parting')}</Link>
              </div>
            </div>

            {/* Good Delivery Bullion */}
            <div>
              <h3 className="footer-col-title">{t('nav.products')}</h3>
              <div className="footer-links-list">
                <Link to="/products#gold-cast-1kg">{t('footer.goldCast1kg', '1 Kilo Cast Gold Bar (999.9)')}</Link>
                <Link to="/products#gold-minted-100g">{t('footer.goldMinted100g', '100g Minted Bar (CertiPack)')}</Link>
                <Link to="/products#gold-tola-tt">{t('footer.goldTolaTT', '10 Tola TT Bar (Dubai Standard)')}</Link>
                <Link to="/products#silver-cast-1kg">{t('footer.silverCast1kg', '1 Kilo Cast Silver Bar (999.0)')}</Link>
                <Link to="/verify">{t('nav.verify')}</Link>
                <Link to="/calculator">{t('nav.calculator')}</Link>
              </div>
            </div>

            {/* Governance & Compliance */}
            <div>
              <h3 className="footer-col-title">{t('nav.compliance')}</h3>
              <div className="footer-links-list">
                <Link to="/team">{t('nav.team')}</Link>
                <Link to="/compliance#responsible-sourcing">{t('footer.responsibleSourcing', 'Responsible Sourcing Framework')}</Link>
                <Link to="/compliance#oecd-framework">{t('footer.oecdFramework', 'OECD 5-Step Due Diligence Framework')}</Link>
                <Link to="/compliance#aml-regulations">{t('footer.amlRegulations', 'UAE AML/CFT Cabinet Decision No. 10')}</Link>
                <Link to="/compliance#assurance-reports">{t('footer.riskAssessment', 'Supply Chain Risk Assessment')}</Link>
                <Link to="/contact">{t('inquiriesDesk')}</Link>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Footer Bottom Legal Bar */}
      <div className="container-wide">
        <div className="footer-bottom">
          <div>
            &copy; {new Date().getFullYear()} {t('brandName')}. {t('allRightsReserved')}
          </div>
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <Link to="/compliance">{t('footer.amlPolicy', 'Anti-Money Laundering Policy')}</Link>
            <Link to="/compliance">{t('footer.termsOfSettlement', 'Terms of Settlement')}</Link>
          </div>
        </div>
      </div>

    </footer>
  );
}
