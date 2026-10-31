import express from 'express';
import cors from 'cors';
import compression from 'compression';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  initDatabase,
  getBarBySerial,
  getAllBars,
  registerNewBar,
  updateBar,
  deleteBar,
  addCustodyMilestone,
  logVerification,
  getStats,
  getErpMetrics,
  authenticateUser,
  updateUserPassword,
  clearAllBars,
  clearVerificationLogs,
  createLead,
  getAllLeads,
  updateLeadStatus,
  deleteLead,
  clearAllLeads
} from './db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5001;
const ADMIN_API_KEY = process.env.ADMIN_API_KEY || 'simha-vault-admin-2025';

// Initialize database schema and initial certified bar registry
initDatabase();

// Enable dynamic Gzip & Deflate response compression
app.use(compression({ level: 6, threshold: 1024 }));

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'x-admin-key']
}));

app.use(express.json());

// In-Memory Rate Limiting for Public Verification Requests
const requestTracker = new Map();
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const MAX_REQUESTS_PER_WINDOW = 60;

app.use('/api/v1/verify', (req, res, next) => {
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const timestamps = (requestTracker.get(ip) || []).filter(t => now - t < RATE_LIMIT_WINDOW_MS);

  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    return res.status(429).json({
      success: false,
      error: 'Too Many Verification Requests. Rate limit exceeded to safeguard bullion registry integrity. Please retry in 1 minute.',
      code: 'RATE_LIMIT_EXCEEDED'
    });
  }

  timestamps.push(now);
  requestTracker.set(ip, timestamps);
  next();
});

// Periodic cleanup of rate limiting memory map
setInterval(() => {
  const now = Date.now();
  for (const [ip, timestamps] of requestTracker.entries()) {
    const fresh = timestamps.filter(t => now - t < RATE_LIMIT_WINDOW_MS);
    if (fresh.length === 0) {
      requestTracker.delete(ip);
    } else {
      requestTracker.set(ip, fresh);
    }
  }
}, 5 * 60 * 1000);

// ============================================================================
// Public Endpoints
// ============================================================================

app.get('/api/v1/health', (req, res) => {
  const stats = getStats();
  res.json({
    status: 'healthy',
    service: 'Simha Precious Metals Bullion Verification Service',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    stats
  });
});

app.get('/api/v1/verify/:serial', (req, res) => {
  const rawSerial = req.params.serial;
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '0.0.0.0';
  const userAgent = req.headers['user-agent'] || 'Unknown Client';

  if (!rawSerial || rawSerial.trim().length === 0) {
    return res.status(400).json({
      success: false,
      error: 'Serial number parameter is required.'
    });
  }

  const bar = getBarBySerial(rawSerial);

  if (!bar) {
    logVerification(rawSerial.trim(), ip, userAgent, 'NOT_FOUND');
    return res.status(404).json({
      success: false,
      error: `Serial number "${rawSerial.trim()}" was not found in the Simha Vault Ledger. Ensure the laser-etched serial was entered correctly, or contact Simha Security.`,
      serial: rawSerial.trim(),
      securityStatus: 'UNRECOGNIZED / UNVERIFIED'
    });
  }

  logVerification(rawSerial.trim(), ip, userAgent, 'VERIFIED');
  return res.json({
    success: true,
    data: bar,
    meta: {
      verifiedAt: new Date().toISOString(),
      authorizedRegistry: 'Simha Precious Metals LLC — Central Vault Ledger',
      cryptographicStandard: 'ECDSA / SHA-256 Vault Tamper Seal'
    }
  });
});

app.get('/api/v1/bars', (req, res) => {
  const bars = getAllBars(50);
  res.json({
    success: true,
    count: bars.length,
    data: bars
  });
});

app.get('/api/v1/stats', (req, res) => {
  const stats = getStats();
  res.json({
    success: true,
    data: stats
  });
});

/**
 * Public Dealing Desk & Inquiries Intake
 * POST /api/v1/contact or POST /api/v1/leads
 */
const handleLeadIntake = (req, res) => {
  const { name, email, phone } = req.body;
  if (!name || !name.trim() || !email || !email.trim() || !phone || !phone.trim()) {
    return res.status(400).json({
      success: false,
      error: 'Full name, email address, and telephone number are required.'
    });
  }

  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || '0.0.0.0';

  try {
    const lead = createLead({
      ...req.body,
      ipAddress: ip
    });

    console.log(`[Simha Dealing Desk] New lead received: ${lead.reference_code} from ${lead.name} (${lead.email})`);

    return res.status(201).json({
      success: true,
      message: 'Your requisition has been successfully logged with Simha Precious Metals Dealing Desk.',
      referenceCode: lead.reference_code,
      data: lead
    });
  } catch (err) {
    console.error('[Simha Dealing Desk] Lead registration error:', err);
    return res.status(500).json({
      success: false,
      error: 'Failed to record lead in database: ' + err.message
    });
  }
};

app.post('/api/v1/contact', handleLeadIntake);
app.post('/api/v1/leads', handleLeadIntake);

// ============================================================================
// Custom Refinery ERP Endpoints
// ============================================================================

/**
 * ERP User Authentication
 * POST /api/v1/auth/login
 */
app.post('/api/v1/auth/login', (req, res) => {
  const { identifier, username, email, password } = req.body;
  const loginId = identifier || username || email;

  if (!loginId || !password) {
    return res.status(400).json({
      success: false,
      error: 'Username/Email and Password are required.'
    });
  }

  const user = authenticateUser(loginId, password);

  if (!user) {
    return res.status(401).json({
      success: false,
      error: 'Invalid credentials. Access denied.'
    });
  }

  const token = `simha_session_${user.id}_${Date.now()}`;

  return res.json({
    success: true,
    token,
    user
  });
});

/**
 * Change User Password
 * POST /api/v1/auth/change-password
 */
app.post('/api/v1/auth/change-password', (req, res) => {
  const { username, currentPassword, newPassword } = req.body;
  if (!username || !currentPassword || !newPassword) {
    return res.status(400).json({
      success: false,
      error: 'Username, current password, and new password are required.'
    });
  }

  const authenticated = authenticateUser(username, currentPassword);
  if (!authenticated) {
    return res.status(401).json({
      success: false,
      error: 'Current password is incorrect.'
    });
  }

  const success = updateUserPassword(username, newPassword);
  if (success) {
    return res.json({
      success: true,
      message: 'Password successfully updated.'
    });
  }

  return res.status(500).json({
    success: false,
    error: 'Failed to update password.'
  });
});

/**
 * ERP Metrics Dashboard
 * GET /api/v1/erp/metrics
 */
app.get('/api/v1/erp/metrics', (req, res) => {
  const metrics = getErpMetrics();
  res.json({
    success: true,
    data: metrics
  });
});

/**
 * ERP Dealing Desk Leads List
 * GET /api/v1/erp/leads
 */
app.get('/api/v1/erp/leads', (req, res) => {
  const leads = getAllLeads(200);
  res.json({
    success: true,
    count: leads.length,
    data: leads
  });
});

/**
 * ERP Update Lead Status
 * PUT /api/v1/erp/leads/:id/status
 */
app.put('/api/v1/erp/leads/:id/status', (req, res) => {
  const { status } = req.body;
  const leadId = Number(req.params.id);
  const updated = updateLeadStatus(leadId, status);

  if (!updated) {
    return res.status(404).json({
      success: false,
      error: 'Lead record not found.'
    });
  }

  res.json({
    success: true,
    message: `Lead ${updated.reference_code} status updated to ${updated.status}.`,
    data: updated
  });
});

/**
 * ERP Delete Lead Record
 * DELETE /api/v1/erp/leads/:id
 */
app.delete('/api/v1/erp/leads/:id', (req, res) => {
  const leadId = Number(req.params.id);
  const deleted = deleteLead(leadId);

  if (!deleted) {
    return res.status(404).json({
      success: false,
      error: 'Lead record not found or already removed.'
    });
  }

  res.json({
    success: true,
    message: 'Lead record successfully removed.'
  });
});

/**
 * ERP Ingot Inventory List
 * GET /api/v1/erp/bars
 */
app.get('/api/v1/erp/bars', (req, res) => {
  const bars = getAllBars(200);
  res.json({
    success: true,
    count: bars.length,
    data: bars
  });
});

/**
 * ERP Add New Gold Bar
 * POST /api/v1/erp/bars
 */
app.post('/api/v1/erp/bars', (req, res) => {
  const {
    serialNumber,
    productName,
    metal,
    nominalWeight,
    grossWeight,
    certifiedFineness,
    fineMetalWeight,
    meltDate,
    assayerId,
    chiefAssayer,
    meltBatchId,
    furnaceId,
    hallmarkMethod,
    vaultLocation
  } = req.body;

  if (!serialNumber || !serialNumber.trim()) {
    return res.status(400).json({
      success: false,
      error: 'Ingot Serial Number is required.'
    });
  }

  const existing = getBarBySerial(serialNumber);
  if (existing) {
    return res.status(409).json({
      success: false,
      error: `Serial number "${serialNumber.trim().toUpperCase()}" is already registered in the vault database.`
    });
  }

  try {
    const newBar = registerNewBar({
      serialNumber,
      productName,
      metal,
      nominalWeight,
      grossWeight,
      certifiedFineness,
      fineMetalWeight,
      meltDate,
      assayerId,
      chiefAssayer,
      meltBatchId,
      furnaceId,
      hallmarkMethod,
      vaultLocation
    });

    return res.status(201).json({
      success: true,
      message: `Ingot ${serialNumber.toUpperCase()} successfully logged into Simha Refinery ERP Ledger.`,
      data: newBar
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: 'Failed to record bar: ' + err.message
    });
  }
});

/**
 * ERP Update Ingot Details
 * PUT /api/v1/erp/bars/:serial
 */
app.put('/api/v1/erp/bars/:serial', (req, res) => {
  const serial = req.params.serial;
  const updated = updateBar(serial, req.body);

  if (!updated) {
    return res.status(404).json({
      success: false,
      error: `Bar with serial "${serial}" not found.`
    });
  }

  return res.json({
    success: true,
    message: `Ingot ${serial.toUpperCase()} updated successfully.`,
    data: updated
  });
});

/**
 * ERP Delete Ingot Record
 * DELETE /api/v1/erp/bars/:serial
 */
app.delete('/api/v1/erp/bars/:serial', (req, res) => {
  const serial = req.params.serial;
  const deleted = deleteBar(serial);

  if (!deleted) {
    return res.status(404).json({
      success: false,
      error: `Bar with serial "${serial}" not found or already removed.`
    });
  }

  return res.json({
    success: true,
    message: `Ingot ${serial.toUpperCase()} deleted from ledger.`
  });
});

/**
 * ERP Add Custody Milestone
 * POST /api/v1/erp/bars/:serial/custody
 */
app.post('/api/v1/erp/bars/:serial/custody', (req, res) => {
  const serial = req.params.serial;
  const { eventTitle, location, eventDate } = req.body;

  if (!eventTitle || !location) {
    return res.status(400).json({
      success: false,
      error: 'Event title and location are required.'
    });
  }

  const updated = addCustodyMilestone(serial, eventTitle, location, eventDate);

  if (!updated) {
    return res.status(404).json({
      success: false,
      error: `Bar with serial "${serial}" not found.`
    });
  }

  return res.json({
    success: true,
    message: 'Custody event logged.',
    data: updated
  });
});

/**
 * ERP Clear All Bars & Audit Logs
 * POST /api/v1/erp/clear-all
 */
app.post('/api/v1/erp/clear-all', (req, res) => {
  try {
    clearAllBars();
    return res.json({
      success: true,
      message: 'All ingot records, custody events, and audit logs have been successfully cleared from the database.'
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: 'Failed to clear database: ' + err.message
    });
  }
});

/**
 * Register New Ingot (Assayer Portal & Public Admin API)
 * POST /api/v1/bars/register
 */
app.post('/api/v1/bars/register', (req, res) => {
  const adminKey = req.headers['x-admin-key'];
  if (adminKey && adminKey !== ADMIN_API_KEY) {
    return res.status(401).json({
      success: false,
      error: 'Invalid Assayer Lab Security Key.'
    });
  }

  const {
    serialNumber,
    productName,
    metal,
    nominalWeight,
    grossWeight,
    certifiedFineness,
    fineMetalWeight,
    meltDate,
    assayerId,
    chiefAssayer,
    meltBatchId,
    furnaceId,
    hallmarkMethod,
    vaultLocation
  } = req.body;

  if (!serialNumber || !serialNumber.trim()) {
    return res.status(400).json({
      success: false,
      error: 'Ingot Serial Number is required.'
    });
  }

  const existing = getBarBySerial(serialNumber);
  if (existing) {
    return res.status(409).json({
      success: false,
      error: `Serial number "${serialNumber.trim().toUpperCase()}" is already registered in the vault database.`
    });
  }

  try {
    const newBar = registerNewBar({
      serialNumber,
      productName,
      metal,
      nominalWeight,
      grossWeight,
      certifiedFineness,
      fineMetalWeight,
      meltDate,
      assayerId,
      chiefAssayer,
      meltBatchId,
      furnaceId,
      hallmarkMethod,
      vaultLocation
    });

    return res.status(201).json({
      success: true,
      message: `Ingot ${serialNumber.toUpperCase()} successfully logged into Simha Refinery ERP Ledger.`,
      data: newBar
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: 'Failed to record bar: ' + err.message
    });
  }
});

// ============================================================================
// Static Assets & Single Page Application (SPA) Fallback
// ============================================================================

// Direct RAM Caching for AI Discovery & Agentic Crawler endpoints (0ms response, zero I/O)
const cachedFiles = new Map();
function getStaticTextFile(relPath) {
  if (!cachedFiles.has(relPath)) {
    try {
      const fullPath = path.join(__dirname, 'public', relPath);
      if (fs.existsSync(fullPath)) {
        cachedFiles.set(relPath, fs.readFileSync(fullPath, 'utf8'));
      }
    } catch (e) {
      console.warn(`[Static Cache] Could not load ${relPath}:`, e.message);
    }
  }
  return cachedFiles.get(relPath);
}

// Pre-warm discovery files into memory
getStaticTextFile('llms.txt');
getStaticTextFile('ai-catalog.json');
getStaticTextFile('robots.txt');

app.get('/llms.txt', (req, res) => {
  const content = getStaticTextFile('llms.txt');
  if (content) {
    res.setHeader('Content-Type', 'text/plain; charset=UTF-8');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    return res.send(content);
  }
  return res.status(404).send('Not Found');
});

app.get('/ai-catalog.json', (req, res) => {
  const content = getStaticTextFile('ai-catalog.json');
  if (content) {
    res.setHeader('Content-Type', 'application/json; charset=UTF-8');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    return res.send(content);
  }
  return res.status(404).send('Not Found');
});

app.get('/robots.txt', (req, res) => {
  const content = getStaticTextFile('robots.txt');
  if (content) {
    res.setHeader('Content-Type', 'text/plain; charset=UTF-8');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    return res.send(content);
  }
  return res.status(404).send('Not Found');
});

// High-performance caching for hashed Vite production bundles (immutable 1 year)
app.use('/assets', express.static(path.join(__dirname, 'public', 'assets'), {
  maxAge: '1y',
  immutable: true
}));

// Caching for images, team photos, icons, documents (1 year cache for static media)
app.use(express.static(path.join(__dirname, 'public'), {
  maxAge: '1y',
  setHeaders: (res, filePath) => {
    if (filePath.endsWith('.html')) {
      res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
    }
  }
}));

// In-Memory Cached index.html for instant <1ms TTFB SPA serving
let cachedIndexHtml = '';
function getCachedIndexHtml() {
  if (!cachedIndexHtml) {
    try {
      cachedIndexHtml = fs.readFileSync(path.join(__dirname, 'public', 'index.html'), 'utf8');
    } catch (err) {
      console.error('[Simha Production Server] Error reading index.html into RAM:', err);
    }
  }
  return cachedIndexHtml;
}

// Preload index.html into RAM on server boot
getCachedIndexHtml();

// SPA client routing fallback for any non-API GET request
app.use((req, res, next) => {
  if (req.method === 'GET' && !req.path.startsWith('/api')) {
    // If request contains an unhandled file extension (e.g. missing .png, .jpg, .json), return 404 Not Found
    if (path.extname(req.path)) {
      return res.status(404).type('text/plain').send('404 Not Found');
    }
    res.setHeader('Content-Type', 'text/html; charset=UTF-8');
    res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
    return res.send(getCachedIndexHtml());
  }
  next();
});

app.listen(PORT, () => {
  console.log(`[Simha Production Server] Running on port ${PORT}`);
  console.log(`[Simha Production Server] API active at /api/v1/`);
});
