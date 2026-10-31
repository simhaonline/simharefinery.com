export const ACCREDITATIONS = [
  {
    code: 'UAE-GD',
    name: 'UAE Good Delivery & Responsible Sourcing Standard',
    issuedBy: 'UAE Ministry of Economy & Precious Metals Delivery Committee',
    scope: 'Accredited Member & Certified Industrial Refiner under the UAE Good Delivery and Responsible Sourcing Standard for Precious Metals.',
    status: 'Active & Verified',
    validThrough: '2027',
    certNumber: 'UAE-GD-REF-2024-8849',
    category: 'Regulatory'
  },
  {
    code: 'ISO 17025',
    name: 'General Requirements for the Competence of Testing and Calibration Laboratories',
    issuedBy: 'Emirates International Accreditation Centre (EIAC)',
    scope: 'Fire Assay (Cupellation ISO 11426), ICP-OES elemental analysis, and optical emission spectroscopy.',
    status: 'Accredited Testing Facility',
    validThrough: '2026',
    certNumber: 'EIAC-LAB-2023-019',
    category: 'Laboratory Quality'
  },
  {
    code: 'ISO 9001:2015',
    name: 'Quality Management Systems',
    issuedBy: 'Bureau Veritas UAE',
    scope: 'Refining, smelting, assaying, minting, and international bullion trading of gold and silver.',
    status: 'Certified Quality Standard',
    validThrough: '2026',
    certNumber: 'BV-QMS-AE-9921',
    category: 'Operational Management'
  },
  {
    code: 'ISO 14001:2015',
    name: 'Environmental Management Systems',
    issuedBy: 'Bureau Veritas UAE',
    scope: 'Closed-loop hydrometallurgical circuits, zero industrial wastewater discharge, scrubbed emissions.',
    status: 'Certified Green Facility',
    validThrough: '2026',
    certNumber: 'BV-EMS-AE-8842',
    category: 'Environmental'
  },
  {
    code: 'ISO 45001:2018',
    name: 'Occupational Health and Safety Management',
    issuedBy: 'Bureau Veritas UAE',
    scope: 'Furnace operations, high-temperature metallurgy, pressurized gas handling, chemical safety.',
    status: 'Certified Safe Operations',
    validThrough: '2026',
    certNumber: 'BV-OHS-AE-4102',
    category: 'Safety'
  },
  {
    code: 'OECD 5-STEP',
    name: 'OECD Due Diligence Guidance Alignment',
    issuedBy: 'Independent Third-Party Audit (Big Four)',
    scope: 'Conflict-Free Minerals, CAHRAs Supply Chain Due Diligence, and human rights risk management.',
    status: 'Fully Conforming Tier 1',
    validThrough: '2025 Annual Review',
    certNumber: 'OECD-DD-2024-003',
    category: 'Ethics & Sourcing'
  }
];

export const POLICY_DOCUMENTS = [
  {
    id: 'responsible-sourcing-policy',
    title: 'Responsible Sourcing Policy for Gold & Silver',
    pages: '14 Pages',
    version: 'Version 4.2 (Jan 2025)',
    fileSize: '1.8 MB',
    fileUrl: '/documents/responsible-sourcing-policy.pdf',
    fileName: 'responsible-sourcing-policy.pdf',
    summary: 'Comprehensive supply chain policy adhering strictly to OECD Annex II risks, UAE Responsible Sourcing Guidance for Gold, and UAE Federal Law No. (20) of 2018.'
  },
  {
    id: 'aml-cft-policy',
    title: 'Anti-Money Laundering & Counter-Terrorism Financing Policy',
    pages: '22 Pages',
    version: 'Version 5.0 (Nov 2024)',
    fileSize: '2.4 MB',
    fileUrl: '/documents/aml-cft-policy.pdf',
    fileName: 'aml-cft-policy.pdf',
    summary: 'Institutional framework for Ultimate Beneficial Ownership (UBO) verification, PEP screening, goAML transaction reporting, and source of wealth validation.'
  },
  {
    id: 'conflict-free-statement',
    title: 'Conflict-Free Minerals Sourcing Statement',
    pages: '8 Pages',
    version: 'Version 3.1 (2024)',
    fileSize: '950 KB',
    fileUrl: '/documents/conflict-free-statement.pdf',
    fileName: 'conflict-free-statement.pdf',
    summary: 'Explicit declaration confirming zero intake of precious metals originating from conflict-affected or high-risk areas (CAHRAs) or armed group financing.'
  },
  {
    id: 'annual-compliance-report-2024',
    title: 'Annual Independent Sourcing & Compliance Audit Report 2024',
    pages: '36 Pages',
    version: 'Independent Assurance Report',
    fileSize: '4.2 MB',
    fileUrl: '/documents/annual-compliance-report-2024.pdf',
    fileName: 'annual-compliance-report-2024.pdf',
    summary: 'Full independent assurance audit conducted by an authorized international audit firm confirming 100% compliance across all inbound doré and scrap lots.'
  }
];

export const OECD_STEPS = [
  {
    step: '1',
    title: 'Establish Strong Company Management Systems',
    desc: 'Senior compliance committee oversight, designated Compliance Officer, continuous staff training, and secure digital record retention for 5+ years.'
  },
  {
    step: '2',
    title: 'Identify and Assess Supply Chain Risks',
    desc: 'Exhaustive Know-Your-Customer (KYC) onboarding, mine-site origin tracing for doré, and red-flag screening against World Bank and UN sanction lists.'
  },
  {
    step: '3',
    title: 'Design and Implement a Strategy to Respond to Risks',
    desc: 'Immediate suspension or termination of business relationships upon detection of high-risk indicators or inability to verify mine of origin.'
  },
  {
    step: '4',
    title: 'Arrange Independent Third-Party Assurance',
    desc: 'Annual external audits conducted by UAE accredited international audit firms with full sample review of supply chain dossiers and customs records.'
  },
  {
    step: '5',
    title: 'Report Publicly on Supply Chain Due Diligence',
    desc: 'Full transparency through annual public compliance reports summarizing risk assessments, audit conclusions, and corrective actions taken.'
  }
];
