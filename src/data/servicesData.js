export const SERVICES = [
  {
    id: 'gold-refining',
    title: 'Gold Refining (999.9)',
    category: 'Primary Refining',
    shortDesc: 'State-of-the-art chemical and electrolytic refining yielding 999.9 parts per thousand fine gold.',
    fullDesc: 'Simha Refinery deploys high-purity chemical chlorination and advanced hydrometallurgical aqua regia circuits to process dore bars, old jewellery, and industrial alloys into ultra-pure 999.9 investment-grade gold.',
    icon: 'Flame',
    turnaround: '24 – 48 Hours',
    capacity: '200 kg capacity',
    minLotSize: '500 grams',
    outputPurity: '999.9 / 999.5 Fineness',
    inputsAccepted: [
      'Mining Doré bars (unrefined doré)',
      'Scrap & post-consumer jewellery (9K - 22K)',
      'Dental alloys & jewellers sweepings',
      'Industrial gold residue'
    ],
    deliverables: [
      '1 Kilogram 999.9 Investment Cast Bars',
      '100g / 50g Minted Security Bars',
      '999.9 Pure Gold Granules / Grains',
      'Official Assayer Certificate with QR traceability'
    ],
    features: [
      'Zero-tolerance chemical recovery monitoring',
      'Double fire assay verification on every batch',
      'Secure custodial armored transit across Dubai & UAE'
    ]
  },
  {
    id: 'silver-refining',
    title: 'Silver Refining (999.0)',
    category: 'Primary Refining',
    shortDesc: 'High-throughput Moebius electrolytic cells delivering 999.0 and 999.9 pure silver ingots.',
    fullDesc: 'Utilizing electrolytic Moebius cell technology, we separate impurities and companion base metals to produce premium fine silver granules and 1kg / 1,000oz Good Delivery format bullion bars.',
    icon: 'Layers',
    turnaround: '48 – 72 Hours',
    capacity: '5,000 kg / week',
    minLotSize: '5 kg',
    outputPurity: '999.0 / 999.9 Fineness',
    inputsAccepted: [
      'Silver doré & high-grade silver scrap',
      'Sterling silver 925 flatware & jewellery',
      'Photographic, solar, and industrial silver paste',
      'Industrial electrical contact contacts'
    ],
    deliverables: [
      '1 kg Fine Silver Cast Bars',
      '1,000 oz Institutional Silver Ingots',
      'Fine Silver Casting Granules (Shot)',
      'Custom Minted Silver Medallions'
    ],
    features: [
      'High-current Moebius electro-refining cells',
      'Spectrometric purity validation',
      'Environmental closed-loop acid neutralisation'
    ]
  },
  {
    id: 'fire-assay-lab',
    title: 'Fire Assay & Laboratory Testing',
    category: 'Analytical Services',
    shortDesc: 'ISO 17025 compliant cupellation fire assay, ICP-OES elemental analysis, and optical spectrometry.',
    fullDesc: 'The gold standard in precious metals testing. Our dedicated analytical laboratory utilizes cupellation according to ISO 11426, backed by high-resolution ICP-OES and calibrated XRF instrumentation.',
    icon: 'Microscope',
    turnaround: 'Same-Day (4 to 6 Hours)',
    capacity: '300 assays / day',
    minLotSize: 'No minimum',
    outputPurity: 'Accuracy to ±0.01‰',
    inputsAccepted: [
      'Melt dip samples & vacuum pin tubes',
      'Drillings & shavings from raw bars',
      'Finished bullion products',
      'Electrolytic and chemical slimes'
    ],
    deliverables: [
      'Notarized Certificate of Assay (COA)',
      'Trace element impurity breakdown report',
      'Digital blockchain-verifiable test record',
      'Official certified weight-and-fineness slip'
    ],
    features: [
      'Classic cupellation furnaces at 1100°C',
      'High-precision microbalances (0.0001 mg)',
      'Dual independent assayer sign-off'
    ]
  },
  {
    id: 'smelting-melting',
    title: 'Induction Smelting & Homogenization',
    category: 'Melt Operations',
    shortDesc: 'Controlled atmosphere induction melting ensuring complete alloy homogeneity and zero metal loss.',
    fullDesc: 'Equipped with medium and high-frequency induction furnaces operating up to 1450°C. We convert heterogenous raw scrap and doré into uniform bars ready for precise pin-tube sampling and assaying.',
    icon: 'Zap',
    turnaround: '2 – 4 Hours',
    capacity: '3,000 kg / day',
    minLotSize: '1 kg',
    outputPurity: 'Homogeneous composite melt',
    inputsAccepted: [
      'Raw unrefined scrap lots',
      'Mixed karat jewellery collections',
      'Rough doré and alluvial grains',
      'Manufacturing trim and sprues'
    ],
    deliverables: [
      'Homogeneous melt bars with sample pins',
      'Weight certificate with net melt loss report',
      'Spectrometer dip confirmation'
    ],
    features: [
      'Inert gas shroud option to prevent oxidation',
      'High-velocity electromagnetic induction stirring',
      'Spectrographic verification before pouring'
    ]
  },
  {
    id: 'minting-die-making',
    title: 'Precision Minting & Die Making',
    category: 'Value-Added Fabrication',
    shortDesc: 'Custom coin striking, minted security ingots, micro-engraving, and holographic tamper packaging.',
    fullDesc: 'Our minting division engineers bespoke coin blanks, proof-finish medallions, and certicard-packaged minted bars. We house in-house CNC die-cutting and high-tonnage hydraulic coining presses.',
    icon: 'Coins',
    turnaround: '5 – 10 Business Days',
    capacity: '50,000 units / month',
    minLotSize: '100 units',
    outputPurity: '999.9 Gold / 999.0 Silver',
    inputsAccepted: [
      'Refined bullion feedstock',
      'Custom corporate client metal allocations'
    ],
    deliverables: [
      'Investment Minted Bars (1g to 100g)',
      'Commemorative Corporate Gold/Silver Coins',
      'Anti-counterfeit blister pack CertiCards',
      'Custom serialisation & QR hallmark'
    ],
    features: [
      'Proof quality mirror backgrounds & frosted reliefs',
      'Laser-etched micro security marks',
      'Serialised tamper-evident packaging'
    ]
  },
  {
    id: 'gemstone-separation',
    title: 'Diamond & Gemstone Separation',
    category: 'Specialized Recovery',
    shortDesc: 'Gentle chemical dissolution that recovers 100% of diamonds and precious stones without thermal shock.',
    fullDesc: 'Specialized chemical digestion that completely frees diamonds, sapphires, rubies, and emeralds from intricate gold or platinum settings without chipping, etching, or heat damage.',
    icon: 'Gem',
    turnaround: '24 – 48 Hours',
    capacity: '200 kg jewelry / week',
    minLotSize: '250 grams jewellery',
    outputPurity: 'Zero gemstone degradation',
    inputsAccepted: [
      'Diamond-studded gold jewellery',
      'Pave and micro-set estate pieces',
      'Eternity bands and broken gem settings'
    ],
    deliverables: [
      'Cleaned, ultrasonically sorted gemstones by sieve size',
      'Refined gold credit value',
      'Detailed gemstone gross weight vs net metal certificate'
    ],
    features: [
      'Sub-boiling controlled chemical leaching',
      'No mechanical scraping or stone fracture risk',
      'Secure custodial weigh-in and weigh-out verification'
    ]
  },
  {
    id: 'bullion-trading',
    title: 'Institutional Bullion Trading & Hedging',
    category: 'Market Services',
    shortDesc: 'Physical bullion liquidity, spot execution, forward hedging, and vault depository transfers.',
    fullDesc: 'Direct access to physical wholesale precious metals markets. We offer institutional and trade clients competitive bid/ask spreads tied to real-time international benchmarks with instant Dubai physical handover.',
    icon: 'TrendingUp',
    turnaround: 'Instant / T+0 Settlement',
    capacity: 'Multimillion USD daily liquidity',
    minLotSize: '1 Kilogram',
    outputPurity: 'UAE / International Good Delivery standards',
    inputsAccepted: [
      'Bank-to-bank wire settlements',
      'Physical bullion swap',
      'Unrefined doré settlement'
    ],
    deliverables: [
      'Physical delivery at certified Dubai vault depositories',
      'Loco Dubai or Loco London settlement',
      'Armored transport coordination'
    ],
    features: [
      'Direct pricing off COMEX/LBMA real-time feeds',
      'Pre-settlement assay guarantees',
      'Full AML/CFT due diligence compliance'
    ]
  },
  {
    id: 'ewaste-scrap-recovery',
    title: 'E-Waste & Industrial Scrap Metallurgy',
    category: 'Sustainable Recovery',
    shortDesc: 'Sustainable hydrometallurgical extraction of gold, silver, and palladium from industrial feeds.',
    fullDesc: 'Pioneering circular economy refining in the UAE. We reclaim gold, silver, and platinum group metals from printed circuit boards (PCBs), telecom pins, spent catalysts, and plating baths with zero toxic open burning.',
    icon: 'Recycle',
    turnaround: '5 – 7 Business Days',
    capacity: '10 tonnes scrap / month',
    minLotSize: '50 kg industrial material',
    outputPurity: '999.5+ Recycled Metals',
    inputsAccepted: [
      'High-grade telecom & server PCBs',
      'Gold-plated contacts and connector pins',
      'Spent chemical plating solutions',
      'Automotive and industrial catalyst substrates'
    ],
    deliverables: [
      'Green Bullion Certificate (100% Recycled)',
      'Metal yield assay and accounting statement',
      'Environmental disposal compliance certification'
    ],
    features: [
      'Closed-circuit chemical leaching without cyanide gas',
      'Zero wastewater discharge system',
      'Carbon footprint offset audit documentation'
    ]
  }
];
