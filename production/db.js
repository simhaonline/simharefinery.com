import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DB_PATH = path.join(__dirname, 'vault.db');

// Ensure database file directory exists
if (!fs.existsSync(__dirname)) {
  fs.mkdirSync(__dirname, { recursive: true });
}

export const db = new DatabaseSync(DB_PATH);

// Enable foreign keys
db.exec('PRAGMA foreign_keys = ON;');

// Initialize database schema
export function initDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      full_name TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'Vault Operator',
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS bars (
      serial_number TEXT PRIMARY KEY,
      product_name TEXT NOT NULL,
      metal TEXT NOT NULL,
      nominal_weight TEXT NOT NULL,
      gross_weight TEXT NOT NULL,
      certified_fineness TEXT NOT NULL,
      fine_metal_weight TEXT NOT NULL,
      melt_date TEXT NOT NULL,
      assayer_id TEXT NOT NULL,
      chief_assayer TEXT NOT NULL,
      melt_batch_id TEXT NOT NULL,
      furnace_id TEXT NOT NULL,
      hallmark_method TEXT NOT NULL,
      security_status TEXT NOT NULL DEFAULT 'GENUINE & ACTIVE',
      is_tampered INTEGER NOT NULL DEFAULT 0,
      registry_hash TEXT NOT NULL,
      vault_location TEXT DEFAULT 'Central Depository, Vault Bay A',
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS custody_chain (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      serial_number TEXT NOT NULL,
      event_date TEXT NOT NULL,
      event_title TEXT NOT NULL,
      location TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (serial_number) REFERENCES bars (serial_number) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS verification_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      serial_number TEXT,
      ip_address TEXT,
      user_agent TEXT,
      status TEXT,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS leads (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reference_code TEXT UNIQUE NOT NULL,
      source TEXT NOT NULL DEFAULT 'DEALING_DESK',
      name TEXT NOT NULL,
      company TEXT,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      country_code TEXT DEFAULT '+971',
      department TEXT,
      operation_type TEXT,
      consignment_weight TEXT,
      clearing_depository TEXT,
      message TEXT,
      status TEXT NOT NULL DEFAULT 'NEW',
      ip_address TEXT,
      created_at TEXT DEFAULT (datetime('now'))
    );
  `);

  // Migration: Ensure vault_location column exists if database was created previously
  try {
    db.exec('ALTER TABLE bars ADD COLUMN vault_location TEXT DEFAULT "Central Depository, Vault Bay A"');
  } catch {
    // Column already exists
  }

  // Update admin password to strong production secret if still on old default
  try {
    const adminUser = db.prepare('SELECT password FROM users WHERE username = "admin"').get();
    if (adminUser && adminUser.password === 'simha2025') {
      db.prepare('UPDATE users SET password = ? WHERE username = "admin"').run('Simha@Refinery#2026!DXB');
    }
  } catch {
    // Ignore
  }

  // Ensure default ERP users exist
  seedDefaultUsers();

  // Database is initialized with clean state for user data.
  // Auto-seeding of fake bars is disabled.
}

export function clearAllBars() {
  db.exec('DELETE FROM custody_chain;');
  db.exec('DELETE FROM bars;');
  db.exec('DELETE FROM verification_logs;');
  return true;
}

export function clearVerificationLogs() {
  db.exec('DELETE FROM verification_logs;');
  return true;
}

function seedDefaultUsers() {
  const countUsers = db.prepare('SELECT COUNT(*) as count FROM users').get().count;
  if (countUsers === 0) {
    const insertUser = db.prepare(`
      INSERT INTO users (username, email, password, full_name, role)
      VALUES (?, ?, ?, ?, ?)
    `);

    insertUser.run('admin', 'admin@simharefinery.com', 'Simha@Refinery#2026!DXB', 'Refinery Administrator', 'Vault Administrator');
    insertUser.run('assayer', 'assayer@simharefinery.com', 'Simha#Assay@2026!Lab', 'Dr. Tariq Al-Mansoor, CChem', 'Chief Assayer');
    insertUser.run('vault', 'vault@simharefinery.com', 'Simha#Vault@2026!Depot', 'Vault Operations Desk', 'Depository Manager');
  }
}

export function updateUserPassword(identifier, newPassword) {
  const cleanId = (identifier || '').trim().toLowerCase();
  const stmt = db.prepare('UPDATE users SET password = ? WHERE LOWER(username) = ? OR LOWER(email) = ?');
  const res = stmt.run(newPassword, cleanId, cleanId);
  return res.changes > 0;
}

function seedInitialBars() {
  const seedBars = [
    {
      serialNumber: 'SR-2024-9999-AU',
      productName: '1 Kilogram Cast Gold Bar (999.9)',
      metal: 'Gold',
      nominalWeight: '1,000.00 g',
      grossWeight: '1,000.12 g',
      certifiedFineness: '999.93 ‰',
      fineMetalWeight: '1,000.05 g (32.152 oz t)',
      meltDate: '18 September 2024',
      assayerId: 'SR-QA-084',
      chiefAssayer: 'Dr. Tariq Al-Mansoor, CChem MRSC',
      meltBatchId: 'BT-2024-0918-A',
      furnaceId: 'Induction Unit 03 (Atmospheric Vacuum Shroud)',
      hallmarkMethod: 'Continuous Fiber Laser Micro-Annealing',
      securityStatus: 'GENUINE & ACTIVE',
      isTampered: 0,
      registryHash: '0x8f2a71d49e6231a4789b9101c590b5ef331a41',
      vaultLocation: 'Dubai Depository Bay A-12',
      custody: [
        { date: '18 Sep 2024 11:20 GST', title: 'Bar Cast & Vacuum Cooled', location: 'Simha Refinery Casting Floor 1, Dubai' },
        { date: '18 Sep 2024 15:45 GST', title: 'Double Fire Assay Verified (999.93‰)', location: 'ISO 17025 Analytical Lab' },
        { date: '19 Sep 2024 09:10 GST', title: 'Laser Hallmarked & Serial Registered', location: 'Secure Vault Processing' },
        { date: '20 Sep 2024 14:00 GST', title: 'Transferred to Armored Depository', location: 'Dubai Central Depository Vault' }
      ]
    },
    {
      serialNumber: 'SR-100M-5421',
      productName: '100 Gram Minted Gold Bar',
      metal: 'Gold',
      nominalWeight: '100.00 g',
      grossWeight: '100.02 g',
      certifiedFineness: '999.91 ‰',
      fineMetalWeight: '99.99 g (3.215 oz t)',
      meltDate: '04 October 2024',
      assayerId: 'SR-QA-091',
      chiefAssayer: 'Rashid K. Merchant, Senior Metallurgist',
      meltBatchId: 'MB-2024-1004-C',
      furnaceId: 'Continuous Strip Casting Line 02',
      hallmarkMethod: 'Diamond Die Press & Holographic Micro-Matrix',
      securityStatus: 'GENUINE & ACTIVE',
      isTampered: 0,
      registryHash: '0x3c71a9981290bb0445d820fe811b51829f032e',
      vaultLocation: 'Blister Pack Vault Unit 4',
      custody: [
        { date: '04 Oct 2024 08:30 GST', title: 'Struck from 999.9 Fine Strip', location: 'Simha Precision Minting Hall' },
        { date: '04 Oct 2024 11:15 GST', title: 'Assay Pin Sample Tested (999.91‰)', location: 'ISO 17025 Analytical Lab' },
        { date: '04 Oct 2024 14:20 GST', title: 'Hermetically Sealed in CertiCard Blister', location: 'Cleanroom Packaging Unit' },
        { date: '05 Oct 2024 10:00 GST', title: 'Released to Authorized Bullion Dealer', location: 'Deira Gold Souk Vault' }
      ]
    },
    {
      serialNumber: 'SR-2025-0814-AG',
      productName: '1 Kilogram Fine Silver Cast Bar',
      metal: 'Silver',
      nominalWeight: '1,000.00 g',
      grossWeight: '1,000.45 g',
      certifiedFineness: '999.20 ‰',
      fineMetalWeight: '999.65 g Fine Silver',
      meltDate: '12 January 2025',
      assayerId: 'SR-QA-072',
      chiefAssayer: 'Elena Voronova, Lead Spectroscopist',
      meltBatchId: 'AG-2025-0112-07',
      furnaceId: 'Moebius Cell Electro-Recovery Unit 01',
      hallmarkMethod: 'Deep Hydraulic Cold Stamp',
      securityStatus: 'GENUINE & ACTIVE',
      isTampered: 0,
      registryHash: '0x71e88bc11499520ab44673cc09d43109a25b18',
      vaultLocation: 'Silver Reserve Storage B-02',
      custody: [
        { date: '12 Jan 2025 09:00 GST', title: 'Crystals Harvested from Moebius Cells', location: 'Electrolytic Silver Refinery' },
        { date: '12 Jan 2025 14:30 GST', title: 'Poured & Slow-Annealed', location: 'Simha Casting Floor 2' },
        { date: '13 Jan 2025 10:00 GST', title: 'ICP-OES Impurity Screen Completed', location: 'Analytical Testing Suite' }
      ]
    },
    {
      serialNumber: 'SR-500C-1092',
      productName: '500 Gram Cast Gold Bar',
      metal: 'Gold',
      nominalWeight: '500.00 g',
      grossWeight: '500.08 g',
      certifiedFineness: '999.90 ‰',
      fineMetalWeight: '500.03 g (16.076 oz t)',
      meltDate: '22 November 2024',
      assayerId: 'SR-QA-084',
      chiefAssayer: 'Dr. Tariq Al-Mansoor, CChem MRSC',
      meltBatchId: 'BT-2024-1122-F',
      furnaceId: 'Induction Unit 02',
      hallmarkMethod: 'Laser Annealed & Stamped',
      securityStatus: 'GENUINE & ACTIVE',
      isTampered: 0,
      registryHash: '0x12a874b998c00123fe554bcf88210349aae288',
      vaultLocation: 'Depository Shelf C-09',
      custody: [
        { date: '22 Nov 2024 10:15 GST', title: 'Poured and Inspected', location: 'Simha Refinery Floor 1' },
        { date: '22 Nov 2024 16:00 GST', title: 'Cupellation Assay Confirmed', location: 'Fire Assay Suite' }
      ]
    }
  ];

  const insertBar = db.prepare(`
    INSERT INTO bars (
      serial_number, product_name, metal, nominal_weight, gross_weight,
      certified_fineness, fine_metal_weight, melt_date, assayer_id,
      chief_assayer, melt_batch_id, furnace_id, hallmark_method,
      security_status, is_tampered, registry_hash, vault_location
    ) VALUES (
      ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
    )
  `);

  const insertCustody = db.prepare(`
    INSERT INTO custody_chain (serial_number, event_date, event_title, location)
    VALUES (?, ?, ?, ?)
  `);

  for (const bar of seedBars) {
    insertBar.run(
      bar.serialNumber,
      bar.productName,
      bar.metal,
      bar.nominalWeight,
      bar.grossWeight,
      bar.certifiedFineness,
      bar.fineMetalWeight,
      bar.meltDate,
      bar.assayerId,
      bar.chiefAssayer,
      bar.meltBatchId,
      bar.furnaceId,
      bar.hallmarkMethod,
      bar.securityStatus,
      bar.isTampered,
      bar.registryHash,
      bar.vaultLocation || 'Central Vault'
    );

    for (const event of bar.custody) {
      insertCustody.run(bar.serialNumber, event.date, event.title, event.location);
    }
  }
}

export function authenticateUser(identifier, password) {
  const cleanId = (identifier || '').trim().toLowerCase();
  const stmt = db.prepare('SELECT * FROM users WHERE LOWER(email) = ? OR LOWER(username) = ?');
  const user = stmt.get(cleanId, cleanId);

  if (!user) return null;
  if (user.password !== password) return null;

  return {
    id: user.id,
    username: user.username,
    email: user.email,
    fullName: user.full_name,
    role: user.role
  };
}

export function getBarBySerial(serial) {
  if (!serial) return null;
  const clean = serial.trim().toUpperCase();

  const barStmt = db.prepare('SELECT * FROM bars WHERE UPPER(serial_number) = ?');
  const bar = barStmt.get(clean);

  if (!bar) return null;

  const custodyStmt = db.prepare('SELECT event_date as date, event_title as event, location FROM custody_chain WHERE UPPER(serial_number) = ? ORDER BY id ASC');
  const custodyChain = custodyStmt.all(clean);

  return {
    serialNumber: bar.serial_number,
    productName: bar.product_name,
    metal: bar.metal,
    nominalWeight: bar.nominal_weight,
    grossWeight: bar.gross_weight,
    certifiedFineness: bar.certified_fineness,
    fineGoldWeight: bar.fine_metal_weight,
    fineMetalWeight: bar.fine_metal_weight,
    meltDate: bar.melt_date,
    assayerId: bar.assayer_id,
    chiefAssayer: bar.chief_assayer,
    meltBatchId: bar.melt_batch_id,
    furnaceId: bar.furnace_id,
    hallmarkMethod: bar.hallmark_method,
    securityStatus: bar.security_status,
    isTampered: Boolean(bar.is_tampered),
    registryTraceabilityHash: bar.registry_hash,
    registryHash: bar.registry_hash,
    vaultLocation: bar.vault_location,
    createdAt: bar.created_at,
    custodyChain
  };
}

export function getAllBars(limit = 100) {
  const stmt = db.prepare('SELECT * FROM bars ORDER BY created_at DESC LIMIT ?');
  return stmt.all(limit).map(b => ({
    serialNumber: b.serial_number,
    productName: b.product_name,
    metal: b.metal,
    nominalWeight: b.nominal_weight,
    grossWeight: b.gross_weight,
    certifiedFineness: b.certified_fineness,
    fineMetalWeight: b.fine_metal_weight,
    meltDate: b.melt_date,
    assayerId: b.assayer_id,
    chiefAssayer: b.chief_assayer,
    meltBatchId: b.melt_batch_id,
    furnaceId: b.furnace_id,
    hallmarkMethod: b.hallmark_method,
    securityStatus: b.security_status,
    vaultLocation: b.vault_location,
    registryHash: b.registry_hash,
    createdAt: b.created_at
  }));
}

export function registerNewBar(data) {
  const insertBar = db.prepare(`
    INSERT INTO bars (
      serial_number, product_name, metal, nominal_weight, gross_weight,
      certified_fineness, fine_metal_weight, melt_date, assayer_id,
      chief_assayer, melt_batch_id, furnace_id, hallmark_method,
      security_status, is_tampered, registry_hash, vault_location
    ) VALUES (
      ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
    )
  `);

  const cleanSerial = data.serialNumber.trim().toUpperCase();
  const hash = data.registryHash || `0x${Math.random().toString(16).substring(2)}${Date.now().toString(16)}`;

  insertBar.run(
    cleanSerial,
    data.productName || '1 Kilogram Cast Gold Bar (999.9)',
    data.metal || 'Gold',
    data.nominalWeight || '1,000.00 g',
    data.grossWeight || '1,000.08 g',
    data.certifiedFineness || '999.90 ‰',
    data.fineMetalWeight || '1,000.00 g',
    data.meltDate || new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
    data.assayerId || 'SR-QA-101',
    data.chiefAssayer || 'Authorized Chief Assayer, ISO 17025',
    data.meltBatchId || `BT-${Date.now().toString().slice(-6)}`,
    data.furnaceId || 'Induction Unit 01',
    data.hallmarkMethod || 'Continuous Fiber Laser Micro-Annealing',
    data.securityStatus || 'GENUINE & ACTIVE',
    0,
    hash,
    data.vaultLocation || 'Central Depository, Vault Bay A'
  );

  const insertCustody = db.prepare(`
    INSERT INTO custody_chain (serial_number, event_date, event_title, location)
    VALUES (?, ?, ?, ?)
  `);

  const nowStr = new Date().toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }) + ' GST';
  insertCustody.run(cleanSerial, nowStr, 'Bar Cast & Registered in Primary Vault Ledger', 'Simha Refinery, Dubai');
  insertCustody.run(cleanSerial, nowStr, `Certified Fire Assay (${data.certifiedFineness || '999.90 ‰'}) Signed`, 'ISO 17025 Analytical Testing Laboratory');

  return getBarBySerial(cleanSerial);
}

export function updateBar(serial, data) {
  const cleanSerial = serial.trim().toUpperCase();
  const existing = getBarBySerial(cleanSerial);
  if (!existing) return null;

  const stmt = db.prepare(`
    UPDATE bars SET
      product_name = ?,
      metal = ?,
      nominal_weight = ?,
      gross_weight = ?,
      certified_fineness = ?,
      fine_metal_weight = ?,
      melt_date = ?,
      assayer_id = ?,
      chief_assayer = ?,
      melt_batch_id = ?,
      furnace_id = ?,
      hallmark_method = ?,
      security_status = ?,
      vault_location = ?
    WHERE UPPER(serial_number) = ?
  `);

  stmt.run(
    data.productName || existing.productName,
    data.metal || existing.metal,
    data.nominalWeight || existing.nominalWeight,
    data.grossWeight || existing.grossWeight,
    data.certifiedFineness || existing.certifiedFineness,
    data.fineMetalWeight || existing.fineGoldWeight,
    data.meltDate || existing.meltDate,
    data.assayerId || existing.assayerId,
    data.chiefAssayer || existing.chiefAssayer,
    data.meltBatchId || existing.meltBatchId,
    data.furnaceId || existing.furnaceId,
    data.hallmarkMethod || existing.hallmarkMethod,
    data.securityStatus || existing.securityStatus,
    data.vaultLocation || existing.vaultLocation,
    cleanSerial
  );

  return getBarBySerial(cleanSerial);
}

export function deleteBar(serial) {
  const cleanSerial = serial.trim().toUpperCase();
  const stmt = db.prepare('DELETE FROM bars WHERE UPPER(serial_number) = ?');
  const result = stmt.run(cleanSerial);
  return result.changes > 0;
}

export function addCustodyMilestone(serial, eventTitle, location, eventDate) {
  const cleanSerial = serial.trim().toUpperCase();
  const dateStr = eventDate || (new Date().toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }) + ' GST');
  const stmt = db.prepare(`
    INSERT INTO custody_chain (serial_number, event_date, event_title, location)
    VALUES (?, ?, ?, ?)
  `);
  stmt.run(cleanSerial, dateStr, eventTitle, location);
  return getBarBySerial(cleanSerial);
}

export function logVerification(serialNumber, ipAddress, userAgent, status) {
  const stmt = db.prepare(`
    INSERT INTO verification_logs (serial_number, ip_address, user_agent, status)
    VALUES (?, ?, ?, ?)
  `);
  stmt.run(serialNumber || 'UNKNOWN', ipAddress || '0.0.0.0', userAgent || 'Unknown', status);
}

export function getStats() {
  const barsCount = db.prepare('SELECT COUNT(*) as count FROM bars').get().count;
  const verificationsCount = db.prepare('SELECT COUNT(*) as count FROM verification_logs').get().count;
  const recentLogs = db.prepare('SELECT serial_number, status, created_at FROM verification_logs ORDER BY id DESC LIMIT 5').all();

  return {
    barsCount,
    verificationsCount,
    recentLogs
  };
}

export function getErpMetrics() {
  const bars = db.prepare('SELECT * FROM bars').all();
  let totalGoldGrams = 0;
  let totalSilverGrams = 0;
  let goldBarCount = 0;
  let silverBarCount = 0;

  for (const bar of bars) {
    const rawGross = parseFloat((bar.gross_weight || '0').replace(/[^0-9.]/g, '')) || 0;
    const fineness = parseFloat((bar.certified_fineness || '0').replace(/[^0-9.]/g, '')) || 999.9;
    const fineWeight = rawGross * (fineness / 1000);

    if (bar.metal.toLowerCase() === 'gold') {
      totalGoldGrams += fineWeight;
      goldBarCount++;
    } else if (bar.metal.toLowerCase() === 'silver') {
      totalSilverGrams += fineWeight;
      silverBarCount++;
    }
  }

  const verifications = db.prepare('SELECT COUNT(*) as count FROM verification_logs').get().count;
  const recentLogs = db.prepare('SELECT * FROM verification_logs ORDER BY id DESC LIMIT 8').all();

  return {
    totalBars: bars.length,
    goldBars: goldBarCount,
    silverBars: silverBarCount,
    totalGoldGrams: Number(totalGoldGrams.toFixed(2)),
    totalGoldKg: Number((totalGoldGrams / 1000).toFixed(3)),
    totalGoldOz: Number((totalGoldGrams / 31.1034768).toFixed(2)),
    totalSilverGrams: Number(totalSilverGrams.toFixed(2)),
    totalSilverKg: Number((totalSilverGrams / 1000).toFixed(3)),
    totalVerifications: verifications,
    recentActivity: recentLogs
  };
}

export function createLead(data) {
  const insertStmt = db.prepare(`
    INSERT INTO leads (
      reference_code, source, name, company, email, phone,
      country_code, department, operation_type, consignment_weight,
      clearing_depository, message, status, ip_address
    ) VALUES (
      ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
    )
  `);

  const year = new Date().getFullYear();
  const randomSuffix = Math.floor(10000 + Math.random() * 90000);
  const refCode = `SIM-INQ-${year}-${randomSuffix}`;

  const res = insertStmt.run(
    refCode,
    data.source || 'DEALING_DESK',
    (data.name || '').trim(),
    (data.company || '').trim(),
    (data.email || '').trim().toLowerCase(),
    (data.phone || '').trim(),
    data.countryCode || '+971',
    data.department || 'Bullion Dealing Desk',
    data.operationType || '',
    data.consignmentWeight || '',
    data.clearingDepository || 'Deira Gold Souk Vault & Airlock',
    (data.message || '').trim(),
    'NEW',
    data.ipAddress || '0.0.0.0'
  );

  return getLeadById(res.lastInsertRowid);
}

export function getLeadById(id) {
  const stmt = db.prepare('SELECT * FROM leads WHERE id = ?');
  const r = stmt.get(id);
  if (!r) return null;
  return {
    id: r.id,
    referenceCode: r.reference_code || `SIM-INQ-2026-${r.id}`,
    reference_code: r.reference_code,
    source: r.source || 'DEALING_DESK',
    name: r.name,
    fullName: r.name,
    company: r.company || '',
    email: r.email,
    phone: r.phone,
    countryCode: r.country_code,
    department: r.department,
    productInterest: r.operation_type || 'General Commercial Refining & Trading',
    operation_type: r.operation_type,
    estimatedVolume: r.consignment_weight || 'Standard Lot',
    consignment_weight: r.consignment_weight,
    deliveryTimeline: r.clearing_depository || 'Deira Gold Souk Vault & Airlock',
    clearing_depository: r.clearing_depository,
    message: r.message || '',
    status: r.status || 'NEW',
    createdAt: r.created_at || new Date().toISOString(),
    created_at: r.created_at,
    ipAddress: r.ip_address
  };
}

export function getAllLeads(limit = 100) {
  const stmt = db.prepare('SELECT * FROM leads ORDER BY id DESC LIMIT ?');
  const rows = stmt.all(limit);
  return rows.map(r => ({
    id: r.id,
    referenceCode: r.reference_code || `SIM-INQ-2026-${r.id}`,
    reference_code: r.reference_code,
    source: r.source || 'DEALING_DESK',
    name: r.name,
    fullName: r.name,
    company: r.company || '',
    email: r.email,
    phone: r.phone,
    countryCode: r.country_code,
    department: r.department,
    productInterest: r.operation_type || 'General Commercial Refining & Trading',
    operation_type: r.operation_type,
    estimatedVolume: r.consignment_weight || 'Standard Lot',
    consignment_weight: r.consignment_weight,
    deliveryTimeline: r.clearing_depository || 'Deira Gold Souk Vault & Airlock',
    clearing_depository: r.clearing_depository,
    message: r.message || '',
    status: r.status || 'NEW',
    createdAt: r.created_at || new Date().toISOString(),
    created_at: r.created_at,
    ipAddress: r.ip_address
  }));
}

export function updateLeadStatus(id, status) {
  const validStatuses = ['NEW', 'IN_REVIEW', 'CONTACTED', 'CONVERTED', 'ARCHIVED'];
  const cleanStatus = validStatuses.includes(status) ? status : 'NEW';
  const stmt = db.prepare('UPDATE leads SET status = ? WHERE id = ?');
  const res = stmt.run(cleanStatus, id);
  return res.changes > 0 ? getLeadById(id) : null;
}

export function deleteLead(id) {
  const stmt = db.prepare('DELETE FROM leads WHERE id = ?');
  const res = stmt.run(id);
  return res.changes > 0;
}

export function clearAllLeads() {
  db.exec('DELETE FROM leads;');
  return true;
}
