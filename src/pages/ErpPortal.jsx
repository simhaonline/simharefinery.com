import React, { useState, useEffect } from 'react';
import {
  Lock,
  LogOut,
  PlusCircle,
  Database,
  Search,
  Download,
  Trash2,
  Edit,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Award,
  Calendar,
  Layers,
  ArrowRight,
  Printer,
  QrCode,
  Flame,
  Scale,
  RefreshCw,
  User,
  ExternalLink,
  MessageSquare,
  Phone,
  Mail
} from 'lucide-react';
import SimhaBrandLogo from '../components/SimhaBrandLogo';

export default function ErpPortal() {
  // Authentication State
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('simha_erp_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [loginId, setLoginId] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // ERP Dashboard State
  const [activeTab, setActiveTab] = useState('inventory'); // 'overview' | 'inventory' | 'leads' | 'add_bar' | 'qr_labels' | 'audit'
  const [bars, setBars] = useState([]);
  const [metrics, setMetrics] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMetal, setSelectedMetal] = useState('ALL');
  const [isLoading, setIsLoading] = useState(false);

  // Inbound Dealing Desk Leads State
  const [leads, setLeads] = useState([]);
  const [leadSearchQuery, setLeadSearchQuery] = useState('');
  const [leadStatusFilter, setLeadStatusFilter] = useState('ALL');
  const [isUpdatingLead, setIsUpdatingLead] = useState(false);

  // Form State for Adding New Ingot (starts empty; placeholders show faint examples)
  const [formData, setFormData] = useState({
    serialNumber: '',
    productName: '',
    metal: 'Gold',
    nominalWeight: '',
    grossWeight: '',
    certifiedFineness: '',
    fineMetalWeight: '',
    meltDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
    assayerId: '',
    chiefAssayer: '',
    meltBatchId: '',
    furnaceId: '',
    hallmarkMethod: '',
    vaultLocation: '',
    securityStatus: 'GENUINE & ACTIVE'
  });

  const [formSuccess, setFormSuccess] = useState('');
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Custody Event Modal State
  const [custodyModalBar, setCustodyModalBar] = useState(null);
  const [custodyEventTitle, setCustodyEventTitle] = useState('');
  const [custodyLocation, setCustodyLocation] = useState('');

  // Selected bar for printable label
  const [labelBar, setLabelBar] = useState(null);

  // Fetch Inventory, Metrics, and Inbound Requisition Leads
  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [barsRes, metricsRes, leadsRes] = await Promise.all([
        fetch('/api/v1/erp/bars'),
        fetch('/api/v1/erp/metrics'),
        fetch('/api/v1/erp/leads')
      ]);

      if (barsRes.ok) {
        const barsJson = await barsRes.json();
        if (barsJson.success) {
          setBars(barsJson.data || []);
          if (!labelBar && barsJson.data?.length > 0) {
            setLabelBar(barsJson.data[0]);
          }
        }
      }

      if (metricsRes.ok) {
        const metricsJson = await metricsRes.json();
        if (metricsJson.success) {
          setMetrics(metricsJson.data);
        }
      }

      if (leadsRes && leadsRes.ok) {
        const leadsJson = await leadsRes.json();
        if (leadsJson.success) {
          setLeads(leadsJson.data || []);
        }
      }
    } catch (err) {
      console.warn('ERP Fetch error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (currentUser) {
      fetchData();
    }
  }, [currentUser]);

  // Login Handler
  const handleLogin = async (e) => {
    e?.preventDefault();
    setLoginError('');
    setIsLoggingIn(true);

    try {
      const res = await fetch('/api/v1/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: loginId, password: loginPassword })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Login failed.');
      }

      localStorage.setItem('simha_erp_user', JSON.stringify(data.user));
      setCurrentUser(data.user);
    } catch (err) {
      setLoginError(err.message);
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('simha_erp_user');
    setCurrentUser(null);
  };

  // Password Change State
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [currentPasswordInput, setCurrentPasswordInput] = useState('');
  const [newPasswordInput, setNewPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [passwordStatusMsg, setPasswordStatusMsg] = useState('');
  const [passwordStatusError, setPasswordStatusError] = useState('');
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPasswordStatusMsg('');
    setPasswordStatusError('');

    if (newPasswordInput !== confirmPasswordInput) {
      setPasswordStatusError('New password and confirmation do not match.');
      return;
    }

    if (newPasswordInput.length < 8) {
      setPasswordStatusError('New password must be at least 8 characters long.');
      return;
    }

    setIsChangingPassword(true);
    try {
      const res = await fetch('/api/v1/auth/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: currentUser?.username,
          currentPassword: currentPasswordInput,
          newPassword: newPasswordInput
        })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to change password.');
      }

      setPasswordStatusMsg('Password successfully updated! Remember your new secret password.');
      setCurrentPasswordInput('');
      setNewPasswordInput('');
      setConfirmPasswordInput('');
      setTimeout(() => {
        setIsPasswordModalOpen(false);
        setPasswordStatusMsg('');
      }, 2000);
    } catch (err) {
      setPasswordStatusError(err.message);
    } finally {
      setIsChangingPassword(false);
    }
  };

  // Generate Serial Helper
  const handleGenerateSerial = () => {
    const year = new Date().getFullYear();
    const random = Math.floor(1000 + Math.random() * 9000);
    const suffix = formData.metal === 'Silver' ? 'AG' : 'AU';
    setFormData(prev => ({
      ...prev,
      serialNumber: `SR-${year}-${random}-${suffix}`
    }));
  };

  // Presets
  const applyPreset = (presetType) => {
    const year = new Date().getFullYear();
    const random = Math.floor(1000 + Math.random() * 9000);
    if (presetType === '1kg_gold') {
      setFormData({
        serialNumber: `SR-${year}-${random}-AU`,
        productName: '1 Kilogram Cast Gold Bar (999.9)',
        metal: 'Gold',
        nominalWeight: '1,000.00 g',
        grossWeight: '1,000.12 g',
        certifiedFineness: '999.95 ‰',
        fineMetalWeight: '1,000.07 g (32.152 oz t)',
        meltDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
        assayerId: 'SR-QA-109',
        chiefAssayer: 'Dr. Tariq Al-Mansoor, CChem MRSC',
        meltBatchId: `BT-${year}-${Math.floor(100 + Math.random() * 900)}-A`,
        furnaceId: 'Induction Unit 03 (Atmospheric Vacuum Shroud)',
        hallmarkMethod: 'Continuous Fiber Laser Micro-Annealing',
        vaultLocation: 'Central Depository, Vault Bay A-14',
        securityStatus: 'GENUINE & ACTIVE'
      });
    } else if (presetType === '100g_gold') {
      setFormData({
        serialNumber: `SR-100M-${random}`,
        productName: '100 Gram Minted Gold Bar (999.9)',
        metal: 'Gold',
        nominalWeight: '100.00 g',
        grossWeight: '100.02 g',
        certifiedFineness: '999.92 ‰',
        fineMetalWeight: '99.99 g (3.215 oz t)',
        meltDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
        assayerId: 'SR-QA-109',
        chiefAssayer: 'Rashid K. Merchant, Senior Metallurgist',
        meltBatchId: `MB-${year}-${Math.floor(100 + Math.random() * 900)}-C`,
        furnaceId: 'Continuous Strip Casting Line 02',
        hallmarkMethod: 'Diamond Die Press & Holographic Micro-Matrix',
        vaultLocation: 'Blister Pack Vault Unit 4',
        securityStatus: 'GENUINE & ACTIVE'
      });
    } else if (presetType === '1kg_silver') {
      setFormData({
        serialNumber: `SR-${year}-${random}-AG`,
        productName: '1 Kilogram Fine Silver Cast Bar (999.0)',
        metal: 'Silver',
        nominalWeight: '1,000.00 g',
        grossWeight: '1,000.45 g',
        certifiedFineness: '999.20 ‰',
        fineMetalWeight: '999.65 g Fine Silver',
        meltDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
        assayerId: 'SR-QA-072',
        chiefAssayer: 'Elena Voronova, Lead Spectroscopist',
        meltBatchId: `AG-${year}-${Math.floor(100 + Math.random() * 900)}-07`,
        furnaceId: 'Moebius Cell Electro-Recovery Unit 01',
        hallmarkMethod: 'Deep Hydraulic Cold Stamp',
        vaultLocation: 'Silver Reserve Storage B-02',
        securityStatus: 'GENUINE & ACTIVE'
      });
    }
  };

  // Submit Add Bar
  const handleAddBar = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormError('');
    setFormSuccess('');

    try {
      const res = await fetch('/api/v1/erp/bars', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to register gold bar.');
      }

      setFormSuccess(data.message);
      fetchData();
      setFormData({
        serialNumber: '',
        productName: '',
        metal: 'Gold',
        nominalWeight: '',
        grossWeight: '',
        certifiedFineness: '',
        fineMetalWeight: '',
        meltDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
        assayerId: '',
        chiefAssayer: '',
        meltBatchId: '',
        furnaceId: '',
        hallmarkMethod: '',
        vaultLocation: '',
        securityStatus: 'GENUINE & ACTIVE'
      });
    } catch (err) {
      setFormError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Delete Bar
  const handleDeleteBar = async (serial) => {
    if (!window.confirm(`Are you sure you want to delete ingot record ${serial} from the vault ledger? This action cannot be undone.`)) {
      return;
    }

    try {
      const res = await fetch(`/api/v1/erp/bars/${encodeURIComponent(serial)}`, {
        method: 'DELETE'
      });
      const data = await res.json();
      if (res.ok) {
        fetchData();
      } else {
        alert(data.error || 'Failed to delete record.');
      }
    } catch (err) {
      alert('Error deleting: ' + err.message);
    }
  };

  // Clear All Data
  const handleClearAllData = async () => {
    if (!window.confirm('Are you sure you want to permanently clear all ingot records, custody events, and audit logs? This action resets the vault ledger to a clean slate so you can enter genuine refinery data.')) {
      return;
    }

    try {
      const res = await fetch('/api/v1/erp/clear-all', { method: 'POST' });
      const data = await res.json();
      if (res.ok) {
        alert(data.message || 'All records cleared successfully.');
        setLabelBar(null);
        fetchData();
      } else {
        alert(data.error || 'Failed to clear data.');
      }
    } catch (err) {
      alert('Error clearing database: ' + err.message);
    }
  };

  // Add Custody Step
  const handleAddCustodyStep = async (e) => {
    e.preventDefault();
    if (!custodyModalBar) return;

    try {
      const res = await fetch(`/api/v1/erp/bars/${encodeURIComponent(custodyModalBar.serialNumber)}/custody`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventTitle: custodyEventTitle,
          location: custodyLocation
        })
      });

      if (res.ok) {
        setCustodyModalBar(null);
        fetchData();
      }
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  // Export to CSV
  const handleExportCsv = () => {
    if (!bars.length) return;
    const headers = ['Serial Number', 'Product Name', 'Metal', 'Certified Fineness', 'Gross Weight', 'Fine Weight', 'Melt Date', 'Batch ID', 'Vault Location', 'Status'];
    const rows = bars.map(b => [
      b.serialNumber,
      `"${b.productName}"`,
      b.metal,
      `"${b.certifiedFineness}"`,
      `"${b.grossWeight}"`,
      `"${b.fineMetalWeight}"`,
      `"${b.meltDate}"`,
      b.meltBatchId,
      `"${b.vaultLocation}"`,
      b.securityStatus
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Simha_Vault_Bullion_Ledger_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filtered Bars
  const filteredBars = bars.filter(b => {
    const matchesSearch =
      b.serialNumber?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.productName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.meltBatchId?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.chiefAssayer?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesMetal = selectedMetal === 'ALL' || b.metal?.toUpperCase() === selectedMetal;
    return matchesSearch && matchesMetal;
  });

  // ==========================================================================
  // Inbound Requisition Leads Handlers
  // ==========================================================================
  const handleUpdateLeadStatus = async (id, newStatus) => {
    setIsUpdatingLead(true);
    try {
      const res = await fetch(`/api/v1/erp/leads/${id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        setLeads(prev => prev.map(l => l.id === id ? { ...l, status: newStatus } : l));
      }
    } catch (err) {
      console.error('Failed to update lead status:', err);
    } finally {
      setIsUpdatingLead(false);
    }
  };

  const handleDeleteLead = async (id, refCode) => {
    if (!window.confirm(`Permanently delete inbound requisition lead [${refCode}] from refinery database?`)) return;
    try {
      const res = await fetch(`/api/v1/erp/leads/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        setLeads(prev => prev.filter(l => l.id !== id));
      }
    } catch (err) {
      console.error('Failed to delete lead:', err);
    }
  };

  const handleExportLeadsCsv = () => {
    if (!leads.length) return;
    const headers = ['Reference Code', 'Created Date', 'Source', 'Full Name', 'Company', 'Email', 'Phone', 'Interest', 'Volume', 'Timeline', 'Status', 'Message'];
    const rows = leads.map(l => [
      l.referenceCode,
      `"${new Date(l.createdAt).toLocaleString('en-GB')}"`,
      l.source,
      `"${(l.fullName || '').replace(/"/g, '""')}"`,
      `"${(l.company || '').replace(/"/g, '""')}"`,
      `"${l.email || ''}"`,
      `"${l.phone || ''}"`,
      `"${(l.productInterest || '').replace(/"/g, '""')}"`,
      `"${(l.estimatedVolume || '').replace(/"/g, '""')}"`,
      `"${(l.deliveryTimeline || '').replace(/"/g, '""')}"`,
      l.status,
      `"${(l.message || '').replace(/"/g, '""')}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Simha_Refinery_Inbound_Leads_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatLeadDate = (dateVal) => {
    if (!dateVal) return 'Recent';
    try {
      const s = String(dateVal);
      const iso = s.includes('T') ? s : s.replace(' ', 'T') + (s.endsWith('Z') ? '' : 'Z');
      const d = new Date(iso);
      if (isNaN(d.getTime())) {
        const d2 = new Date(s);
        if (!isNaN(d2.getTime())) return d2.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
        return s;
      }
      return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    } catch {
      return String(dateVal);
    }
  };

  const filteredLeads = leads.filter(l => {
    const q = leadSearchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      l.referenceCode?.toLowerCase().includes(q) ||
      l.fullName?.toLowerCase().includes(q) ||
      l.company?.toLowerCase().includes(q) ||
      l.email?.toLowerCase().includes(q) ||
      l.phone?.toLowerCase().includes(q) ||
      l.productInterest?.toLowerCase().includes(q);

    const matchesStatus = leadStatusFilter === 'ALL' || l.status === leadStatusFilter;
    return matchesSearch && matchesStatus;
  });

  // ==========================================================================
  // VIEW: Login Screen
  // ==========================================================================
  if (!currentUser) {
    return (
      <div style={{ minHeight: '85vh', background: 'var(--corp-navy-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
        <div style={{
          background: '#FFFFFF',
          borderRadius: '12px',
          maxWidth: '460px',
          width: '100%',
          padding: '2.5rem',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.45)',
          border: '1px solid rgba(255,255,255,0.1)'
        }}>
          
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
              <SimhaBrandLogo size={48} variant="dark" lightMode={true} />
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--corp-text-muted)', letterSpacing: '0.1em', fontWeight: 600 }}>
              REFINERY OPERATIONS &amp; VAULT ERP
            </span>
            <h2 style={{ fontSize: '1.6rem', color: 'var(--corp-navy-primary)', margin: '0.4rem 0 0' }}>
              Internal Management Portal
            </h2>
            <p style={{ fontSize: '0.84rem', color: 'var(--corp-text-secondary)', marginTop: '4px' }}>
              Authenticate with your credentials to register ingot pours, manage inventory, and audit fire assay certificates.
            </p>
          </div>

          {loginError && (
            <div style={{
              padding: '0.75rem',
              background: '#FEF2F2',
              border: '1px solid #FCA5A5',
              color: '#991B1B',
              borderRadius: '6px',
              fontSize: '0.84rem',
              marginBottom: '1.2rem',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              <AlertCircle size={16} />
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--corp-text-primary)', marginBottom: '0.35rem' }}>
                Username / Email
              </label>
              <input
                type="text"
                required
                value={loginId}
                onChange={(e) => setLoginId(e.target.value)}
                placeholder="e.g. admin or assayer"
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  border: '1px solid var(--corp-border-strong)',
                  borderRadius: '6px',
                  fontSize: '0.92rem',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--corp-text-primary)', marginBottom: '0.35rem' }}>
                Security Password
              </label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  border: '1px solid var(--corp-border-strong)',
                  borderRadius: '6px',
                  fontSize: '0.92rem',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className="btn btn-navy"
              style={{ width: '100%', padding: '0.85rem', justifyContent: 'center', marginTop: '0.5rem' }}
            >
              {isLoggingIn ? 'Authenticating...' : 'Sign In to Refinery ERP'}
            </button>
          </form>


          <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--corp-border)', textAlign: 'center' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--corp-text-muted)' }}>
              Restricted Access &bull; Simha Precious Metals Internal Operations
            </span>
          </div>

        </div>
      </div>
    );
  }

  // ==========================================================================
  // VIEW: Authenticated ERP Suite
  // ==========================================================================
  return (
    <div style={{ background: 'var(--corp-canvas-warm)', minHeight: '100vh', paddingBottom: '4rem' }}>
      
      {/* Top ERP Header Strip */}
      <section style={{ background: 'var(--corp-navy-primary)', color: '#FFFFFF', padding: '1.4rem 0', borderBottom: '2px solid var(--corp-gold-primary)' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Flame size={24} color="var(--corp-gold-bright)" />
              <div>
                <h2 style={{ fontSize: '1.3rem', margin: 0, color: '#FFFFFF', fontWeight: 700 }}>
                  SIMHA REFINERY ERP &amp; VAULT LEDGER
                </h2>
                <span style={{ fontSize: '0.75rem', color: '#94A3B8', fontFamily: 'var(--font-mono)' }}>
                  ISO 17025 Certified Metallurgical System &bull; Live SQLite Database
                </span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.08)', padding: '0.4rem 0.8rem', borderRadius: '6px' }}>
              <User size={15} color="var(--corp-gold-bright)" />
              <div style={{ fontSize: '0.78rem', lineHeight: 1.2 }}>
                <strong style={{ display: 'block', color: '#FFFFFF' }}>{currentUser.fullName}</strong>
                <span style={{ color: 'var(--corp-gold-bright)', fontSize: '0.72rem' }}>{currentUser.role}</span>
              </div>
            </div>

            <button
              onClick={() => setIsPasswordModalOpen(true)}
              className="btn btn-outline btn-sm"
              style={{
                color: '#FFFFFF',
                borderColor: 'rgba(255,255,255,0.25)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px'
              }}
              title="Change your secret password"
            >
              <Lock size={13} />
              <span>Change Password</span>
            </button>

            <button
              onClick={handleLogout}
              className="btn btn-outline btn-sm"
              style={{
                color: '#FFFFFF',
                borderColor: 'rgba(255,255,255,0.25)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px'
              }}
            >
              <LogOut size={13} />
              <span>Logout</span>
            </button>
          </div>

        </div>
      </section>

      {/* Main Container */}
      <div className="container" style={{ marginTop: '2rem' }}>
        
        {/* Navigation Tabs */}
        <div style={{
          display: 'flex',
          gap: '0.5rem',
          background: '#FFFFFF',
          padding: '0.4rem',
          borderRadius: '8px',
          border: '1px solid var(--corp-border)',
          marginBottom: '2rem',
          overflowX: 'auto'
        }}>
          {[
            { id: 'inventory', label: 'Ingot Inventory Ledger', icon: Database },
            { id: 'leads', label: 'Inbound Requisitions', icon: MessageSquare, badge: leads.filter(l => l.status === 'NEW').length },
            { id: 'add_bar', label: '+ Log New Pour / Bar', icon: PlusCircle },
            { id: 'overview', label: 'Executive KPIs', icon: Scale },
            { id: 'qr_labels', label: 'QR Label Generator', icon: QrCode }
          ].map(tab => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '0.65rem 1.1rem',
                  borderRadius: '6px',
                  border: 'none',
                  background: active ? 'var(--corp-navy-primary)' : 'transparent',
                  color: active ? '#FFFFFF' : 'var(--corp-text-secondary)',
                  fontWeight: active ? 600 : 500,
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.15s ease',
                  position: 'relative'
                }}
              >
                <Icon size={16} />
                <span>{tab.label}</span>
                {tab.badge > 0 && (
                  <span style={{
                    background: '#DC2626',
                    color: '#FFFFFF',
                    borderRadius: '999px',
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    padding: '1px 6px',
                    lineHeight: 1.2
                  }}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* ================================================================== */}
        {/* TAB 1: Ingot Inventory Ledger */}
        {/* ================================================================== */}
        {activeTab === 'inventory' && (
          <div>
            
            {/* Action Bar */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem',
              marginBottom: '1.2rem'
            }}>
              {/* Search & Metal Filter */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', flexWrap: 'wrap', flex: 1 }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: '#FFFFFF',
                  padding: '0.4rem 0.8rem',
                  borderRadius: '6px',
                  border: '1px solid var(--corp-border-strong)',
                  minWidth: '280px'
                }}>
                  <Search size={16} color="var(--corp-text-muted)" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search Serial, Batch, or Product..."
                    style={{
                      border: 'none',
                      outline: 'none',
                      fontSize: '0.85rem',
                      width: '100%',
                      fontFamily: 'var(--font-mono)'
                    }}
                  />
                </div>

                <div style={{ display: 'flex', gap: '4px' }}>
                  {['ALL', 'GOLD', 'SILVER'].map(metal => (
                    <button
                      key={metal}
                      onClick={() => setSelectedMetal(metal)}
                      style={{
                        padding: '0.4rem 0.8rem',
                        borderRadius: '4px',
                        border: '1px solid var(--corp-border)',
                        background: selectedMetal === metal ? 'var(--corp-navy-primary)' : '#FFFFFF',
                        color: selectedMetal === metal ? '#FFFFFF' : 'var(--corp-text-secondary)',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        cursor: 'pointer'
                      }}
                    >
                      {metal}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <button
                  onClick={fetchData}
                  className="btn btn-outline btn-sm"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}
                >
                  <RefreshCw size={13} className={isLoading ? 'spin-animation' : ''} />
                  <span>Refresh</span>
                </button>
                <button
                  onClick={handleExportCsv}
                  className="btn btn-outline btn-sm"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}
                >
                  <Download size={13} />
                  <span>Export CSV</span>
                </button>
                {bars.length > 0 && (
                  <button
                    onClick={handleClearAllData}
                    className="btn btn-outline btn-sm"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', color: '#DC2626', borderColor: '#FCA5A5' }}
                    title="Permanently remove all bars and audit logs"
                  >
                    <Trash2 size={13} />
                    <span>Clear All Data</span>
                  </button>
                )}
                <button
                  onClick={() => setActiveTab('add_bar')}
                  className="btn btn-navy btn-sm"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}
                >
                  <PlusCircle size={14} />
                  <span>Log New Ingot</span>
                </button>
              </div>
            </div>

            {/* Inventory Data Table */}
            <div className="card" style={{ padding: 0, overflow: 'hidden', boxShadow: 'var(--shadow-card)' }}>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
                  <thead>
                    <tr style={{ background: 'var(--corp-canvas-elevated)', borderBottom: '1px solid var(--corp-border)', color: 'var(--corp-text-muted)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      <th style={{ padding: '0.85rem 1.2rem' }}>Serial Number</th>
                      <th style={{ padding: '0.85rem 1.2rem' }}>Classification</th>
                      <th style={{ padding: '0.85rem 1rem' }}>Fineness</th>
                      <th style={{ padding: '0.85rem 1rem' }}>Gross Weight</th>
                      <th style={{ padding: '0.85rem 1rem' }}>Fine Weight</th>
                      <th style={{ padding: '0.85rem 1rem' }}>Melt Date / Batch</th>
                      <th style={{ padding: '0.85rem 1rem' }}>Vault Location</th>
                      <th style={{ padding: '0.85rem 1rem' }}>Status</th>
                      <th style={{ padding: '0.85rem 1.2rem', textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredBars.length === 0 ? (
                      <tr>
                        <td colSpan="9" style={{ padding: '3.5rem 1rem', textAlign: 'center' }}>
                          <Database size={36} color="var(--corp-text-muted)" style={{ margin: '0 auto 0.8rem', display: 'block' }} />
                          <strong style={{ display: 'block', fontSize: '1.05rem', color: 'var(--corp-navy-primary)', marginBottom: '0.35rem' }}>
                            {bars.length === 0 ? 'Vault Inventory Ledger is Clean' : 'No Bullion Matches Filter'}
                          </strong>
                          <span style={{ fontSize: '0.85rem', color: 'var(--corp-text-secondary)', display: 'block', maxWidth: '440px', margin: '0 auto 1.4rem' }}>
                            {bars.length === 0
                              ? 'All fake and duplicate test data has been removed. You can now log your real refinery ingots and fire assays.'
                              : 'Try adjusting your search query or precious metal filter.'}
                          </span>
                          {bars.length === 0 && (
                            <button
                              onClick={() => setActiveTab('add_bar')}
                              className="btn btn-navy btn-sm"
                              style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}
                            >
                              <PlusCircle size={14} />
                              <span>+ Log Your First Ingot</span>
                            </button>
                          )}
                        </td>
                      </tr>
                    ) : (
                      filteredBars.map((bar) => (
                        <tr key={bar.serialNumber} style={{ borderBottom: '1px solid var(--corp-border)', transition: 'background 0.15s ease' }}>
                          <td style={{ padding: '0.9rem 1.2rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--corp-navy-primary)' }}>
                            {bar.serialNumber}
                          </td>
                          <td style={{ padding: '0.9rem 1.2rem' }}>
                            <strong style={{ color: 'var(--corp-text-primary)' }}>{bar.productName}</strong>
                            <div style={{ fontSize: '0.72rem', color: 'var(--corp-text-muted)' }}>{bar.furnaceId}</div>
                          </td>
                          <td style={{ padding: '0.9rem 1rem', fontFamily: 'var(--font-mono)', fontWeight: 700, color: '#15803D' }}>
                            {bar.certifiedFineness}
                          </td>
                          <td style={{ padding: '0.9rem 1rem', fontFamily: 'var(--font-mono)' }}>
                            {bar.grossWeight}
                          </td>
                          <td style={{ padding: '0.9rem 1rem', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                            {bar.fineMetalWeight}
                          </td>
                          <td style={{ padding: '0.9rem 1rem' }}>
                            <div>{bar.meltDate}</div>
                            <span style={{ fontSize: '0.72rem', color: 'var(--corp-text-muted)', fontFamily: 'var(--font-mono)' }}>{bar.meltBatchId}</span>
                          </td>
                          <td style={{ padding: '0.9rem 1rem', fontSize: '0.8rem', color: 'var(--corp-text-secondary)' }}>
                            {bar.vaultLocation}
                          </td>
                          <td style={{ padding: '0.9rem 1rem' }}>
                            <span style={{
                              display: 'inline-block',
                              padding: '2px 8px',
                              borderRadius: '4px',
                              background: '#DCFCE7',
                              color: '#166534',
                              fontSize: '0.72rem',
                              fontWeight: 700
                            }}>
                              ACTIVE
                            </span>
                          </td>
                          <td style={{ padding: '0.9rem 1.2rem', textAlign: 'right' }}>
                            <div style={{ display: 'inline-flex', gap: '6px' }}>
                              <button
                                onClick={() => {
                                  setLabelBar(bar);
                                  setActiveTab('qr_labels');
                                }}
                                title="Generate QR Barcode Label"
                                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', color: 'var(--corp-navy-primary)' }}
                              >
                                <QrCode size={16} />
                              </button>
                              <button
                                onClick={() => setCustodyModalBar(bar)}
                                title="Add Custody Movement Milestone"
                                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', color: 'var(--corp-gold-primary)' }}
                              >
                                <Layers size={16} />
                              </button>
                              <a
                                href={`/verify?serial=${bar.serialNumber}`}
                                target="_blank"
                                rel="noreferrer"
                                title="View Customer Certificate"
                                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', color: 'var(--corp-text-secondary)' }}
                              >
                                <ExternalLink size={16} />
                              </a>
                              <button
                                onClick={() => handleDeleteBar(bar.serialNumber)}
                                title="Delete from Vault Ledger"
                                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', color: '#DC2626' }}
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* ================================================================== */}
        {/* TAB: Inbound Commercial Requisitions & Leads Management */}
        {/* ================================================================== */}
        {activeTab === 'leads' && (
          <div>
            
            {/* Top Metrics Row */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1rem',
              marginBottom: '1.5rem'
            }}>
              <div className="card" style={{ padding: '1.25rem 1.5rem' }}>
                <span style={{ fontSize: '0.72rem', color: 'var(--corp-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>
                  Total Inbound Inquiries
                </span>
                <div style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--corp-navy-primary)', marginTop: '4px', fontFamily: 'var(--font-mono)' }}>
                  {leads.length}
                </div>
                <span style={{ fontSize: '0.75rem', color: 'var(--corp-text-secondary)' }}>Recorded in SQLite Database</span>
              </div>

              <div className="card" style={{ padding: '1.25rem 1.5rem', borderLeft: '4px solid #DC2626' }}>
                <span style={{ fontSize: '0.72rem', color: '#DC2626', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 700 }}>
                  Action Required / New
                </span>
                <div style={{ fontSize: '1.8rem', fontWeight: 700, color: '#DC2626', marginTop: '4px', fontFamily: 'var(--font-mono)' }}>
                  {leads.filter(l => l.status === 'NEW').length}
                </div>
                <span style={{ fontSize: '0.75rem', color: 'var(--corp-text-secondary)' }}>Awaiting desk assignment</span>
              </div>

              <div className="card" style={{ padding: '1.25rem 1.5rem', borderLeft: '4px solid #2563EB' }}>
                <span style={{ fontSize: '0.72rem', color: '#2563EB', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 700 }}>
                  Under Active Review
                </span>
                <div style={{ fontSize: '1.8rem', fontWeight: 700, color: '#2563EB', marginTop: '4px', fontFamily: 'var(--font-mono)' }}>
                  {leads.filter(l => l.status === 'IN_REVIEW').length}
                </div>
                <span style={{ fontSize: '0.75rem', color: 'var(--corp-text-secondary)' }}>Tolling &amp; assay estimation</span>
              </div>

              <div className="card" style={{ padding: '1.25rem 1.5rem', borderLeft: '4px solid #16A34A' }}>
                <span style={{ fontSize: '0.72rem', color: '#16A34A', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 700 }}>
                  Contacted &amp; Converted
                </span>
                <div style={{ fontSize: '1.8rem', fontWeight: 700, color: '#16A34A', marginTop: '4px', fontFamily: 'var(--font-mono)' }}>
                  {leads.filter(l => ['CONTACTED', 'CONVERTED'].includes(l.status)).length}
                </div>
                <span style={{ fontSize: '0.75rem', color: 'var(--corp-text-secondary)' }}>Commercial intake underway</span>
              </div>
            </div>

            {/* Filter & Action Toolbar */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem',
              marginBottom: '1.2rem',
              background: '#FFFFFF',
              padding: '0.85rem 1.25rem',
              borderRadius: '8px',
              border: '1px solid var(--corp-border)'
            }}>
              {/* Search Bar */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: 'var(--corp-canvas-warm)',
                padding: '0.45rem 0.85rem',
                borderRadius: '6px',
                border: '1px solid var(--corp-border-strong)',
                flex: '1',
                minWidth: '260px',
                maxWidth: '420px'
              }}>
                <Search size={15} color="var(--corp-text-muted)" />
                <input
                  type="text"
                  value={leadSearchQuery}
                  onChange={(e) => setLeadSearchQuery(e.target.value)}
                  placeholder="Search Reference, Name, Company, Email, Interest..."
                  style={{
                    border: 'none',
                    outline: 'none',
                    background: 'transparent',
                    fontSize: '0.84rem',
                    width: '100%',
                    fontFamily: 'var(--font-body)'
                  }}
                />
                {leadSearchQuery && (
                  <button
                    onClick={() => setLeadSearchQuery('')}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.75rem', color: 'var(--corp-text-muted)' }}
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Status Filter Buttons */}
              <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                {[
                  { id: 'ALL', label: `All (${leads.length})` },
                  { id: 'NEW', label: `New (${leads.filter(l => l.status === 'NEW').length})` },
                  { id: 'IN_REVIEW', label: `Review (${leads.filter(l => l.status === 'IN_REVIEW').length})` },
                  { id: 'CONTACTED', label: `Contacted (${leads.filter(l => l.status === 'CONTACTED').length})` },
                  { id: 'CONVERTED', label: `Converted (${leads.filter(l => l.status === 'CONVERTED').length})` },
                  { id: 'ARCHIVED', label: 'Archived' }
                ].map(item => (
                  <button
                    key={item.id}
                    onClick={() => setLeadStatusFilter(item.id)}
                    style={{
                      padding: '0.35rem 0.75rem',
                      borderRadius: '4px',
                      border: '1px solid var(--corp-border)',
                      background: leadStatusFilter === item.id ? 'var(--corp-navy-primary)' : '#FFFFFF',
                      color: leadStatusFilter === item.id ? '#FFFFFF' : 'var(--corp-text-secondary)',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                <button
                  onClick={fetchData}
                  className="btn btn-outline btn-sm"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '0.78rem' }}
                  title="Refresh leads list from server"
                >
                  <RefreshCw size={13} className={isLoading ? 'spin' : ''} />
                  <span>Refresh</span>
                </button>

                <button
                  onClick={handleExportLeadsCsv}
                  className="btn btn-outline btn-sm"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', fontSize: '0.78rem' }}
                  title="Export filtered requisitions as CSV"
                >
                  <Download size={13} />
                  <span>Export CSV</span>
                </button>
              </div>
            </div>

            {/* Leads List / Cards */}
            {filteredLeads.length === 0 ? (
              <div className="card" style={{ padding: '3.5rem 1.5rem', textAlign: 'center' }}>
                <MessageSquare size={38} color="var(--corp-text-muted)" style={{ margin: '0 auto 0.8rem', display: 'block' }} />
                <h4 style={{ color: 'var(--corp-navy-primary)', marginBottom: '0.4rem', fontSize: '1.1rem' }}>
                  No Requisition Leads Found
                </h4>
                <p style={{ color: 'var(--corp-text-secondary)', fontSize: '0.84rem', maxWidth: '420px', margin: '0 auto' }}>
                  {leadSearchQuery || leadStatusFilter !== 'ALL'
                    ? 'No inbound leads match your active filters or search criteria. Try clearing the search or status filter.'
                    : 'When prospective clients submit the Commercial Quote or Public Inquiries form, their details will be logged here in real time.'}
                </p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {filteredLeads.map(lead => {
                  const statusColors = {
                    NEW: { bg: '#FEF2F2', text: '#991B1B', border: '#FCA5A5' },
                    IN_REVIEW: { bg: '#EFF6FF', text: '#1E40AF', border: '#93C5FD' },
                    CONTACTED: { bg: '#F0FDF4', text: '#166534', border: '#86EFAC' },
                    CONVERTED: { bg: '#ECFDF5', text: '#065F46', border: '#6EE7B7' },
                    ARCHIVED: { bg: '#F1F5F9', text: '#475569', border: '#CBD5E1' }
                  };
                  const currStatusColor = statusColors[lead.status] || statusColors.NEW;

                  return (
                    <div
                      key={lead.id}
                      className="card"
                      style={{
                        padding: '1.4rem 1.6rem',
                        transition: 'box-shadow 0.2s ease, transform 0.2s ease'
                      }}
                    >
                      {/* Card Header Row */}
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        flexWrap: 'wrap',
                        gap: '0.8rem',
                        borderBottom: '1px solid var(--corp-border)',
                        paddingBottom: '0.85rem',
                        marginBottom: '1rem'
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                          <span style={{
                            fontFamily: 'var(--font-mono)',
                            fontWeight: 700,
                            fontSize: '0.92rem',
                            color: 'var(--corp-navy-primary)',
                            background: 'var(--corp-canvas-warm)',
                            padding: '3px 8px',
                            borderRadius: '4px',
                            border: '1px solid var(--corp-border-strong)'
                          }}>
                            {lead.referenceCode || lead.reference_code || `SIM-INQ-2026-${lead.id}`}
                          </span>

                          <span style={{
                            fontSize: '0.7rem',
                            fontWeight: 700,
                            letterSpacing: '0.04em',
                            padding: '2px 7px',
                            borderRadius: '3px',
                            background: lead.source === 'COMMERCIAL_QUOTE' ? '#DBEAFE' : '#EDE9FE',
                            color: lead.source === 'COMMERCIAL_QUOTE' ? '#1E40AF' : '#6B21A8'
                          }}>
                            {lead.source}
                          </span>

                          <span style={{ fontSize: '0.74rem', color: 'var(--corp-text-muted)' }}>
                            Received: {formatLeadDate(lead.createdAt || lead.created_at)}
                          </span>
                        </div>

                        {/* Status Selector Dropdown */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <span style={{ fontSize: '0.74rem', color: 'var(--corp-text-muted)', fontWeight: 600 }}>Status:</span>
                          <select
                            value={lead.status}
                            disabled={isUpdatingLead}
                            onChange={(e) => handleUpdateLeadStatus(lead.id, e.target.value)}
                            style={{
                              padding: '0.3rem 0.65rem',
                              borderRadius: '4px',
                              fontSize: '0.75rem',
                              fontWeight: 700,
                              fontFamily: 'var(--font-body)',
                              border: `1px solid ${currStatusColor.border}`,
                              background: currStatusColor.bg,
                              color: currStatusColor.text,
                              cursor: 'pointer'
                            }}
                          >
                            <option value="NEW">🔴 NEW / UNASSIGNED</option>
                            <option value="IN_REVIEW">🔵 IN REVIEW</option>
                            <option value="CONTACTED">🟢 CONTACTED</option>
                            <option value="CONVERTED">🏆 CONVERTED / WON</option>
                            <option value="ARCHIVED">⚪ ARCHIVED</option>
                          </select>

                          <button
                            onClick={() => handleDeleteLead(lead.id, lead.referenceCode)}
                            title="Delete Lead Record"
                            style={{
                              background: 'none',
                              border: 'none',
                              cursor: 'pointer',
                              color: '#94A3B8',
                              padding: '4px'
                            }}
                            onMouseOver={(e) => e.currentTarget.style.color = '#DC2626'}
                            onMouseOut={(e) => e.currentTarget.style.color = '#94A3B8'}
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>

                      {/* Card Content Grid */}
                      <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                        gap: '1.25rem',
                        marginBottom: '1rem'
                      }}>
                        {/* Client Identity & Direct Contact */}
                        <div>
                          <div style={{ fontSize: '0.72rem', color: 'var(--corp-text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em', fontWeight: 600, marginBottom: '4px' }}>
                            Prospective Counterparty
                          </div>
                          <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--corp-navy-primary)' }}>
                            {lead.fullName}
                          </div>
                          {lead.company && (
                            <div style={{ fontSize: '0.84rem', color: 'var(--corp-text-secondary)', marginTop: '2px', fontWeight: 500 }}>
                              {lead.company}
                            </div>
                          )}

                          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '0.6rem' }}>
                            <a
                              href={`mailto:${lead.email}?subject=Simha%20Precious%20Metals%20Requisition%20[${lead.referenceCode}]`}
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px',
                                fontSize: '0.82rem',
                                color: 'var(--corp-navy-primary)',
                                textDecoration: 'none',
                                fontWeight: 500
                              }}
                            >
                              <Mail size={13} color="var(--corp-text-muted)" />
                              <span>{lead.email}</span>
                            </a>

                            {lead.phone && (
                              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <a
                                  href={`tel:${lead.phone}`}
                                  style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                    fontSize: '0.82rem',
                                    color: 'var(--corp-navy-primary)',
                                    textDecoration: 'none',
                                    fontWeight: 500
                                  }}
                                >
                                  <Phone size={13} color="var(--corp-text-muted)" />
                                  <span>{lead.phone}</span>
                                </a>

                                <a
                                  href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, '')}`}
                                  target="_blank"
                                  rel="noreferrer"
                                  style={{
                                    fontSize: '0.72rem',
                                    color: '#16A34A',
                                    fontWeight: 700,
                                    textDecoration: 'none',
                                    background: '#DCFCE7',
                                    padding: '1px 6px',
                                    borderRadius: '3px'
                                  }}
                                  title="Open WhatsApp Chat"
                                >
                                  WhatsApp &rarr;
                                </a>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Requisition Parameters */}
                        <div>
                          <div style={{ fontSize: '0.72rem', color: 'var(--corp-text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em', fontWeight: 600, marginBottom: '4px' }}>
                            Product &amp; Volume Scope
                          </div>
                          
                          <div style={{ background: 'var(--corp-canvas-warm)', padding: '0.75rem', borderRadius: '6px', border: '1px solid var(--corp-border)' }}>
                            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--corp-navy-primary)' }}>
                              {lead.productInterest || 'General Commercial Refining & Trading'}
                            </div>

                            <div style={{ display: 'flex', gap: '1rem', marginTop: '0.4rem', fontSize: '0.78rem' }}>
                              <div>
                                <span style={{ color: 'var(--corp-text-muted)', display: 'block', fontSize: '0.7rem' }}>VOLUME / LOT</span>
                                <strong style={{ color: 'var(--corp-text-primary)' }}>{lead.estimatedVolume || 'Unspecified'}</strong>
                              </div>
                              <div>
                                <span style={{ color: 'var(--corp-text-muted)', display: 'block', fontSize: '0.7rem' }}>TIMELINE</span>
                                <strong style={{ color: 'var(--corp-text-primary)' }}>{lead.deliveryTimeline || 'Standard Intake'}</strong>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Client Note / Message */}
                      {lead.message && (
                        <div style={{
                          background: '#F8FAFC',
                          borderLeft: '3px solid var(--corp-gold-primary)',
                          padding: '0.65rem 0.9rem',
                          borderRadius: '0 4px 4px 0',
                          fontSize: '0.82rem',
                          color: '#334155',
                          lineHeight: 1.5,
                          marginBottom: '0.85rem'
                        }}>
                          <span style={{ fontWeight: 600, color: 'var(--corp-navy-primary)', display: 'block', fontSize: '0.72rem', marginBottom: '2px', textTransform: 'uppercase' }}>
                            Client Message / Specifications:
                          </span>
                          "{lead.message}"
                        </div>
                      )}

                      {/* Quick Action Shortcuts */}
                      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', flexWrap: 'wrap', paddingTop: '0.6rem', borderTop: '1px dashed var(--corp-border)' }}>
                        {lead.status === 'NEW' && (
                          <button
                            onClick={() => handleUpdateLeadStatus(lead.id, 'IN_REVIEW')}
                            className="btn btn-outline btn-sm"
                            style={{ fontSize: '0.72rem', padding: '3px 8px' }}
                          >
                            Mark In Review
                          </button>
                        )}
                        {lead.status !== 'CONTACTED' && lead.status !== 'CONVERTED' && (
                          <button
                            onClick={() => handleUpdateLeadStatus(lead.id, 'CONTACTED')}
                            className="btn btn-outline btn-sm"
                            style={{ fontSize: '0.72rem', padding: '3px 8px', color: '#16A34A', borderColor: '#86EFAC' }}
                          >
                            Mark Contacted
                          </button>
                        )}
                        {lead.status !== 'CONVERTED' && (
                          <button
                            onClick={() => handleUpdateLeadStatus(lead.id, 'CONVERTED')}
                            className="btn btn-outline btn-sm"
                            style={{ fontSize: '0.72rem', padding: '3px 8px', color: '#065F46', borderColor: '#6EE7B7', background: '#ECFDF5' }}
                          >
                            Mark Converted
                          </button>
                        )}
                      </div>

                    </div>
                  );
                })}
              </div>
            )}

          </div>
        )}

        {/* ================================================================== */}
        {/* TAB 2: Register New Ingot / Pour */}
        {/* ================================================================== */}
        {activeTab === 'add_bar' && (
          <div style={{ maxWidth: '840px', margin: '0 auto' }}>
            
            <div className="card" style={{ padding: '2.5rem' }}>
              
              <div style={{ borderBottom: '1px solid var(--corp-border)', paddingBottom: '1.2rem', marginBottom: '1.8rem' }}>
                <span className="badge badge-navy" style={{ marginBottom: '0.5rem' }}>
                  REFINERY LAB POUR LOGGING
                </span>
                <h3 style={{ fontSize: '1.5rem', color: 'var(--corp-navy-primary)', margin: 0 }}>
                  Register Gold / Silver Bar in Vault Database
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--corp-text-secondary)', marginTop: '4px' }}>
                  Enter fire assay pin test readings and casting parameters. All submitted bars are immediately committed to SQLite and verifiable worldwide.
                </p>

                {/* Quick Presets */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginTop: '1rem' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--corp-text-muted)' }}>Load Template:</span>
                  <button
                    type="button"
                    onClick={() => applyPreset('1kg_gold')}
                    className="btn btn-outline btn-sm"
                    style={{ fontSize: '0.75rem', padding: '0.3rem 0.7rem' }}
                  >
                    1kg Cast Gold Bar (999.9)
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPreset('100g_gold')}
                    className="btn btn-outline btn-sm"
                    style={{ fontSize: '0.75rem', padding: '0.3rem 0.7rem' }}
                  >
                    100g Minted Bar (999.9)
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPreset('1kg_silver')}
                    className="btn btn-outline btn-sm"
                    style={{ fontSize: '0.75rem', padding: '0.3rem 0.7rem' }}
                  >
                    1kg Cast Silver Bar
                  </button>
                </div>
              </div>

              {formSuccess && (
                <div style={{
                  padding: '1rem',
                  background: '#DCFCE7',
                  border: '1px solid #86EFAC',
                  color: '#166534',
                  borderRadius: '6px',
                  marginBottom: '1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <CheckCircle2 size={20} />
                  <span>{formSuccess}</span>
                </div>
              )}

              {formError && (
                <div style={{
                  padding: '1rem',
                  background: '#FEF2F2',
                  border: '1px solid #FCA5A5',
                  color: '#991B1B',
                  borderRadius: '6px',
                  marginBottom: '1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <AlertCircle size={20} />
                  <span>{formError}</span>
                </div>
              )}

              <form onSubmit={handleAddBar} style={{ display: 'flex', flexDirection: 'column', gap: '1.4rem' }}>
                
                {/* Row 1: Serial Number & Precious Metal */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.2rem' }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                      <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--corp-text-primary)' }}>
                        Ingot Serial Number *
                      </label>
                      <button
                        type="button"
                        onClick={handleGenerateSerial}
                        style={{ fontSize: '0.72rem', color: 'var(--corp-gold-primary)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }}
                      >
                        Auto-Generate
                      </button>
                    </div>
                    <input
                      type="text"
                      required
                      value={formData.serialNumber}
                      onChange={(e) => setFormData({ ...formData, serialNumber: e.target.value.toUpperCase() })}
                      placeholder="e.g. SR-2026-1049-AU"
                      style={{
                        width: '100%',
                        padding: '0.75rem 0.9rem',
                        border: '1px solid var(--corp-border-strong)',
                        borderRadius: '6px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.95rem',
                        fontWeight: 700,
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--corp-text-primary)', marginBottom: '0.35rem' }}>
                      Precious Metal
                    </label>
                    <select
                      value={formData.metal}
                      onChange={(e) => setFormData({ ...formData, metal: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '0.75rem 0.9rem',
                        border: '1px solid var(--corp-border-strong)',
                        borderRadius: '6px',
                        fontSize: '0.92rem',
                        boxSizing: 'border-box'
                      }}
                    >
                      <option value="Gold">Gold (Au)</option>
                      <option value="Silver">Silver (Ag)</option>
                      <option value="Platinum">Platinum (Pt)</option>
                      <option value="Palladium">Palladium (Pd)</option>
                    </select>
                  </div>
                </div>

                {/* Row 2: Product Name & Vault Location */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.2rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--corp-text-primary)', marginBottom: '0.35rem' }}>
                      Product Classification &amp; Title
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.productName}
                      onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
                      placeholder="e.g. 1 Kilogram Cast Gold Bar (999.9)"
                      style={{
                        width: '100%',
                        padding: '0.75rem 0.9rem',
                        border: '1px solid var(--corp-border-strong)',
                        borderRadius: '6px',
                        fontSize: '0.92rem',
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--corp-text-primary)', marginBottom: '0.35rem' }}>
                      Vault Depository Location
                    </label>
                    <input
                      type="text"
                      value={formData.vaultLocation}
                      onChange={(e) => setFormData({ ...formData, vaultLocation: e.target.value })}
                      placeholder="e.g. Dubai Depository Bay A-14"
                      style={{
                        width: '100%',
                        padding: '0.75rem 0.9rem',
                        border: '1px solid var(--corp-border-strong)',
                        borderRadius: '6px',
                        fontSize: '0.92rem',
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>
                </div>

                {/* Row 3: Fineness & Weights */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.2rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--corp-text-primary)', marginBottom: '0.35rem' }}>
                      Fire Assay Fineness (‰) *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.certifiedFineness}
                      onChange={(e) => setFormData({ ...formData, certifiedFineness: e.target.value })}
                      placeholder="e.g. 999.95 ‰"
                      style={{
                        width: '100%',
                        padding: '0.75rem 0.9rem',
                        border: '1px solid var(--corp-border-strong)',
                        borderRadius: '6px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.92rem',
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--corp-text-primary)', marginBottom: '0.35rem' }}>
                      Gross Mass Scale Reading
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.grossWeight}
                      onChange={(e) => setFormData({ ...formData, grossWeight: e.target.value })}
                      placeholder="e.g. 1,000.10 g"
                      style={{
                        width: '100%',
                        padding: '0.75rem 0.9rem',
                        border: '1px solid var(--corp-border-strong)',
                        borderRadius: '6px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.92rem',
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--corp-text-primary)', marginBottom: '0.35rem' }}>
                      Fine Metal Weight
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fineMetalWeight}
                      onChange={(e) => setFormData({ ...formData, fineMetalWeight: e.target.value })}
                      placeholder="e.g. 1,000.05 g (32.152 oz t)"
                      style={{
                        width: '100%',
                        padding: '0.75rem 0.9rem',
                        border: '1px solid var(--corp-border-strong)',
                        borderRadius: '6px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.92rem',
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>
                </div>

                {/* Row 4: Furnace & Assayer */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.2rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--corp-text-primary)', marginBottom: '0.35rem' }}>
                      Melt Batch Number
                    </label>
                    <input
                      type="text"
                      value={formData.meltBatchId}
                      onChange={(e) => setFormData({ ...formData, meltBatchId: e.target.value })}
                      placeholder="e.g. BT-2026-412-A"
                      style={{
                        width: '100%',
                        padding: '0.75rem 0.9rem',
                        border: '1px solid var(--corp-border-strong)',
                        borderRadius: '6px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.92rem',
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--corp-text-primary)', marginBottom: '0.35rem' }}>
                      Furnace Induction Unit
                    </label>
                    <input
                      type="text"
                      value={formData.furnaceId}
                      onChange={(e) => setFormData({ ...formData, furnaceId: e.target.value })}
                      placeholder="e.g. Induction Unit 03 (Atmospheric Vacuum Shroud)"
                      style={{
                        width: '100%',
                        padding: '0.75rem 0.9rem',
                        border: '1px solid var(--corp-border-strong)',
                        borderRadius: '6px',
                        fontSize: '0.92rem',
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--corp-text-primary)', marginBottom: '0.35rem' }}>
                      Assayer ID &amp; Chief Signature
                    </label>
                    <input
                      type="text"
                      value={formData.chiefAssayer}
                      onChange={(e) => setFormData({ ...formData, chiefAssayer: e.target.value })}
                      placeholder="e.g. Dr. Tariq Al-Mansoor, CChem MRSC (SR-QA-109)"
                      style={{
                        width: '100%',
                        padding: '0.75rem 0.9rem',
                        border: '1px solid var(--corp-border-strong)',
                        borderRadius: '6px',
                        fontSize: '0.92rem',
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem', paddingTop: '1.2rem', borderTop: '1px solid var(--corp-border)' }}>
                  <button
                    type="button"
                    onClick={() => setActiveTab('inventory')}
                    className="btn btn-outline"
                  >
                    View Current Inventory
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn btn-navy"
                    style={{ minWidth: '220px', justifyContent: 'center' }}
                  >
                    {isSubmitting ? 'Writing to Vault DB...' : 'Sign & Record in Vault Database'}
                  </button>
                </div>

              </form>

            </div>

          </div>
        )}

        {/* ================================================================== */}
        {/* TAB 3: Executive Overview & KPIs */}
        {/* ================================================================== */}
        {activeTab === 'overview' && metrics && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.2rem', marginBottom: '2rem' }}>
              
              <div className="card" style={{ padding: '1.6rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--corp-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Total Gold in Vault</span>
                <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--corp-navy-primary)', margin: '0.3rem 0' }}>
                  {metrics.totalGoldKg} <span style={{ fontSize: '1rem', fontWeight: 600 }}>kg</span>
                </div>
                <span style={{ fontSize: '0.8rem', color: 'var(--corp-gold-primary)', fontWeight: 600 }}>
                  {metrics.totalGoldOz} Troy Ounces &bull; {metrics.goldBars} Cast / Minted Bars
                </span>
              </div>

              <div className="card" style={{ padding: '1.6rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--corp-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Total Fine Silver</span>
                <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--corp-text-primary)', margin: '0.3rem 0' }}>
                  {metrics.totalSilverKg} <span style={{ fontSize: '1rem', fontWeight: 600 }}>kg</span>
                </div>
                <span style={{ fontSize: '0.8rem', color: 'var(--corp-text-muted)' }}>
                  {metrics.silverBars} Silver Cast Bars (999.0+)
                </span>
              </div>

              <div className="card" style={{ padding: '1.6rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--corp-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Total Good Delivery Serials</span>
                <div style={{ fontSize: '2rem', fontWeight: 800, color: '#15803D', margin: '0.3rem 0' }}>
                  {metrics.totalBars}
                </div>
                <span style={{ fontSize: '0.8rem', color: 'var(--corp-text-muted)' }}>
                  Active &amp; Laser Hallmarked in Database
                </span>
              </div>

              <div className="card" style={{ padding: '1.6rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--corp-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Public Verifications Conducted</span>
                <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--corp-navy-primary)', margin: '0.3rem 0' }}>
                  {metrics.totalVerifications}
                </div>
                <span style={{ fontSize: '0.8rem', color: 'var(--corp-text-muted)' }}>
                  Tamper verification lookups
                </span>
              </div>

            </div>

            {/* Audit Log Table */}
            <div className="card" style={{ padding: '1.8rem' }}>
              <h4 style={{ fontSize: '1.15rem', color: 'var(--corp-navy-primary)', marginBottom: '1rem' }}>
                Recent Public Verification Activity
              </h4>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.84rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--corp-border)', color: 'var(--corp-text-muted)', fontSize: '0.72rem' }}>
                      <th style={{ padding: '0.6rem 0' }}>Timestamp</th>
                      <th style={{ padding: '0.6rem 0' }}>Queried Serial</th>
                      <th style={{ padding: '0.6rem 0' }}>IP Address</th>
                      <th style={{ padding: '0.6rem 0' }}>Audit Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(!metrics.recentActivity || metrics.recentActivity.length === 0) ? (
                      <tr>
                        <td colSpan="4" style={{ padding: '2.5rem 1rem', textAlign: 'center', color: 'var(--corp-text-muted)', fontSize: '0.85rem' }}>
                          No public verification logs recorded yet. Real-time audit activity will appear here as customers verify their serials.
                        </td>
                      </tr>
                    ) : (
                      metrics.recentActivity.map((act, i) => (
                        <tr key={i} style={{ borderBottom: '1px solid var(--corp-border)' }}>
                          <td style={{ padding: '0.7rem 0', color: 'var(--corp-text-muted)', fontFamily: 'var(--font-mono)' }}>{act.created_at}</td>
                          <td style={{ padding: '0.7rem 0', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{act.serial_number}</td>
                          <td style={{ padding: '0.7rem 0', color: 'var(--corp-text-secondary)', fontFamily: 'var(--font-mono)' }}>{act.ip_address}</td>
                          <td style={{ padding: '0.7rem 0' }}>
                            <span style={{
                              padding: '2px 6px',
                              borderRadius: '3px',
                              background: act.status === 'VERIFIED' ? '#DCFCE7' : '#FEE2E2',
                              color: act.status === 'VERIFIED' ? '#166534' : '#991B1B',
                              fontWeight: 700,
                              fontSize: '0.72rem'
                            }}>
                              {act.status}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* ================================================================== */}
        {/* TAB 4: QR Code & Certificate Label Generator */}
        {/* ================================================================== */}
        {activeTab === 'qr_labels' && (
          <div style={{ maxWidth: '820px', margin: '0 auto' }}>
            <div className="card" style={{ padding: '2.5rem' }}>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', borderBottom: '1px solid var(--corp-border)', paddingBottom: '1.2rem', marginBottom: '1.8rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.4rem', color: 'var(--corp-navy-primary)', margin: 0 }}>
                    Bullion Blister Pack QR Label Printer
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--corp-text-secondary)', marginTop: '4px' }}>
                    Select a registered bar to preview the laser-ready CertiCard / bar tag.
                  </p>
                </div>

                {labelBar && (
                  <button
                    onClick={() => window.print()}
                    className="btn btn-navy btn-sm"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                  >
                    <Printer size={15} />
                    <span>Print Thermal Label</span>
                  </button>
                )}
              </div>

              {bars.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                  <QrCode size={40} color="var(--corp-text-muted)" style={{ margin: '0 auto 0.8rem', display: 'block' }} />
                  <h4 style={{ color: 'var(--corp-navy-primary)', marginBottom: '0.4rem' }}>No Bullion Serials Available</h4>
                  <p style={{ color: 'var(--corp-text-secondary)', fontSize: '0.85rem', maxWidth: '420px', margin: '0 auto 1.2rem' }}>
                    Once you log genuine refinery pours in the inventory ledger, you will be able to preview and thermal-print laser CertiCard labels here.
                  </p>
                  <button
                    onClick={() => setActiveTab('add_bar')}
                    className="btn btn-navy btn-sm"
                  >
                    + Log New Ingot
                  </button>
                </div>
              ) : (
                <>
                  {/* Ingot Selector */}
                  <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--corp-text-primary)', marginBottom: '0.4rem' }}>
                      Choose Ingot to Print:
                    </label>
                    <select
                      value={labelBar?.serialNumber || ''}
                      onChange={(e) => {
                        const found = bars.find(b => b.serialNumber === e.target.value);
                        if (found) setLabelBar(found);
                      }}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid var(--corp-border-strong)',
                    borderRadius: '6px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.9rem'
                  }}
                >
                  {bars.map(b => (
                    <option key={b.serialNumber} value={b.serialNumber}>
                      {b.serialNumber} — {b.productName} ({b.certifiedFineness})
                    </option>
                  ))}
                </select>
              </div>

              {/* Physical Card Preview */}
              {labelBar && (
                <div style={{
                  background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
                  borderRadius: '12px',
                  padding: '2rem',
                  color: '#FFFFFF',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
                  border: '1px solid rgba(212, 175, 55, 0.4)',
                  position: 'relative'
                }}>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid rgba(255,255,255,0.12)', paddingBottom: '1.2rem', marginBottom: '1.2rem' }}>
                    <div>
                      <SimhaBrandLogo size={42} variant="header" lightMode={false} showBadge={false} />
                      <span style={{ display: 'block', fontSize: '0.72rem', color: '#94A3B8', fontFamily: 'var(--font-mono)', marginTop: '4px' }}>
                        ISO/IEC 17025 CERTIFIED FIRE ASSAY
                      </span>
                    </div>

                    <div style={{ textAlign: 'right' }}>
                      <span style={{ fontSize: '0.7rem', color: 'var(--corp-gold-bright)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                        GOOD DELIVERY CERTIFIED
                      </span>
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.25rem', fontWeight: 800, color: '#FFFFFF', marginTop: '2px' }}>
                        {labelBar.serialNumber}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '1.4rem' }}>
                    <div style={{ background: 'rgba(255,255,255,0.06)', padding: '0.75rem', borderRadius: '6px' }}>
                      <span style={{ fontSize: '0.68rem', color: '#94A3B8' }}>PRODUCT</span>
                      <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#FFFFFF', marginTop: '2px' }}>{labelBar.productName}</div>
                    </div>

                    <div style={{ background: 'rgba(255,255,255,0.06)', padding: '0.75rem', borderRadius: '6px' }}>
                      <span style={{ fontSize: '0.68rem', color: '#94A3B8' }}>FIRE ASSAY FINENESS</span>
                      <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--corp-gold-bright)', fontFamily: 'var(--font-mono)', marginTop: '2px' }}>
                        {labelBar.certifiedFineness}
                      </div>
                    </div>

                    <div style={{ background: 'rgba(255,255,255,0.06)', padding: '0.75rem', borderRadius: '6px' }}>
                      <span style={{ fontSize: '0.68rem', color: '#94A3B8' }}>GROSS WEIGHT</span>
                      <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#FFFFFF', fontFamily: 'var(--font-mono)', marginTop: '2px' }}>
                        {labelBar.grossWeight}
                      </div>
                    </div>

                    <div style={{ background: 'rgba(255,255,255,0.06)', padding: '0.75rem', borderRadius: '6px' }}>
                      <span style={{ fontSize: '0.68rem', color: '#94A3B8' }}>MELT BATCH ID</span>
                      <div style={{ fontSize: '0.85rem', color: '#E2E8F0', fontFamily: 'var(--font-mono)', marginTop: '2px' }}>
                        {labelBar.meltBatchId}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', borderTop: '1px solid rgba(255,255,255,0.12)', paddingTop: '1rem' }}>
                    <div>
                      <span style={{ fontSize: '0.72rem', color: '#94A3B8', display: 'block' }}>CHIEF ASSAYER SIGN-OFF</span>
                      <strong style={{ fontSize: '0.85rem', color: '#FFFFFF' }}>{labelBar.chiefAssayer}</strong>
                    </div>

                    <div style={{ background: '#FFFFFF', padding: '0.4rem 0.8rem', borderRadius: '4px', color: 'var(--corp-navy-primary)', fontFamily: 'var(--font-mono)', fontSize: '0.78rem', fontWeight: 700 }}>
                      URL: simharefinery.com/verify?serial={labelBar.serialNumber}
                    </div>
                  </div>

                </div>
              )}
            </>
          )}

            </div>
          </div>
        )}

      </div>

      {/* Custody Movement Modal */}
      {custodyModalBar && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 3500,
          background: 'rgba(10, 17, 30, 0.8)',
          backdropFilter: 'blur(6px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.2rem'
        }}>
          <div style={{
            background: '#FFFFFF',
            borderRadius: '10px',
            maxWidth: '520px',
            width: '100%',
            padding: '2rem',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35)',
            border: '1px solid var(--corp-border)'
          }}>
            <h3 style={{ fontSize: '1.3rem', color: 'var(--corp-navy-primary)', marginTop: 0 }}>
              Add Custody Event for {custodyModalBar.serialNumber}
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--corp-text-secondary)', marginBottom: '1.2rem' }}>
              Log an official transport, security seal check, or vault relocation.
            </p>

            <form onSubmit={handleAddCustodyStep} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--corp-text-primary)', marginBottom: '0.35rem' }}>
                  Custodial Milestone Event
                </label>
                <input
                  type="text"
                  required
                  value={custodyEventTitle}
                  onChange={(e) => setCustodyEventTitle(e.target.value)}
                  placeholder="e.g. Transferred to Depository Vault"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid var(--corp-border-strong)',
                    borderRadius: '6px',
                    fontSize: '0.9rem',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--corp-text-primary)', marginBottom: '0.35rem' }}>
                  Location / Carrier
                </label>
                <input
                  type="text"
                  required
                  value={custodyLocation}
                  onChange={(e) => setCustodyLocation(e.target.value)}
                  placeholder="e.g. Dubai Central Depository Vault"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid var(--corp-border-strong)',
                    borderRadius: '6px',
                    fontSize: '0.9rem',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.8rem', marginTop: '1rem' }}>
                <button
                  type="button"
                  onClick={() => setCustodyModalBar(null)}
                  className="btn btn-outline"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-navy"
                >
                  Save to Custody Chain
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Password Change Modal */}
      {isPasswordModalOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 3500,
          background: 'rgba(10, 17, 30, 0.8)',
          backdropFilter: 'blur(6px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.2rem'
        }}>
          <div style={{
            background: '#FFFFFF',
            borderRadius: '10px',
            maxWidth: '460px',
            width: '100%',
            padding: '2.2rem',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35)',
            border: '1px solid var(--corp-border)'
          }}>
            <h3 style={{ fontSize: '1.3rem', color: 'var(--corp-navy-primary)', marginTop: 0 }}>
              Update Master Security Password
            </h3>
            <p style={{ fontSize: '0.84rem', color: 'var(--corp-text-secondary)', marginBottom: '1.2rem' }}>
              Set a strong, private password known only to you for user: <strong>{currentUser?.username}</strong>.
            </p>

            {passwordStatusMsg && (
              <div style={{ padding: '0.75rem', background: '#DCFCE7', border: '1px solid #86EFAC', color: '#166534', borderRadius: '6px', fontSize: '0.84rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <CheckCircle2 size={16} />
                {passwordStatusMsg}
              </div>
            )}

            {passwordStatusError && (
              <div style={{ padding: '0.75rem', background: '#FEF2F2', border: '1px solid #FCA5A5', color: '#991B1B', borderRadius: '6px', fontSize: '0.84rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <AlertCircle size={16} />
                {passwordStatusError}
              </div>
            )}

            <form onSubmit={handleChangePassword} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--corp-text-primary)', marginBottom: '0.35rem' }}>
                  Current Password *
                </label>
                <input
                  type="password"
                  required
                  value={currentPasswordInput}
                  onChange={(e) => setCurrentPasswordInput(e.target.value)}
                  placeholder="Enter current password"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid var(--corp-border-strong)',
                    borderRadius: '6px',
                    fontSize: '0.9rem',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--corp-text-primary)', marginBottom: '0.35rem' }}>
                  New Secret Password *
                </label>
                <input
                  type="password"
                  required
                  value={newPasswordInput}
                  onChange={(e) => setNewPasswordInput(e.target.value)}
                  placeholder="Min 8 characters"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid var(--corp-border-strong)',
                    borderRadius: '6px',
                    fontSize: '0.9rem',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--corp-text-primary)', marginBottom: '0.35rem' }}>
                  Confirm New Password *
                </label>
                <input
                  type="password"
                  required
                  value={confirmPasswordInput}
                  onChange={(e) => setConfirmPasswordInput(e.target.value)}
                  placeholder="Re-enter new password"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid var(--corp-border-strong)',
                    borderRadius: '6px',
                    fontSize: '0.9rem',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.8rem', marginTop: '1rem' }}>
                <button
                  type="button"
                  onClick={() => setIsPasswordModalOpen(false)}
                  className="btn btn-outline"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isChangingPassword}
                  className="btn btn-navy"
                >
                  {isChangingPassword ? 'Updating...' : 'Save New Password'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
