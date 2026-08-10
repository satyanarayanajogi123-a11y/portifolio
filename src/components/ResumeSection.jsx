import React from 'react';
import { FileText, Download, Eye, CheckCircle2, FileCheck } from 'lucide-react';

export default function ResumeSection() {
  return (
    <section id="resume" className="section-padding" style={{ backgroundColor: 'rgba(19, 27, 46, 0.4)' }}>
      <div className="container">
        <div className="section-subtitle">
          <FileText size={15} /> // 07. Official Documentation
        </div>
        <h2 className="section-title">Resume & ATS Document</h2>
        <p className="section-desc">
          Download or view my authentic ATS-formatted resume detailing academic record, full-stack projects, and certified skills.
        </p>

        <div
          className="glass-card"
          style={{
            maxWidth: '850px',
            margin: '0 auto',
            padding: '24px',
            border: '1px solid var(--border-highlight)',
            background: 'linear-gradient(145deg, rgba(19, 27, 46, 0.9), rgba(11, 15, 23, 0.95))',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '20px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  borderRadius: '14px',
                  background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(6, 182, 212, 0.2))',
                  border: '1px solid rgba(16, 185, 129, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--primary-emerald)',
                  flexShrink: 0,
                }}
              >
                <FileCheck size={26} />
              </div>
              <div style={{ minWidth: 0, flex: 1 }}>
                <h3 style={{ fontSize: 'clamp(1.1rem, 3vw, 1.3rem)', fontWeight: 800, marginBottom: '2px', wordBreak: 'break-word' }}>
                  Satyanarayana_ATS_resume.pdf
                </h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  Official Resume Document • Java Full Stack Developer Profile
                </p>
                <div style={{ display: 'flex', gap: '6px', marginTop: '6px', flexWrap: 'wrap' }}>
                  <span className="badge" style={{ fontSize: '0.72rem' }}>ATS Optimized</span>
                  <span className="badge badge-cyan" style={{ fontSize: '0.72rem' }}>PDF Format</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', width: '100%', maxWidth: '320px' }}>
              <a
                href={`${import.meta.env.BASE_URL}Satyanarayana_ATS_resume.pdf`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
                style={{ flex: '1 1 120px' }}
              >
                <Eye size={16} /> View PDF
              </a>

              <a
                href={`${import.meta.env.BASE_URL}Satyanarayana_ATS_resume.pdf`}
                download="Satyanarayana_ATS_resume.pdf"
                className="btn btn-primary"
                style={{ flex: '1 1 140px' }}
              >
                <Download size={16} /> Download Resume
              </a>
            </div>
          </div>

          <div
            style={{
              marginTop: '24px',
              paddingTop: '18px',
              borderTop: '1px solid var(--border-color)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 180px), 1fr))',
              gap: '12px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '0.82rem' }}>
              <CheckCircle2 size={15} style={{ color: 'var(--primary-emerald)', flexShrink: 0 }} /> Recruiter & ATS Friendly
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '0.82rem' }}>
              <CheckCircle2 size={15} style={{ color: 'var(--primary-emerald)', flexShrink: 0 }} /> Verified Contact Information
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '0.82rem' }}>
              <CheckCircle2 size={15} style={{ color: 'var(--primary-emerald)', flexShrink: 0 }} /> Verified Education & CGPA
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
