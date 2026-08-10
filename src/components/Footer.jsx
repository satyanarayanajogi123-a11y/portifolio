import React from 'react';
import { ArrowUp, Terminal, Code2 } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        backgroundColor: '#070A11',
        borderTop: '1px solid var(--border-color)',
        padding: '40px 0',
        marginTop: '60px',
      }}
    >
      <div className="container" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, var(--primary-emerald), var(--primary-cyan))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#042F2E',
            }}
          >
            <Terminal size={16} strokeWidth={2.5} />
          </div>
          <span style={{ fontWeight: 700, fontFamily: 'var(--font-mono)', fontSize: '0.95rem', color: 'var(--text-main)' }}>
            Jogi Veera Venkata Satyanarayana
          </span>
        </div>

        <p style={{ color: 'var(--text-subtle)', fontSize: '0.85rem' }}>
          © {new Date().getFullYear()} • Java Full Stack Developer Portfolio • Built with React & Vite
        </p>

        <button
          onClick={scrollToTop}
          className="btn btn-secondary"
          style={{ padding: '8px 14px', fontSize: '0.85rem' }}
          aria-label="Back to top"
        >
          Back to top <ArrowUp size={14} />
        </button>
      </div>
    </footer>
  );
}
