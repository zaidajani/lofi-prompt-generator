'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music, Cloud, Heart, RefreshCw, Copy, Check, Sparkles, Volume2 } from 'lucide-react';

const WEATHERS = [
  'Sunny & Bright', 'Stormy & Thundering', 'Foggy & Hazy', 
  'Rainy & Gentle', 'Snowy & Quiet', 'Sunset & Golden', 'Desert & Dry'
];

const MOODS = [
  'Ethereal', 'Dark & Intense', 'Uplifting', 'Lo-fi & Chill', 
  'Cinematic', 'Minimalist', 'Nostalgic', 'Futuristic'
];

export default function Home() {
  const [weather, setWeather] = useState('');
  const [mood, setMood] = useState('');
  const [script, setScript] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const generateMusicPrompt = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!weather || !mood) return;

    setIsLoading(true);
    setScript('');
    setError('');
    
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ weather, mood }),
      });

      const data = await response.json();
      
      if (response.ok) {
        setScript(data.script);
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
    navigator.clipboard.writeText(script);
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
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem', gap: '1rem' }}>
            <Music size={32} color="var(--primary)" />
            <Sparkles size={32} color="var(--sunset)" />
          </div>
          <h1>AtmosGen</h1>
          <p className="subtitle">Craft the perfect AI music prompt based on atmosphere and emotion.</p>
        </header>

        <form onSubmit={generateMusicPrompt}>
          <div className="input-container">
            <div className="form-group">
              <label style={{ display: 'block', marginBottom: '0.8rem', fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                WEATHER
              </label>
              <select 
                value={weather} 
                onChange={(e) => setWeather(e.target.value)}
                disabled={isLoading}
              >
                <option value="">Select weather...</option>
                {WEATHERS.map(w => <option key={w} value={w}>{w}</option>)}
              </select>
              <div style={{ position: 'absolute', right: '15px', top: '70%', transform: 'translateY(-50%)', opacity: 0.3, pointerEvents: 'none' }}>
                <Cloud size={18} />
              </div>
            </div>

            <div className="form-group">
              <label style={{ display: 'block', marginBottom: '0.8rem', fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                MOOD
              </label>
              <select 
                value={mood} 
                onChange={(e) => setMood(e.target.value)}
                disabled={isLoading}
              >
                <option value="">Select mood...</option>
                {MOODS.map(m => <option key={m} value={m}>{m}</option>)}
              </select>
              <div style={{ position: 'absolute', right: '15px', top: '70%', transform: 'translateY(-50%)', opacity: 0.3, pointerEvents: 'none' }}>
                <Heart size={18} />
              </div>
            </div>
          </div>
          
          <button type="submit" disabled={isLoading || !weather || !mood}>
            {isLoading ? (
              <>
                <RefreshCw size={20} className="spinner" />
                Composing prompt...
              </>
            ) : (
              <>
                <Volume2 size={20} />
                Generate Music Prompt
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
                <Music size={32} color="white" />
              </div>
              <p style={{ fontStyle: 'italic', color: 'var(--text-muted)' }}>
                Parsing sounds and textures...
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

          {script && !isLoading && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="script-result"
            >
              <div className="script-container">
                {script}
              </div>
              
              <div className="actions">
                <button 
                  onClick={() => generateMusicPrompt()} 
                  className="btn-secondary"
                >
                  <RefreshCw size={18} />
                  Re-compose
                </button>
                <button 
                  onClick={copyToClipboard}
                  className="btn-secondary"
                >
                  {copied ? <Check size={18} /> : <Copy size={18} />}
                  {copied ? 'Copied!' : 'Copy Prompt'}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} AtmosGen. Frequency is everything.</p>
        <p style={{ marginTop: '0.5rem', fontSize: '0.8rem' }}>Optimized for Suno, Udio, and MusicLM.</p>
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
