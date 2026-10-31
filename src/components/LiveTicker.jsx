import React, { useState, useEffect } from 'react';
import { INITIAL_PRICES, USD_TO_AED, GRAMS_PER_TROY_OZ } from '../data/metalsData';
import { useLanguage } from '../context/LanguageContext';
import { ArrowUpRight, ArrowDownRight, RefreshCw, Clock } from 'lucide-react';

export default function LiveTicker({ currency, onToggleCurrency }) {
  const [prices, setPrices] = useState(INITIAL_PRICES);
  const [lastTick, setLastTick] = useState(new Date());
  const { t, isRTL } = useLanguage();

  useEffect(() => {
    const timer = setInterval(() => {
      setPrices(prev => {
        const deltaGold = (Math.random() - 0.49) * 0.85;
        const deltaSilver = (Math.random() - 0.5) * 0.04;
        const deltaPlat = (Math.random() - 0.5) * 0.6;
        const deltaPall = (Math.random() - 0.5) * 0.75;

        return {
          gold: {
            ...prev.gold,
            priceUsdPerOz: Number((prev.gold.priceUsdPerOz + deltaGold).toFixed(2)),
            change24h: Number((prev.gold.change24h + deltaGold).toFixed(2))
          },
          silver: {
            ...prev.silver,
            priceUsdPerOz: Number((prev.silver.priceUsdPerOz + deltaSilver).toFixed(2)),
            change24h: Number((prev.silver.change24h + deltaSilver).toFixed(2))
          },
          platinum: {
            ...prev.platinum,
            priceUsdPerOz: Number((prev.platinum.priceUsdPerOz + deltaPlat).toFixed(2)),
            change24h: Number((prev.platinum.change24h + deltaPlat).toFixed(2))
          },
          palladium: {
            ...prev.palladium,
            priceUsdPerOz: Number((prev.palladium.priceUsdPerOz + deltaPall).toFixed(2)),
            change24h: Number((prev.palladium.change24h + deltaPall).toFixed(2))
          }
        };
      });
      setLastTick(new Date());
    }, 10000);

    return () => clearInterval(timer);
  }, []);

  const formatGram = (usdPerOz, karatFactor = 1.0) => {
    const rate = currency === 'AED' ? USD_TO_AED : 1;
    const usdPerGram = (usdPerOz / GRAMS_PER_TROY_OZ) * karatFactor;
    const val = usdPerGram * rate;
    const prefix = currency === 'AED' ? 'AED ' : '$';
    return `${prefix}${val.toFixed(2)}`;
  };

  const formatOz = (usdPerOz) => {
    const rate = currency === 'AED' ? USD_TO_AED : 1;
    const val = usdPerOz * rate;
    const prefix = currency === 'AED' ? 'AED ' : '$';
    return `${prefix}${val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  return (
    <div className="ticker-bar">
      
      {/* DESKTOP VIEW (> 640px) */}
      <div className="ticker-desktop container-wide" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', gap: '1rem' }}>
        
        {/* Market Strip */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1.25rem',
          overflowX: 'auto',
          scrollbarWidth: 'none',
          whiteSpace: 'nowrap',
          flex: 1,
          minWidth: 0
        }}>
          
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            whiteSpace: 'nowrap',
            borderInlineEnd: '1px solid var(--corp-border)',
            paddingInlineEnd: '1rem',
            flexShrink: 0
          }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#15803D', display: 'inline-block' }} />
            <span style={{ color: 'var(--corp-navy-primary)', fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.04em' }}>
              {t('ticker.dubaiFixing')}
            </span>
          </div>

          {/* 24K Gold per gram */}
          <div className="ticker-item">
            <span className="metal-name">{t('ticker.gold24k')}:</span>
            <span className="metal-price">{formatGram(prices.gold.priceUsdPerOz, 1.0)}{t('ticker.perGram')}</span>
            <span className={`metal-change ${prices.gold.change24h >= 0 ? 'up' : 'down'}`}>
              {prices.gold.change24h >= 0 ? <ArrowUpRight size={10} className={isRTL ? 'rtl-flip' : ''} /> : <ArrowDownRight size={10} className={isRTL ? 'rtl-flip' : ''} />}
              {prices.gold.changePercent}%
            </span>
          </div>

          {/* 22K Gold per gram */}
          <div className="ticker-item">
            <span className="metal-name">{t('ticker.gold22k')}:</span>
            <span className="metal-price">{formatGram(prices.gold.priceUsdPerOz, 22 / 24)}{t('ticker.perGram')}</span>
          </div>

          {/* Spot Gold / Oz */}
          <div className="ticker-item">
            <span className="metal-name">{t('ticker.spotGold')}:</span>
            <span className="metal-price">{formatOz(prices.gold.priceUsdPerOz)}{t('ticker.perOz')}</span>
          </div>

          {/* Spot Silver / Oz */}
          <div className="ticker-item">
            <span className="metal-name">{t('ticker.spotSilver')}:</span>
            <span className="metal-price">{formatOz(prices.silver.priceUsdPerOz)}{t('ticker.perOz')}</span>
            <span className={`metal-change ${prices.silver.change24h >= 0 ? 'up' : 'down'}`}>
              {prices.silver.change24h >= 0 ? <ArrowUpRight size={10} className={isRTL ? 'rtl-flip' : ''} /> : <ArrowDownRight size={10} className={isRTL ? 'rtl-flip' : ''} />}
              {prices.silver.changePercent}%
            </span>
          </div>

          {/* Platinum */}
          <div className="ticker-item">
            <span className="metal-name">{t('ticker.spotPlatinum')}:</span>
            <span className="metal-price">{formatOz(prices.platinum.priceUsdPerOz)}{t('ticker.perOz')}</span>
          </div>

        </div>

        {/* Currency Switch & Timestamp */}
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', flexShrink: 0, whiteSpace: 'nowrap' }}>
          <button
            onClick={onToggleCurrency}
            style={{
              padding: '0.2rem 0.5rem',
              fontSize: '0.7rem',
              fontFamily: 'var(--font-mono)',
              fontWeight: 600,
              background: '#FFFFFF',
              border: '1px solid var(--corp-border-strong)',
              borderRadius: '3px',
              color: 'var(--corp-navy-primary)',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              whiteSpace: 'nowrap'
            }}
            title="Toggle Currency"
          >
            <span>{currency}</span>
            <RefreshCw size={9} style={{ color: 'var(--corp-text-muted)' }} />
          </button>

          <span style={{ color: 'var(--corp-text-muted)', fontSize: '0.7rem', display: 'inline-flex', alignItems: 'center', gap: '4px', whiteSpace: 'nowrap' }}>
            <Clock size={10} />
            <span>LOCO DUBAI</span>
          </span>
        </div>

      </div>

      {/* MOBILE HIGH-DENSITY VIEW (<= 640px) */}
      <div className="ticker-mobile container" style={{ width: '100%', padding: '0 0.85rem' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.5rem',
          width: '100%'
        }}>
          
          {/* Dubai Gold 24K Live Spotlight */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', minWidth: 0, overflow: 'hidden' }}>
            <span style={{
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              background: '#15803D',
              display: 'inline-block',
              boxShadow: '0 0 0 2px rgba(21, 128, 61, 0.25)',
              flexShrink: 0
            }} />
            
            <span style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              color: 'var(--corp-navy-primary)',
              fontFamily: 'var(--font-mono)',
              letterSpacing: '0.02em',
              flexShrink: 0
            }}>
              24K:
            </span>

            <span style={{
              fontSize: '0.84rem',
              fontWeight: 800,
              color: 'var(--corp-navy-primary)',
              fontFamily: 'var(--font-mono)',
              whiteSpace: 'nowrap'
            }}>
              {formatGram(prices.gold.priceUsdPerOz, 1.0)}/g
            </span>

            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              fontSize: '0.7rem',
              fontWeight: 700,
              fontFamily: 'var(--font-mono)',
              color: prices.gold.change24h >= 0 ? '#166534' : '#991B1B',
              background: prices.gold.change24h >= 0 ? 'rgba(22, 101, 52, 0.12)' : 'rgba(153, 27, 27, 0.12)',
              padding: '1px 4px',
              borderRadius: '3px',
              flexShrink: 0
            }}>
              {prices.gold.change24h >= 0 ? '+' : ''}{prices.gold.changePercent}%
            </span>
          </div>

          {/* Quick Currency Switch & Secondary Price */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
            <span style={{ fontSize: '0.7rem', color: 'var(--corp-text-muted)', fontFamily: 'var(--font-mono)' }}>
              XAG: {formatOz(prices.silver.priceUsdPerOz).replace(/[A-Z$ ]/g, '')}
            </span>

            <button
              onClick={onToggleCurrency}
              style={{
                padding: '0.2rem 0.45rem',
                fontSize: '0.68rem',
                fontFamily: 'var(--font-mono)',
                fontWeight: 700,
                background: 'var(--corp-canvas-warm)',
                border: '1px solid var(--corp-border-strong)',
                borderRadius: '4px',
                color: 'var(--corp-navy-primary)',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '3px'
              }}
              title="Toggle AED / USD"
            >
              <span>{currency}</span>
              <RefreshCw size={8} color="var(--corp-text-muted)" />
            </button>
          </div>

        </div>
      </div>

      <style>{`
        .ticker-desktop { display: flex !important; }
        .ticker-mobile { display: none !important; }

        @media (max-width: 640px) {
          .ticker-desktop { display: none !important; }
          .ticker-mobile { display: block !important; }
          .ticker-bar {
            padding: 0.35rem 0;
            min-height: 34px;
            background: #FAFAFA;
            border-bottom: 1px solid var(--corp-border);
          }
        }
      `}</style>
    </div>
  );
}
