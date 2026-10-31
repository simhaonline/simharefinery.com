export const PROCESS_STAGES = [
  {
    step: '01',
    title: 'Intake, Weighing & Vacuum Sampling',
    subtitle: 'Security Custody & Initial Assay',
    tag: 'Stage 1 — Custody',
    desc: 'Material arrives under armored transit to our secure airlocked intake vault. Every lot is weighed on calibrated dual micro-balances to four decimal places in front of security cameras, then melted to extract homogenous vacuum pin-tube dip samples.',
    keyStats: [
      { label: 'Weighing Precision', value: '±0.001 g' },
      { label: 'Sample Analysis', value: 'Double Fire Assay + XRF' },
      { label: 'Timeframe', value: '2 Hours' }
    ],
    technicalDetail: 'Samples are divided into three portions: client witness, referee sample, and laboratory test sample per ISO 11426 procedures.',
    temperature: 'Amb. / 22°C'
  },
  {
    step: '02',
    title: 'Induction Melting & Slag Fluxing',
    subtitle: 'High-Frequency Homogenization',
    tag: 'Stage 2 — Thermal',
    desc: 'Unrefined scrap and mining doré enter high-frequency induction furnaces operating under an inert argon shroud. Electromagnetic stirring forces uniform alloy blending, while specialized borax fluxes bind base metal oxides into removable dross.',
    keyStats: [
      { label: 'Furnace Temp', value: '1,250°C – 1,450°C' },
      { label: 'Atmosphere', value: 'Inert Argon Shroud' },
      { label: 'Melt Loss Target', value: '< 0.05%' }
    ],
    technicalDetail: 'Eliminates base metal segregation and prepares standardized anodes or chlorinated feedstock for high-throughput chemical dissolution.',
    temperature: '1,350°C'
  },
  {
    step: '03',
    title: 'Chemical & Electrolytic Refining',
    subtitle: 'Ultra-Pure Separation Circuits',
    tag: 'Stage 3 — Chemical',
    desc: 'Gold is processed through our high-efficiency hydrometallurgical aqua regia circuit, precipitating pure 999.9 gold sponge. Silver is routed to Moebius electrolytic cells where pure silver crystals form on titanium cathodes under constant current density.',
    keyStats: [
      { label: 'Achieved Purity', value: '999.9 Fineness' },
      { label: 'Recovery Rate', value: '99.98%' },
      { label: 'Wastewater Discharge', value: '0% (Closed Loop)' }
    ],
    technicalDetail: 'Base metals, platinum-group residues, and companion elements are systematically separated into discrete collection scrubbers.',
    temperature: '85°C – 105°C'
  },
  {
    step: '04',
    title: 'Vacuum Induction Casting & Annealing',
    subtitle: 'Poured Ingot Solidification',
    tag: 'Stage 4 — Casting',
    desc: 'Refined sponge is melted in high-purity graphite crucibles and poured into precision preheated molds. Controlled directional solidification yields smooth, mirror-sheen surfaces with zero cooling cavities, pipe shrinkage, or surface porosity.',
    keyStats: [
      { label: 'Molding Vacuum', value: '0.05 mbar' },
      { label: 'Cooling Curve', value: 'Directional Cryo-Controlled' },
      { label: 'Surface Finish', value: 'Mirror Polish / Satin Field' }
    ],
    technicalDetail: 'Cast bars feature distinctive classic cooling ripples; minted blanks are cold-rolled into mirror strip before punch blanking.',
    temperature: '1,100°C'
  },
  {
    step: '05',
    title: 'Hallmarking, CertiCard & Serial Registry',
    subtitle: 'Tamper-Evident Security Delivery',
    tag: 'Stage 5 — Security',
    desc: 'Each bar receives our deep laser-annealed Simha Lion crest, weight, 999.9 hallmark, and unique alphanumeric serial. Bars are packaged into tamper-evident CertiCards with UV security fibers, and the serial hash is permanently logged to the official Dubai metallurgical verification registry.',
    keyStats: [
      { label: 'Engraving Depth', value: '180 Microns' },
      { label: 'Anti-Counterfeit', value: 'UV Fibers + Hologram' },
      { label: 'Traceability', value: 'Instant Digital COA Lookup' }
    ],
    technicalDetail: 'Any attempt to open or heat the blister packaging causes irreversible physical delamination and visual pattern breakage.',
    temperature: 'Amb. / 22°C'
  }
];
