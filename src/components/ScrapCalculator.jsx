import React, { useState } from 'react';
import { INITIAL_PRICES, USD_TO_AED, GRAMS_PER_TROY_OZ, KARAT_FACTORS, WEIGHT_UNITS } from '../data/metalsData';
import { useLanguage } from '../context/LanguageContext';
import { ArrowRight, ShieldCheck, Calculator, RefreshCw } from 'lucide-react';

export default function ScrapCalculator({ onBookIntake }) {
  const [metal, setMetal] = useState('gold');
  const [weight, setWeight] = useState(1000); // 1kg standard lot default
  const [unit, setUnit] = useState('grams');
  const [selectedKarat, setSelectedKarat] = useState(21); // standard Middle East commercial scrap
  const [tollingFeePercent, setTollingFeePercent] = useState(1.0);
  const [currency, setCurrency] = useState('AED');
  const { t, isRTL, language } = useLanguage();

  const spotUsdPerOz = metal === 'gold' ? INITIAL_PRICES.gold.priceUsdPerOz : INITIAL_PRICES.silver.priceUsdPerOz;
  const spotUsdPerGram = spotUsdPerOz / GRAMS_PER_TROY_OZ;

  const unitObj = WEIGHT_UNITS.find(u => u.id === unit) || WEIGHT_UNITS[0];
  const grossWeightInGrams = Number(weight || 0) * unitObj.toGrams;

  const karatObj = KARAT_FACTORS.find(k => k.karat === selectedKarat) || KARAT_FACTORS[0];
  const purityFactor = metal === 'gold' ? karatObj.factor : 0.999;

  const pureMetalGrams = grossWeightInGrams * purityFactor;
  const grossValueUsd = pureMetalGrams * spotUsdPerGram;
  const tollingChargeUsd = grossValueUsd * (tollingFeePercent / 100);
  const netValueUsd = grossValueUsd - tollingChargeUsd;

  const rate = currency === 'AED' ? USD_TO_AED : 1;
  const prefix = currency === 'AED' ? (language === 'ar' ? 'د.إ ' : 'AED ') : '$ ';

  const grossValDisplay = (grossValueUsd * rate).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const tollingDisplay = (tollingChargeUsd * rate).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const netValDisplay = (netValueUsd * rate).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const spotGramDisplay = (spotUsdPerGram * rate).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div className="card scrap-calc-card">
      
      {/* Title & Currency Switcher */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.8rem', flexWrap: 'wrap', gap: '1rem', borderBottom: '1px solid var(--corp-border)', paddingBottom: '1.2rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Calculator size={20} style={{ color: 'var(--corp-navy-primary)' }} />
            <h3 style={{ fontSize: '1.3rem', color: 'var(--corp-text-primary)', margin: 0 }}>
              {t('calc.title')}
            </h3>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--corp-text-muted)', margin: '4px 0 0' }}>
            {t('calc.lead')}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '4px', background: 'var(--corp-canvas-elevated)', padding: '3px', borderRadius: '4px', border: '1px solid var(--corp-border)' }}>
          <button
            onClick={() => setCurrency('AED')}
            style={{
              padding: '0.3rem 0.8rem',
              borderRadius: '3px',
              fontSize: '0.75rem',
              fontWeight: 600,
              background: currency === 'AED' ? 'var(--corp-navy-primary)' : 'transparent',
              color: currency === 'AED' ? '#FFFFFF' : 'var(--corp-text-secondary)',
              cursor: 'pointer'
            }}
          >
            AED (د.إ)
          </button>
          <button
            onClick={() => setCurrency('USD')}
            style={{
              padding: '0.3rem 0.8rem',
              borderRadius: '3px',
              fontSize: '0.75rem',
              fontWeight: 600,
              background: currency === 'USD' ? 'var(--corp-navy-primary)' : 'transparent',
              color: currency === 'USD' ? '#FFFFFF' : 'var(--corp-text-secondary)',
              cursor: 'pointer'
            }}
          >
            USD ($)
          </button>
        </div>
      </div>

      {/* Main Calculator Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
        
        {/* Left Column: Input Parameters */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          
          {/* Metal Type */}
          <div className="form-group">
            <label>{t('calc.metalType', 'Precious Metal Type')}</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
              <button
                type="button"
                onClick={() => setMetal('gold')}
                style={{
                  padding: '0.65rem',
                  borderRadius: '4px',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  border: metal === 'gold' ? '2px solid var(--corp-navy-primary)' : '1px solid var(--corp-border-strong)',
                  background: metal === 'gold' ? 'var(--corp-canvas-warm)' : '#FFFFFF',
                  color: 'var(--corp-text-primary)'
                }}
              >
                {t('calc.gold')}
              </button>
              <button
                type="button"
                onClick={() => setMetal('silver')}
                style={{
                  padding: '0.65rem',
                  borderRadius: '4px',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  border: metal === 'silver' ? '2px solid var(--corp-navy-primary)' : '1px solid var(--corp-border-strong)',
                  background: metal === 'silver' ? 'var(--corp-canvas-warm)' : '#FFFFFF',
                  color: 'var(--corp-text-primary)'
                }}
              >
                {t('calc.silver')}
              </button>
            </div>
          </div>

          {/* Weight & Unit Input */}
          <div className="form-group">
            <label>{t('calc.grossWeight')}</label>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '0.5rem' }}>
              <input
                type="number"
                min="0.1"
                step="any"
                value={weight}
                onChange={(e) => setWeight(Math.max(0, parseFloat(e.target.value) || 0))}
                style={{ fontWeight: 600, fontSize: '1rem' }}
                placeholder="Weight"
              />
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                style={{ fontWeight: 500, color: '#0F172A', background: '#FFFFFF' }}
              >
                {WEIGHT_UNITS.map(u => (
                  <option key={u.id} value={u.id} style={{ color: '#0F172A', background: '#FFFFFF' }}>
                    {u.label || u.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Karat / Purity Selector (if gold) */}
          {metal === 'gold' ? (
            <div className="form-group">
              <label>{t('calc.purityLabel')}</label>
              <select
                value={selectedKarat}
                onChange={(e) => setSelectedKarat(parseFloat(e.target.value))}
                style={{ fontWeight: 500 }}
              >
                {KARAT_FACTORS.map(k => (
                  <option key={k.karat} value={k.karat}>
                    {k.label} ({k.purityPercent}% Pure Au)
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <div className="form-group">
              <label>{t('calc.purityLabel')}</label>
              <input
                type="text"
                disabled
                value={t('calc.silverStandard', '999.0 Sterling / Industrial Silver Standard')}
                style={{ background: 'var(--corp-canvas-warm)', color: 'var(--corp-text-muted)' }}
              />
            </div>
          )}

          {/* Tolling / Refining Fee */}
          <div className="form-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label>{t('calc.refiningCharges')}</label>
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--corp-navy-primary)', fontFamily: 'var(--font-mono)' }}>
                {tollingFeePercent.toFixed(1)}%
              </span>
            </div>
            <input
              type="range"
              min="0.2"
              max="3.0"
              step="0.1"
              value={tollingFeePercent}
              onChange={(e) => setTollingFeePercent(parseFloat(e.target.value))}
              style={{ padding: 0 }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--corp-text-muted)' }}>
              <span>0.2%</span>
              <span>1.0%</span>
              <span>3.0%</span>
            </div>
          </div>

        </div>

        {/* Right Column: Settlement Summary */}
        <div style={{
          background: 'var(--corp-canvas-warm)',
          border: '1px solid var(--corp-border)',
          borderRadius: '8px',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}>
          <div>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--corp-navy-primary)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1rem' }}>
              {t('calc.title')}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.88rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--corp-border)', paddingBottom: '0.5rem' }}>
                <span style={{ color: 'var(--corp-text-muted)' }}>{t('calc.fineWeightCalculated')}:</span>
                <span style={{ fontWeight: 700, fontFamily: 'var(--font-mono)', color: 'var(--corp-text-primary)' }}>
                  {pureMetalGrams.toFixed(2)} g
                </span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--corp-border)', paddingBottom: '0.5rem' }}>
                <span style={{ color: 'var(--corp-text-muted)' }}>{t('ticker.spotGold')} / {t('calc.weightUnit')}:</span>
                <span style={{ fontWeight: 600, fontFamily: 'var(--font-mono)', color: 'var(--corp-text-primary)' }}>
                  {prefix}{spotGramDisplay}/g
                </span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--corp-border)', paddingBottom: '0.5rem' }}>
                <span style={{ color: 'var(--corp-text-muted)' }}>{t('calc.grossValuation')}:</span>
                <span style={{ fontWeight: 600, fontFamily: 'var(--font-mono)', color: 'var(--corp-text-primary)' }}>
                  {prefix}{grossValDisplay}
                </span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--corp-border)', paddingBottom: '0.5rem' }}>
                <span style={{ color: 'var(--corp-text-muted)' }}>{t('calc.refiningCharges')} ({tollingFeePercent}%):</span>
                <span style={{ fontWeight: 600, fontFamily: 'var(--font-mono)', color: '#B91C1C' }}>
                  - {prefix}{tollingDisplay}
                </span>
              </div>
            </div>

            {/* Net Estimated Payout */}
            <div style={{ marginTop: '1.4rem', background: '#FFFFFF', border: '1px solid var(--corp-border-strong)', borderRadius: '6px', padding: '1.2rem', textAlign: 'center' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--corp-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                {t('calc.netPayout')}
              </div>
              <div style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)', fontWeight: 800, color: 'var(--corp-navy-primary)', fontFamily: 'var(--font-mono)', margin: '4px 0' }}>
                {prefix}{netValDisplay}
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--corp-text-muted)' }}>
                {t('calc.disclaimer')}
              </div>
            </div>
          </div>

          <div style={{ marginTop: '1.5rem' }}>
            <button
              onClick={() => onBookIntake && onBookIntake({
                metal,
                weight: `${weight} ${unit}`,
                purity: `${selectedKarat}K`,
                estimatedValue: `${prefix}${netValDisplay}`
              })}
              className="btn btn-primary"
              style={{ width: '100%', padding: '0.85rem' }}
            >
              <span>{t('calc.requestSettlementBtn')}</span>
              <ArrowRight size={15} className={isRTL ? 'rtl-flip' : ''} />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
