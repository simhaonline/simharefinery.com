// Metals spot pricing and conversion data for Simha Refinery
export const INITIAL_PRICES = {
  gold: {
    symbol: 'XAU',
    name: 'Gold (999.9)',
    nameAr: 'ذهب عيار 24',
    priceUsdPerOz: 2648.50,
    change24h: +14.20,
    changePercent: +0.54,
    high24h: 2656.80,
    low24h: 2632.10,
    purity: '999.9 Fineness'
  },
  silver: {
    symbol: 'XAG',
    name: 'Silver (999.0)',
    nameAr: 'فضة نقية',
    priceUsdPerOz: 31.85,
    change24h: -0.18,
    changePercent: -0.56,
    high24h: 32.20,
    low24h: 31.40,
    purity: '999.0 Fineness'
  },
  platinum: {
    symbol: 'XPT',
    name: 'Platinum (999.5)',
    nameAr: 'بلاتين',
    priceUsdPerOz: 988.40,
    change24h: +8.90,
    changePercent: +0.91,
    high24h: 994.00,
    low24h: 978.50,
    purity: '999.5 Fineness'
  },
  palladium: {
    symbol: 'XPD',
    name: 'Palladium (999.5)',
    nameAr: 'بلاديوم',
    priceUsdPerOz: 1042.00,
    change24h: -4.30,
    changePercent: -0.41,
    high24h: 1055.00,
    low24h: 1038.00,
    purity: '999.5 Fineness'
  }
};

export const USD_TO_AED = 3.6725;
export const GRAMS_PER_TROY_OZ = 31.1034768;
export const GRAMS_PER_TOLA = 11.6638;

export const KARAT_FACTORS = [
  { karat: 24, label: '24K (999.9 Pure Investment Grade)', factor: 0.9999, description: 'Highest bullion purity, investment grade bars' },
  { karat: 22, label: '22K (916 Standard Middle East Jewellery)', factor: 0.9167, description: 'Traditional Gulf and South Asian sovereign jewelry' },
  { karat: 21, label: '21K (875 Gulf Regional Standard)', factor: 0.8750, description: 'Prevalent hallmark standard across the UAE & Saudi Arabia' },
  { karat: 18, label: '18K (750 High Jewellery Standard)', factor: 0.7500, description: 'Luxury European and gemstone-mounted jewelry' },
  { karat: 14, label: '14K (585 Commercial Alloy)', factor: 0.5850, description: 'Everyday commercial wear alloy' },
  { karat: 10, label: '10K (417 Minimum Fine Standard)', factor: 0.4170, description: 'Industrial and minimum acceptable gold alloy' },
  { karat: 9, label: '9K (375 UK/Commonwealth Standard)', factor: 0.3750, description: 'Entry-level alloy' }
];

export const WEIGHT_UNITS = [
  { id: 'grams', name: 'Grams (g)', label: 'Grams (g)', toGrams: 1 },
  { id: 'tola', name: 'Tola (TT)', label: 'Tola (TT)', toGrams: GRAMS_PER_TOLA },
  { id: 'oz', name: 'Troy Ounce (oz t)', label: 'Troy Ounce (oz t)', toGrams: GRAMS_PER_TROY_OZ },
  { id: 'kg', name: 'Kilograms (kg)', label: 'Kilograms (kg)', toGrams: 1000 }
];
