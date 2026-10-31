# Simha Precious Metals Refinery — Enterprise Backend Master Plan
**Architecture, Database Schemas, UAE Regulatory Compliance & 6-Month Phased Roadmap**

*Confidential Industrial Specification — Simha Precious Metals LLC, Dubai, United Arab Emirates*

---

## 1. Executive Summary & Core Architectural Philosophy

Industrial precious metals refineries (e.g., Emirates Gold, Valcambi, PAMP, Argor-Heraeus) do not run on generic off-the-shelf business software. Generic ERPs and CRMs assume $1\text{ purchased unit} = 1\text{ sold unit}$. In precious metals:
1. **Dual-Unit High-Precision Accounting**: Every physical item simultaneously possesses a **Gross Mass** (scale reading in grams down to $0.001\text{ g}$) and a **Fine Metal Content** (determined by ISO 17025 fire assay purity down to $0.01‰$). Balance sheets reconcile in both legal currency (AED / USD) and pure fine grams ($999.9\text{ Au}$, $999.0\text{ Ag}$).
2. **Volatile Market Exposure**: Unhedged gold inventory poses massive capital risk across 24–72 hour refining cycles.
3. **Strict UAE Regulatory Mandates**: Operating in Dubai requires compliance with:
   - **Cabinet Decision No. 127 of 2024 & FTA VATP043**: Mandatory B2B Reverse Charge Mechanism (RCM) on precious metals.
   - **UAE Ministry of Economy (MoEc)**: AML/CFT statutory reporting for Dealers in Precious Metals and Stones (DPMS) and FIU **goAML** integration.
   - **UAE Federal Decree-Law No. 33 of 2021 (Labor Law)**: Central Bank **Wages Protection System (WPS)** `.SIF` payroll generation and End of Service Gratuity (EOSG) formulas.
   - **DMCC & UAE Good Delivery (UGD) Standard**: Aligned with the OECD 5-Step Due Diligence Framework for Conflict-Free Gold.

---

## 2. High-Level System Topology

```mermaid
graph TD
    Client[Institutional & Wholesale Clients] --> Gateway[API Gateway / TLS 1.3 / JWT Auth / RBAC]
    Staff[Refinery Floor & Lab Operators] --> Gateway
    
    subgraph Core Services Layer
        Gateway --> ERP[1. Metallurgical ERP & Lot Lifecycle]
        Gateway --> CRM[2. Institutional B2B CRM & AML]
        Gateway --> HRMS[3. Custom UAE HRMS & Workforce Engine]
        Gateway --> DMS[4. S3 Lot & Personnel Document Vault]
        Gateway --> Billing[5. Dual-Unit Metal & Cash Billing]
        Gateway --> BI[6. Executive BI & Yield Analytics]
    end

    subgraph Persistence & Infrastructure
        ERP & CRM & HRMS & Billing --> Postgres[(PostgreSQL 16 Primary Cluster)]
        DMS --> MinIO[(Encrypted S3 Object Store - MinIO)]
        Gateway --> Redis[(Redis: Locks, Sessions, Rate Limits)]
        ERP --> Timescale[(TimescaleDB: Furnace Telemetry)]
    end

    subgraph Factory Floor & External Integrations
        ERP --> Scales[IoT Precision Balances - Mettler Toledo RS232]
        HRMS --> Biometrics[Airlock Biometric Clocks - ZKTeco / Suprema]
        HRMS --> UAE_WPS[Central Bank WPS SIF Generator]
        CRM --> goAML[UAE FIU goAML XML Engine]
        Billing --> FTA[UAE FTA Cabinet Decision 127 RCM Engine]
        Billing --> MarketFeeds[LBMA / DGCX Real-Time Spot Feeds]
    end
```

---

## 3. Module 1: Metallurgical ERP & Lot Lifecycle Engine

The core operational system governing physical precious metal transformation from intake to vault release.

```mermaid
sequenceDiagram
    autonumber
    actor Client as Consignment Partner
    participant Gate as Intake Airlock
    participant Melt as Induction Furnace
    participant Lab as ISO 17025 Assay Lab
    participant Refinery as Aqua Regia / Moebius
    participant Cast as Minting & Casting
    participant Vault as Depository Vault

    Client->>Gate: Armored Delivery (Brink's / Transguard)
    Gate->>Gate: Dual Gross Weighing & Tamper Seal Check
    Gate->>Melt: Consignment Assigned to Induction Crucible
    Melt->>Melt: Homogenization Melt & Pin Sample Drawn
    Melt->>Lab: Sealed Vacuum Pin Dispatch
    Lab->>Lab: Lead Cupellation Fire Assay (ISO 11426)
    Lab-->>Melt: Certified Fineness Sign-off (e.g. 885.40‰)
    Melt->>Refinery: Aqua Regia Chlorination / Moebius Parting
    Refinery->>Cast: 999.9 Fine Gold Crystals / 999.0 Silver Crystals
    Cast->>Cast: Pouring, Fiber Laser Annealing & Serial Stamp
    Cast->>Vault: Depository Vault Bay Allocation & QR Registration
```

### Core ERP Capabilities
1. **Lot Intake Management**:
   - Generates unique lot IDs: `SIM-BATCH-YYYY-XXXX`.
   - Dual-witness gross weighing with digital IoT scale integration (eliminating manual typing errors).
   - Sealed tamper bag barcode tracking.
2. **Homogenization & Sampling**:
   - Medium and high-frequency induction furnace heat tracking (up to $1450^\circ\text{C}$).
   - Pin tube sample serialization.
3. **Mass-Balance Yield & Shrinkage Reconciliation**:
   $$\text{Recovery Yield (\%)} = \frac{\text{Recovered Fine Metal Weight}}{\text{Assayed Intake Fine Metal Weight}} \times 100$$
   - Automatic calculation of melt loss, slag residue, crucible absorption, and floor sweepings.
   - **Automated Discrepancy Alert**: Triggers an internal audit if melt loss exceeds tolerances ($>0.15\%$ on scrap, $>0.05\%$ on pure bullion).
4. **Assay Laboratory LIMS (ISO/IEC 17025)**:
   - Double-blind cupellation testing protocol.
   - Microbalance digital data capture ($0.0001\text{ mg}$ precision).
   - Automated Certificate of Analysis (COA) PDF generation with assayer signature.
5. **Good Delivery Casting & Vault Depository**:
   - Sequential serial number generation conforming to UAE Good Delivery rules.
   - Vault depository bay/shelf allocation with dual-key authorization logs.

---

## 4. Module 2: Custom In-House UAE HRMS & Workforce Engine

A precious metals refinery workforce operates under strict security, hazardous materials oversight, and UAE legal mandates.

### A. Workforce Role Classifications
- **Executive & Board**: Strategy, sovereign trade corridors, institutional treasury.
- **Assay & Analytical Chemists**: Certified under ISO/IEC 17025 for cupellation fire assay, ICP-OES spectrometry, and XRF analysis.
- **Metallurgical Plant Operators**: Induction furnace melters, hydrometallurgical Aqua Regia technicians, Moebius electrolytic recovery operators.
- **Vault & Security Personnel**: Depository managers, dual-custody airlock operators, armored transit dispatchers.

### B. Refinery EHS Hazardous Exposure & Safety Compliance
- **Quarterly Blood-Lead Level Screenings**: Mandatory tracking for cupellation fire assay chemists handling lead oxide litharge.
- **Respiratory Medical Exams**: Annual pulmonary checkups for chemical parting technicians handling acid vapors.
- **Safety Certification Tracker**: Automated suspension of plant access in the ERP if an operator's hazardous chemical handling accreditation lapses.

### C. Shift Rostering & Biometric Airlock Security (4-Eyes Principle)
- **Three-Shift Operational Roster**:
  - Shift A (Morning / Induction Melting): `07:00 – 15:30 GST`.
  - Shift B (Evening / Chemical Refining): `15:00 – 23:30 GST`.
  - Shift C (Night Vault / Security Escort Guarding): `23:00 – 07:30 GST`.
- **4-Eyes Dual Authentication**:
  - Vault and furnace airlock doors will only release if biometric check-ins verify that both an authorized assayer and a vault manager are simultaneously present.
- **Airlock Biometric Clock Integration**: Real-time webhook listener connecting to ZKTeco / Suprema biometric devices.

### D. UAE Labor Law, Wages Protection System (WPS) & EOSG
- **WPS SIF Payroll Generation**:
  - Under UAE Central Bank regulations, all registered companies must disburse salaries via WPS.
  - The HRMS automatically generates the standardized `.SIF` (Salary Information File) standard required by UAE exchange houses:
    ```csv
    EDR,EmployeeLaborCard,BankRoutingCode,BankAccountIBAN,StartDate,EndDate,TotalDays,FixedPay,VariablePay,LeaveDays
    ```
- **Statutory End of Service Gratuity (EOSG)**:
  - Calculated according to **UAE Federal Decree-Law No. 33 of 2021**:
    $$\text{EOSG (First 5 Years)} = \frac{\text{Basic Salary}}{30} \times 21 \times \text{Years of Service}$$
    $$\text{EOSG (Years Exceeding 5)} = \frac{\text{Basic Salary}}{30} \times 30 \times (\text{Years of Service} - 5)$$
  - Pro-rata calculation down to the exact calendar day with unpaid leave deductions.

---

## 5. Module 3: Institutional B2B CRM & Compliance Engine

Precious metals refineries do not deal with retail consumer leads. The CRM is an **Institutional Counterparty Trust & Compliance Vault**.

1. **Counterparty Onboarding (DPMS Guidelines)**:
   - Corporate Trade License, Chamber of Commerce membership, Memorandum of Association (MOA).
   - Ultimate Beneficial Ownership (UBO $\ge 10\%$) passport & Emirates ID validation.
   - Sanctions & PEP screening (LSEG World-Check / ComplyAdvantage API integration).
2. **OECD Conflict-Free Gold Due Diligence**:
   - Origin documentation (mining concessions, artisanal vs. large-scale permits, export declarations).
   - Supply chain transit waybills confirming no sourcing from conflict-affected or high-risk areas (CAHRAs).
3. **goAML Statutory Reporting**:
   - Automatic flagging when cash transactions or scrap values exceed statutory thresholds.
   - One-click XML export conforming to the UAE Financial Intelligence Unit (FIU) **goAML** system.

---

## 6. Module 4: Lot & Personnel Document Management System (DMS)

1. **Private Encrypted S3 Storage**:
   - Built on AWS S3 or self-hosted MinIO with client-side AES-256 encryption.
2. **Relational Attachment Hierarchy**:
   - Documents are bound directly to database entities:
     - `Lot ID` $\rightarrow$ Courier Air Waybills (AWBs), customs declarations, signed assayer COA sheets.
     - `Client ID` $\rightarrow$ Trade licenses, MOA/AOA, UBO passports, written RCM declarations.
     - `Employee ID` $\rightarrow$ MOHRE labor contracts, visa stamps, EID cards, blood-lead medical reports.
3. **Security Access Control**:
   - No public document URLs. Files are accessed strictly via time-limited, pre-signed URLs (15-minute expiry) authorized by user RBAC permissions.

---

## 7. Module 5: Dual-Unit Billing, Metal Ledger & Spot Desk

### A. Dual-Unit General Ledger (Cash vs. Metal Accounts)
Every client balance sheet tracks both fiat currency and fine metal weight:
1. **Fiat Currency Ledger**: AED / USD Cash Balances.
2. **Fine Gold Ledger**: Grams of $999.9\text{ Au}$ Unallocated.
3. **Fine Silver Ledger**: Grams of $999.0\text{ Ag}$ Unallocated.

### B. Commercial Settlement Models
- **Model 1: Toll Refining (Service Fee)**: Client pays a processing fee (AED per gross gram melted); $100\%$ of fine metal is returned in Good Delivery bars.
- **Model 2: Metal Retention Split**: Refinery retains an agreed percentage of fine metal (e.g., $0.75\%$) as compensation; the balance is returned.
- **Model 3: Outright Bullion Purchase**: Refinery buys the fine gold based on a locked spot fix, wiring funds directly to the client's bank account.

### C. UAE Cabinet Decision No. 127 of 2024 (RCM VAT Engine)
- B2B transactions of precious metals between registered UAE businesses are subject to the **Reverse Charge Mechanism (RCM)**.
- **Automated Verification**: Validates buyer's Tax Registration Number (TRN) directly on the FTA portal.
- **Statutory Invoice Stamping**: Output invoices automatically include:
  > *"VAT Reverse Charge Mechanism applies as per UAE Cabinet Decision No. 127 of 2024. The recipient is required to account for VAT under Article (48) of the Federal Decree-Law on VAT."*

---

## 8. Complete PostgreSQL 16 Database Schema (Production DDL)

```sql
-- ============================================================================
-- SIMHA REFINERY ENTERPRISE POSTGRESQL SCHEMA (v2.0)
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ----------------------------------------------------------------------------
-- 1. WORKFORCE & HRMS MODULE
-- ----------------------------------------------------------------------------

CREATE TABLE employees (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    employee_code VARCHAR(20) UNIQUE NOT NULL, -- e.g. 'SR-EMP-014'
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    phone VARCHAR(30) NOT NULL,
    nationality VARCHAR(50) NOT NULL,
    department VARCHAR(50) NOT NULL, -- 'Metallurgical', 'Assay Lab', 'Vault', 'Executive'
    job_title VARCHAR(100) NOT NULL,
    role_level VARCHAR(30) NOT NULL, -- 'OPERATOR', 'CHEMIST', 'VAULT_OFFICER', 'MANAGER', 'DIRECTOR'
    date_of_birth DATE NOT NULL,
    hire_date DATE NOT NULL,
    status VARCHAR(20) DEFAULT 'ACTIVE', -- 'ACTIVE', 'PROBATION', 'ON_LEAVE', 'TERMINATED'
    
    -- UAE MOHRE & Identity
    emirates_id_number VARCHAR(18) UNIQUE, -- 784-XXXX-XXXXXXX-X
    emirates_id_expiry DATE,
    passport_number VARCHAR(30),
    passport_expiry DATE,
    visa_number VARCHAR(50),
    visa_expiry DATE,
    labor_card_number VARCHAR(30) UNIQUE,
    mohre_contract_type VARCHAR(30) DEFAULT 'LIMITED_2_YEAR',
    iban_number VARCHAR(34) NOT NULL,
    bank_routing_code VARCHAR(20) NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE employee_contracts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    employee_id UUID REFERENCES employees(id) ON DELETE CASCADE,
    basic_salary NUMERIC(12, 2) NOT NULL,
    housing_allowance NUMERIC(12, 2) DEFAULT 0.00,
    transport_allowance NUMERIC(12, 2) DEFAULT 0.00,
    hazardous_duty_allowance NUMERIC(12, 2) DEFAULT 0.00,
    currency VARCHAR(3) DEFAULT 'AED',
    effective_from DATE NOT NULL,
    effective_to DATE,
    is_active BOOLEAN DEFAULT TRUE
);

CREATE TABLE attendance_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    employee_id UUID REFERENCES employees(id) ON DELETE CASCADE,
    attendance_date DATE NOT NULL,
    shift_code VARCHAR(30) NOT NULL, -- 'SHIFT_A_MELT', 'SHIFT_B_REFINERY', 'SHIFT_C_VAULT'
    check_in TIMESTAMP WITH TIME ZONE,
    check_out TIMESTAMP WITH TIME ZONE,
    device_id VARCHAR(50), -- 'AIRLOCK_DOOR_01', 'VAULT_BAY_03'
    biometric_verification_type VARCHAR(30), -- 'FACIAL_RECOGNITION', 'FINGERPRINT', 'DUAL_KEY'
    status VARCHAR(20) DEFAULT 'PRESENT', -- 'PRESENT', 'LATE', 'HALF_DAY', 'ABSENT'
    overtime_minutes INT DEFAULT 0
);

CREATE TABLE employee_certifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    employee_id UUID REFERENCES employees(id) ON DELETE CASCADE,
    certification_name VARCHAR(150) NOT NULL, -- 'ISO 17025 Fire Assay', 'Aqua Regia Safety', 'Lead Blood Test Clear'
    issuing_body VARCHAR(100) NOT NULL,
    certification_number VARCHAR(100),
    issued_date DATE NOT NULL,
    expiry_date DATE NOT NULL,
    document_s3_key TEXT,
    is_valid BOOLEAN DEFAULT TRUE
);

CREATE TABLE payroll_runs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    payroll_month VARCHAR(7) NOT NULL, -- '2026-11'
    total_employees INT NOT NULL,
    total_net_salary NUMERIC(15, 2) NOT NULL,
    sif_file_name VARCHAR(150),
    sif_file_s3_key TEXT,
    wps_status VARCHAR(30) DEFAULT 'GENERATED', -- 'GENERATED', 'SUBMITTED_TO_BANK', 'SETTLED'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ----------------------------------------------------------------------------
-- 2. INSTITUTIONAL CRM & KYC MODULE
-- ----------------------------------------------------------------------------

CREATE TABLE clients (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    client_code VARCHAR(20) UNIQUE NOT NULL, -- e.g. 'SIM-CL-088'
    company_name VARCHAR(200) NOT NULL,
    jurisdiction VARCHAR(50) NOT NULL, -- 'UAE_MAINLAND', 'DMCC', 'FOREIGN'
    trade_license_number VARCHAR(100) NOT NULL,
    trade_license_expiry DATE NOT NULL,
    tax_registration_number VARCHAR(50) NOT NULL, -- TRN for UAE VAT
    rcm_declaration_signed BOOLEAN DEFAULT FALSE,
    rcm_declaration_s3_key TEXT,
    compliance_status VARCHAR(30) DEFAULT 'PENDING_KYC', -- 'APPROVED', 'SUSPENDED', 'UNDER_REVIEW'
    risk_score VARCHAR(10) DEFAULT 'LOW', -- 'LOW', 'MEDIUM', 'HIGH'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE client_ubos (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    client_id UUID REFERENCES clients(id) ON DELETE CASCADE,
    full_name VARCHAR(150) NOT NULL,
    nationality VARCHAR(50) NOT NULL,
    passport_number VARCHAR(50) NOT NULL,
    passport_expiry DATE NOT NULL,
    ownership_percentage NUMERIC(5, 2) NOT NULL,
    is_pep BOOLEAN DEFAULT FALSE,
    sanctions_check_passed BOOLEAN DEFAULT FALSE
);

-- ----------------------------------------------------------------------------
-- 3. METALLURGICAL ERP & REFINING MODULE
-- ----------------------------------------------------------------------------

CREATE TABLE consignment_lots (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    batch_id VARCHAR(50) UNIQUE NOT NULL, -- 'SIM-BATCH-2026-8821'
    client_id UUID REFERENCES clients(id) ON DELETE RESTRICT,
    material_type VARCHAR(100) NOT NULL, -- 'Scrap Gold 18K/21K', 'Mining Doré', 'Moebius Silver'
    gross_weight_received NUMERIC(12, 3) NOT NULL, -- e.g. 5248.500 grams
    net_melt_weight NUMERIC(12, 3), -- after homogenization melt
    assayed_fineness NUMERIC(6, 2), -- e.g. 842.10 parts per thousand
    calculated_fine_weight NUMERIC(12, 3), -- pure gold grams
    current_stage VARCHAR(40) DEFAULT 'INTAKE_RECEIVED', -- 'MELTING', 'ASSAYING', 'REFINING', 'CASTING', 'VAULT_READY'
    intake_officer_id UUID REFERENCES employees(id),
    intake_witness_id UUID REFERENCES employees(id), -- Dual-witness 4-eyes check
    received_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE fire_assay_certificates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    batch_id VARCHAR(50) REFERENCES consignment_lots(batch_id) ON DELETE CASCADE,
    sample_pin_number VARCHAR(50) NOT NULL,
    assayer_id UUID REFERENCES employees(id) ON DELETE RESTRICT,
    chief_assayer_id UUID REFERENCES employees(id) ON DELETE RESTRICT,
    cupellation_method VARCHAR(100) DEFAULT 'ISO 11426 Classical Lead Cupellation',
    certified_fineness NUMERIC(6, 2) NOT NULL,
    microbalance_tare NUMERIC(10, 5) NOT NULL,
    microbalance_gross NUMERIC(10, 5) NOT NULL,
    digital_signature_hash TEXT NOT NULL,
    issued_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE bars (
    serial_number VARCHAR(50) PRIMARY KEY, -- 'SR-2026-9999-AU'
    batch_id VARCHAR(50) REFERENCES consignment_lots(batch_id) ON DELETE RESTRICT,
    product_name VARCHAR(150) NOT NULL,
    metal VARCHAR(20) NOT NULL, -- 'Gold', 'Silver', 'Platinum', 'Palladium'
    nominal_weight VARCHAR(50) NOT NULL,
    gross_weight VARCHAR(50) NOT NULL,
    certified_fineness VARCHAR(20) NOT NULL,
    fine_metal_weight VARCHAR(50) NOT NULL,
    melt_date VARCHAR(50) NOT NULL,
    assayer_id VARCHAR(50) NOT NULL,
    chief_assayer VARCHAR(100) NOT NULL,
    furnace_id VARCHAR(100) NOT NULL,
    hallmark_method VARCHAR(100) NOT NULL,
    security_status VARCHAR(50) DEFAULT 'GENUINE & ACTIVE',
    is_tampered BOOLEAN DEFAULT FALSE,
    registry_hash TEXT NOT NULL,
    vault_location VARCHAR(100) DEFAULT 'Central Depository, Vault Bay A',
    ecdsa_signature TEXT, -- Hardware Security Module cryptographic signature
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE custody_chain (
    id SERIAL PRIMARY KEY,
    serial_number VARCHAR(50) REFERENCES bars(serial_number) ON DELETE CASCADE,
    event_date VARCHAR(50) NOT NULL,
    event_title VARCHAR(150) NOT NULL,
    location VARCHAR(150) NOT NULL,
    operator_id UUID REFERENCES employees(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ----------------------------------------------------------------------------
-- 4. DUAL-UNIT BILLING & FINANCIAL LEDGER
-- ----------------------------------------------------------------------------

CREATE TABLE metal_accounts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    client_id UUID REFERENCES clients(id) ON DELETE CASCADE,
    currency_balance NUMERIC(15, 2) DEFAULT 0.00, -- AED / USD cash
    fine_gold_grams NUMERIC(15, 3) DEFAULT 0.000, -- Unallocated Fine Au
    fine_silver_grams NUMERIC(15, 3) DEFAULT 0.000, -- Unallocated Fine Ag
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE settlement_invoices (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    invoice_number VARCHAR(50) UNIQUE NOT NULL, -- e.g. 'SIM-INV-2026-0041'
    client_id UUID REFERENCES clients(id) ON DELETE RESTRICT,
    batch_id VARCHAR(50) REFERENCES consignment_lots(batch_id),
    settlement_type VARCHAR(50) NOT NULL, -- 'TOLL_REFINING_FEE', 'METAL_RETENTION_SPLIT', 'OUTRIGHT_PURCHASE'
    gross_amount NUMERIC(15, 2) NOT NULL,
    vat_rate NUMERIC(4, 2) DEFAULT 0.00, -- 0% under RCM
    vat_amount NUMERIC(15, 2) DEFAULT 0.00,
    net_payable NUMERIC(15, 2) NOT NULL,
    rcm_applied BOOLEAN DEFAULT TRUE,
    statutory_rcm_clause TEXT DEFAULT 'VAT Reverse Charge Mechanism applies as per UAE Cabinet Decision No. 127 of 2024. Recipient accounts for tax.',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ----------------------------------------------------------------------------
-- 5. AUDIT LOGS & PUBLIC VERIFICATION
-- ----------------------------------------------------------------------------

CREATE TABLE verification_logs (
    id SERIAL PRIMARY KEY,
    serial_number VARCHAR(50),
    ip_address VARCHAR(50),
    user_agent TEXT,
    status VARCHAR(30), -- 'VERIFIED', 'NOT_FOUND', 'TAMPER_ALERT'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

---

## 9. Hardware & Industrial Telemetry Architecture

1. **IoT Precision Scales (Mettler-Toledo / Sartorius)**:
   - Eliminates manual operator entry errors.
   - Deploys an Edge Node (Raspberry Pi / Industrial PC) connected via RS-232 / TCP.
   - Weighing events are pushed directly into the active intake lot via WebSocket upon operator pedal-switch activation.
2. **Biometric Airlock Interlocks (ZKTeco / Suprema)**:
   - High-security doors require 4-eyes dual authentication.
   - Interlock logic connects attendance status directly to magnetic door strikers.
3. **Hardware Security Module (HSM / AWS KMS)**:
   - Ingot serials and QR codes are cryptographically signed using asymmetric **ECDSA (secp256k1)**.
   - Anyone scanning the bar can verify its authenticity offline using the refinery's public key.

---

## 10. Phased 6-Month Master Implementation Roadmap

```mermaid
gantt
    title Simha Refinery Backend Master Implementation Plan
    dateFormat  YYYY-MM
    section Phase 1: Core Foundation
    PostgreSQL 16 Migration & ORM Setup        :2026-11, 4w
    Unified RBAC & S3 Object Vault             :2026-11, 3w
    section Phase 2: Custom UAE HRMS
    Employee Master & MOHRE Visa Tracker       :2026-12, 4w
    Biometric Airlocks & Shift Attendance      :2026-12, 3w
    Central Bank WPS SIF & EOSG Engine         :2027-01, 3w
    section Phase 3: Metallurgical ERP
    Lot Intake & Mass-Balance Yield Logic      :2027-01, 4w
    ISO 17025 Fire Assay LIMS & Cert Stamps    :2027-02, 3w
    section Phase 4: Institutional CRM & DMS
    Counterparty Onboarding & OECD Due Diligence:2027-02, 4w
    goAML XML Export & Sanctions Gateway       :2027-03, 3w
    section Phase 5: Billing & Spot Desk
    Dual-Unit Metal Ledger & Tolling Fees      :2027-03, 4w
    UAE Decision 127 RCM VAT Invoicing         :2027-04, 3w
    section Phase 6: Hardware & Go-Live
    IoT Scale Auto-Capture & HSM Seals         :2027-04, 3w
    Production Penetration Audit & Launch      :2027-05, 2w
```

### Phase 1: Architectural Foundation (Month 1)
- Migrate database from SQLite prototype to **PostgreSQL 16**.
- Implement unified Role-Based Access Control (RBAC).
- Setup private S3/MinIO encrypted document store.

### Phase 2: Custom UAE HRMS & Workforce Engine (Month 2)
- Build Employee Master with MOHRE contract, visa, and Emirates ID expiry tracking.
- Implement ZKTeco biometric airlock webhook listener and shift rostering.
- Build Central Bank WPS `.SIF` payroll file generator and statutory EOSG severance calculator.
- Build EHS medical tracking module (quarterly blood-lead screenings).

### Phase 3: Metallurgical ERP & Lot Lifecycle (Month 3)
- Build consignment lot intake (`SIM-BATCH-YYYY-XXXX`) with dual-witness validation.
- Implement induction melt homogenization and ISO 17025 cupellation assay logging.
- Implement mass-balance reconciliation (detecting melt loss and slag recovery).
- Sequential Good Delivery serial generation and depository bay allocation.

### Phase 4: Institutional B2B CRM & Regulatory Compliance (Month 4)
- Counterparty onboarding with UBO ($\ge 10\%$) identity verification.
- OECD 5-Step Due Diligence conflict-free gold origin tracking.
- UAE FIU **goAML** suspicious transaction report XML export.

### Phase 5: Dual-Unit Billing, Metal Ledger & Spot Trading (Month 5)
- Dual-currency (AED/USD) and unallocated fine metal accounts (Au/Ag grams).
- Tolling fee models (AED per gross gram) vs. fine metal retention splits.
- Automated UAE Cabinet Decision No. 127 of 2024 Reverse Charge Mechanism (RCM) invoicing.
- Live bullion spot price ingestion with 30-second price freeze on fixing orders.

### Phase 6: Industrial Hardware Integration & Go-Live (Month 6)
- Industrial IoT scale RS-232 auto-weight capture.
- Cryptographic bar signing via AWS KMS / HSM (ECDSA signatures).
- Penetration testing, data privacy audit, and production deployment under zero-downtime Nginx reverse proxy.
