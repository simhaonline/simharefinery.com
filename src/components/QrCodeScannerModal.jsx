import React, { useEffect, useRef, useState } from 'react';
import jsQR from 'jsqr';
import { Camera, X, Upload, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function QrCodeScannerModal({ isOpen, onClose, onScanSuccess }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [cameraError, setCameraError] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [detectedCode, setDetectedCode] = useState(null);
  const animationFrameId = useRef(null);
  const streamRef = useRef(null);

  // Audio confirmation beep using Web Audio API
  const playBeep = () => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime); // A5 note
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } catch {
      // Audio context may be restricted before user gesture
    }
  };

  const parseSerialFromText = (text) => {
    if (!text) return null;
    const clean = text.trim();
    // Check if it's a full URL with ?serial= or /verify/
    try {
      if (clean.startsWith('http://') || clean.startsWith('https://')) {
        const url = new URL(clean);
        const fromParam = url.searchParams.get('serial');
        if (fromParam) return fromParam.trim();
        const pathParts = url.pathname.split('/');
        const lastPart = pathParts[pathParts.length - 1];
        if (lastPart && (lastPart.startsWith('SR-') || lastPart.includes('-'))) {
          return lastPart.trim();
        }
      }
    } catch {
      // Not a standard URL, treat as raw text
    }
    return clean;
  };

  const stopCamera = () => {
    if (animationFrameId.current) {
      cancelAnimationFrame(animationFrameId.current);
      animationFrameId.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsScanning(false);
  };

  const startCamera = async () => {
    setCameraError(null);
    setDetectedCode(null);
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Camera access is not supported by your browser.');
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } }
      });

      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.setAttribute('playsinline', 'true');
        await videoRef.current.play();
        setIsScanning(true);
        scanFrame();
      }
    } catch (err) {
      console.warn('Camera initialization error:', err);
      setCameraError(err.message || 'Unable to access camera. Please allow camera permissions or upload an image.');
      setIsScanning(false);
    }
  };

  const scanFrame = () => {
    if (!videoRef.current || !canvasRef.current || videoRef.current.readyState !== videoRef.current.HAVE_ENOUGH_DATA) {
      animationFrameId.current = requestAnimationFrame(scanFrame);
      return;
    }

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const code = jsQR(imageData.data, imageData.width, imageData.height, {
      inversionAttempts: 'dontInvert'
    });

    if (code && code.data) {
      const serial = parseSerialFromText(code.data);
      if (serial) {
        playBeep();
        setDetectedCode(serial);
        stopCamera();
        setTimeout(() => {
          onScanSuccess(serial);
          onClose();
        }, 500);
        return;
      }
    }

    animationFrameId.current = requestAnimationFrame(scanFrame);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height);

        if (code && code.data) {
          const serial = parseSerialFromText(code.data);
          playBeep();
          setDetectedCode(serial);
          setTimeout(() => {
            onScanSuccess(serial);
            onClose();
          }, 400);
        } else {
          setCameraError('No valid QR code or ingot barcode detected in this image.');
        }
      };
      img.src = event.target?.result;
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    if (isOpen) {
      startCamera();
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 3000,
      background: 'rgba(10, 17, 30, 0.85)',
      backdropFilter: 'blur(8px)',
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
        overflow: 'hidden',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35)',
        border: '1px solid var(--corp-border)',
        position: 'relative'
      }}>
        
        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '1.25rem 1.5rem',
          borderBottom: '1px solid var(--corp-border)',
          background: 'var(--corp-navy-primary)',
          color: '#FFFFFF'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Camera size={20} color="var(--corp-gold-bright)" />
            <h3 style={{ margin: 0, fontSize: '1.1rem', color: '#FFFFFF', fontWeight: 600 }}>
              Scan Bullion QR Code
            </h3>
          </div>
          <button
            onClick={() => { stopCamera(); onClose(); }}
            style={{
              background: 'rgba(255,255,255,0.12)',
              border: 'none',
              borderRadius: '50%',
              width: '32px',
              height: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#FFFFFF'
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Viewfinder Area */}
        <div style={{
          position: 'relative',
          width: '100%',
          height: '320px',
          background: '#0B1120',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden'
        }}>
          <video
            ref={videoRef}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: cameraError ? 'none' : 'block'
            }}
          />
          <canvas ref={canvasRef} style={{ display: 'none' }} />

          {/* Luxury Reticle Overlay */}
          {!cameraError && (
            <div style={{
              position: 'absolute',
              width: '210px',
              height: '210px',
              border: '2px solid rgba(212, 175, 55, 0.75)',
              borderRadius: '12px',
              boxShadow: '0 0 0 9999px rgba(10, 17, 30, 0.4)',
              pointerEvents: 'none',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: '8px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ width: '16px', height: '16px', borderTop: '3px solid var(--corp-gold-bright)', borderLeft: '3px solid var(--corp-gold-bright)' }} />
                <span style={{ width: '16px', height: '16px', borderTop: '3px solid var(--corp-gold-bright)', borderRight: '3px solid var(--corp-gold-bright)' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ width: '16px', height: '16px', borderBottom: '3px solid var(--corp-gold-bright)', borderLeft: '3px solid var(--corp-gold-bright)' }} />
                <span style={{ width: '16px', height: '16px', borderBottom: '3px solid var(--corp-gold-bright)', borderRight: '3px solid var(--corp-gold-bright)' }} />
              </div>
            </div>
          )}

          {/* Success Overlay */}
          {detectedCode && (
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(22, 101, 52, 0.88)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.8rem',
              color: '#FFFFFF'
            }}>
              <CheckCircle2 size={46} color="#4ADE80" />
              <div style={{ fontSize: '1.1rem', fontWeight: 700 }}>QR Code Detected</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.95rem', background: 'rgba(0,0,0,0.3)', padding: '0.4rem 1rem', borderRadius: '4px' }}>
                {detectedCode}
              </div>
            </div>
          )}

          {/* Error Message */}
          {cameraError && (
            <div style={{
              padding: '2rem',
              textAlign: 'center',
              color: '#CBD5E1',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.75rem'
            }}>
              <AlertCircle size={36} color="#F59E0B" />
              <p style={{ margin: 0, fontSize: '0.92rem' }}>{cameraError}</p>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div style={{
          padding: '1.25rem 1.5rem',
          background: 'var(--corp-canvas-warm)',
          borderTop: '1px solid var(--corp-border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          flexWrap: 'wrap'
        }}>
          <span style={{ fontSize: '0.82rem', color: 'var(--corp-text-muted)' }}>
            Align CertiCard QR code inside the box
          </span>

          <label style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '0.82rem',
            fontWeight: 600,
            padding: '0.5rem 0.9rem',
            borderRadius: '6px',
            background: '#FFFFFF',
            border: '1px solid var(--corp-border-strong)',
            color: 'var(--corp-navy-primary)',
            cursor: 'pointer'
          }}>
            <Upload size={14} />
            Upload QR Image
            <input
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              style={{ display: 'none' }}
            />
          </label>
        </div>

      </div>
    </div>
  );
}
