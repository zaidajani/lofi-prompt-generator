'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Copy, Check, BookOpen, Baby, Wand2, RefreshCw } from 'lucide-react';

export default function Home() {
  const [text, setText] = useState('');
  const [simplified, setSimplified] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const simplifyText = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!text.trim()) return;

    setIsLoading(true);
    setSimplified('');
    setError('');
    
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });

      const data = await response.json();
      
      if (response.ok) {
        setSimplified(data.simplifiedText);
      } else {
        setError(data.error || 'Something went wrong. Please try again.');
      }
    } catch {
      setError('Connection error. Please check your internet and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(simplified);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="container"
      >
        <header>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem', gap: '1rem' }}>
            <motion.div
              animate={{ rotate: [0, -10, 10, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
            >
              <Baby size={40} color="var(--primary)" />
            </motion.div>
            <BookOpen size={40} color="var(--accent)" />
          </div>
          <h1>SimplyPut</h1>
          <p className="subtitle">Paste complex science or legalese, and watch it become child's play.</p>
        </header>

        <form onSubmit={simplifyText}>
          <div className="input-container">
            <div className="form-group">
              <label style={{ display: 'block', marginBottom: '0.8rem', fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '1px' }}>
                Complex Text
              </label>
              <textarea 
                placeholder="Paste your complex paragraph here (e.g., Quantum entanglement is a physical phenomenon...)"
                value={text} 
                onChange={(e) => setText(e.target.value)}
                disabled={isLoading}
              />
            </div>
          </div>
          
          <button type="submit" disabled={isLoading || !text.trim()}>
            {isLoading ? (
              <>
                <RefreshCw size={20} className="spinner" />
                Translating to simple...
              </>
            ) : (
              <>
                <Wand2 size={20} />
                Simplify for a Child
              </>
            )}
          </button>
        </form>

        <AnimatePresence>
          {isLoading && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="loading-container"
            >
              <div className="leaf">
                <Sparkles size={32} color="white" />
              </div>
              <p style={{ fontStyle: 'italic', color: 'var(--text-muted)' }}>
                Removing the big words...
              </p>
            </motion.div>
          )}

          {error && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{ color: '#d63031', textAlign: 'center', marginTop: '1.5rem', padding: '1rem', background: '#fff0f0', borderRadius: '10px' }}
            >
              {error}
            </motion.div>
          )}

          {simplified && !isLoading && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="script-result"
            >
              <div className="script-container">
                {simplified}
              </div>
              
              <div className="actions">
                <button 
                  onClick={() => simplifyText()} 
                  className="btn-secondary"
                >
                  <RefreshCw size={18} />
                  Retry
                </button>
                <button 
                  onClick={copyToClipboard}
                  className="btn-secondary"
                >
                  {copied ? <Check size={18} /> : <Copy size={18} />}
                  {copied ? 'Copied!' : 'Copy Explanation'}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} SimplyPut AI. Making knowledge accessible to everyone.</p>
        <p style={{ marginTop: '0.5rem', fontSize: '0.8rem' }}>Powered by GPT-4o Mini.</p>
      </footer>

      <style jsx global>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .spinner {
          animation: spin 2s linear infinite;
        }
      `}</style>
    </main>
  );
}
