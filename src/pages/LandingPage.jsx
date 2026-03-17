import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, Shield, Database, ChevronRight, Check } from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', background: '#0a0e17', color: '#fff', fontFamily: 'Inter, Outfit, sans-serif' }}>
      
      {/* Header */}
      <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50, background: 'rgba(10,14,23,0.8)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255,255,255,0.05)', padding: '0 24px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg, #00d1ff, #bd00ff)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>D</div>
            <span style={{ fontWeight: 700, fontSize: 20 }}>DataStack</span>
          </div>
          <div style={{ display: 'flex', gap: 32, fontSize: 14, color: '#aaa' }}>
            <a href="#features" style={{ color: '#aaa', textDecoration: 'none' }}>Features</a>
            <a href="#pricing" style={{ color: '#aaa', textDecoration: 'none' }}>Pricing</a>
            <a href="#docs" style={{ color: '#aaa', textDecoration: 'none' }}>Docs</a>
          </div>
          <button onClick={() => navigate('/login')} style={{ padding: '8px 20px', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 24, background: 'transparent', color: '#fff', cursor: 'pointer', fontSize: 14 }}>
            Sign In
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ paddingTop: 140, paddingBottom: 80, textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 700, height: 700, background: 'rgba(189,0,255,0.12)', borderRadius: '50%', filter: 'blur(100px)', pointerEvents: 'none' }} />
        <div style={{ position: 'relative', maxWidth: 800, margin: '0 auto', padding: '0 24px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '4px 12px', borderRadius: 24, border: '1px solid rgba(189,0,255,0.4)', background: 'rgba(189,0,255,0.1)', color: '#bd00ff', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 2, marginBottom: 24 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#bd00ff' }} />
            Quantifiable Visibility v2.0
          </div>
          <h1 style={{ fontSize: 'clamp(36px, 6vw, 72px)', fontWeight: 800, lineHeight: 1.1, marginBottom: 24, letterSpacing: '-1px' }}>
            Data-Driven <br/>
            <span style={{ background: 'linear-gradient(90deg, #00d1ff, #bd00ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Dashboard PRD</span>
          </h1>
          <p style={{ fontSize: 18, color: '#888', maxWidth: 540, margin: '0 auto 40px', lineHeight: 1.7 }}>
            Unleash the power of real-time ingest, entity resolution, and deep temporal analysis. The world's most beautiful analytics engine.
          </p>
          <button onClick={() => navigate('/login')} style={{ padding: '14px 32px', background: 'linear-gradient(90deg, #00d1ff, #bd00ff)', border: 'none', borderRadius: 32, color: '#fff', fontWeight: 700, fontSize: 16, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 8, boxShadow: '0 0 30px rgba(189,0,255,0.3)' }}>
            Explore the Engine <ChevronRight size={18} />
          </button>
        </div>
      </section>

      {/* Features */}
      <section id="features" style={{ padding: '80px 24px', background: 'rgba(18,22,32,0.6)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', fontSize: 32, fontWeight: 700, marginBottom: 48 }}>Core Specifications</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
            {[
              { icon: <Zap size={24} />, title: 'Real-time Ingest', desc: 'High-throughput event streaming with sub-millisecond latency. Built for scale.', color: '#00d1ff' },
              { icon: <Database size={24} />, title: 'Entity Resolution', desc: 'Deterministic matching algorithms that unify disparate data streams instantly.', color: '#bd00ff' },
              { icon: <Shield size={24} />, title: 'Temporal Analysis', desc: 'Point-in-time querying and historical replay capabilities out of the box.', color: '#888' },
            ].map((f) => (
              <div key={f.title} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 20, padding: 32 }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: `${f.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: f.color, marginBottom: 20 }}>{f.icon}</div>
                <h3 style={{ fontSize: 20, fontWeight: 600, marginBottom: 10 }}>{f.title}</h3>
                <p style={{ color: '#777', fontSize: 14, lineHeight: 1.7 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" style={{ padding: '100px 24px' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 800, marginBottom: 12 }}>Pricing that scales with you</h2>
            <p style={{ color: '#777', fontSize: 16 }}>Start free, upgrade when you need the power.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24, alignItems: 'center' }}>
            
            {/* Free */}
            <PricingCard
              name="Basic" price="$0" period="/mo"
              desc="Perfect for indie devs and side projects."
              features={['Standard Metrics', '24h Data History', 'Community Support']}
              ctaLabel="Get Started Free" ctaColor="#fff" ctaBg="transparent" ctaBorder="rgba(255,255,255,0.2)"
              onCta={() => navigate('/login')}
              accentColor="#00d1ff"
            />

            {/* Pro — highlighted */}
            <PricingCard
              name="Pro" price="$5" period="/mo"
              desc="Everything you need for production workloads."
              features={['Everything in Basic', 'Live Stream Ticker', 'Advanced Analytics', 'Priority Sync Engine']}
              ctaLabel="Start Pro Trial" ctaColor="#fff" ctaBg="linear-gradient(90deg,#00d1ff,#bd00ff)" ctaBorder="transparent"
              onCta={() => navigate('/login')}
              highlighted accentColor="#bd00ff" badge="Most Popular"
            />

            {/* Enterprise */}
            <PricingCard
              name="Enterprise" price="Custom" period=""
              desc="For large-scale mission-critical systems."
              features={['Everything in Pro', 'Full-scale White-label', 'Custom Data Connectors', 'Dedicated Support SLA']}
              ctaLabel="Contact Sales" ctaColor="#fff" ctaBg="rgba(255,255,255,0.05)" ctaBorder="rgba(255,255,255,0.1)"
              onCta={() => {}}
              accentColor="#888"
            />
          </div>
        </div>
      </section>

      {/* Docs */}
      <section id="docs" style={{ padding: '80px 24px', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <h2 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8 }}>API &amp; Integration Documentation</h2>
          <p style={{ color: '#777', marginBottom: 40 }}>Developer-first tooling with beautifully designed interfaces.</p>
          <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
            <div style={{ minWidth: 180 }}>
              {['Authentication', 'Ingest API', 'Webhooks', 'Entity Schemas'].map((t, i) => (
                <div key={t} style={{ padding: '8px 16px', marginBottom: 4, borderLeft: i === 1 ? '2px solid #00d1ff' : '2px solid transparent', color: i === 1 ? '#00d1ff' : '#777', background: i === 1 ? 'rgba(0,209,255,0.05)' : 'transparent', fontSize: 14, cursor: 'pointer' }}>{t}</div>
              ))}
            </div>
            <div style={{ flex: 1, minWidth: 280, background: '#0a0a0f', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, overflow: 'hidden' }}>
              <div style={{ display: 'flex', gap: 8, padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(255,255,255,0.03)', alignItems: 'center' }}>
                <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f56' }} />
                <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#febc2e' }} />
                <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#27c93f' }} />
                <span style={{ color: '#555', fontSize: 12, fontFamily: 'monospace', marginLeft: 12 }}>POST /v2/ingest/events</span>
              </div>
              <pre style={{ padding: 24, fontSize: 13, fontFamily: 'monospace', color: '#ccc', lineHeight: 1.8, margin: 0, overflowX: 'auto' }}>
{`curl -X POST https://api.datastack.dev/v2/ingest \\
  -H "Authorization: Bearer ds_live_xyz..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "event_type": "user_signup",
    "timestamp": 1710689423,
    "properties": {
      "plan": "pro_tier",
      "source": "landing_page"
    }
  }'`}
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: '40px 24px', borderTop: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }}>
        <p style={{ color: '#444', fontSize: 13 }}>© 2026 DataStack Inc. · <a href="#" style={{ color: '#555', textDecoration: 'none' }}>Privacy</a> · <a href="#" style={{ color: '#555', textDecoration: 'none' }}>Terms</a></p>
      </footer>
    </div>
  );
}

function PricingCard({ name, price, period, desc, features, ctaLabel, ctaColor, ctaBg, ctaBorder, onCta, highlighted, accentColor, badge }) {
  return (
    <div style={{
      background: highlighted ? 'rgba(22,27,40,1)' : 'rgba(255,255,255,0.02)',
      border: highlighted ? `1px solid #bd00ff` : '1px solid rgba(255,255,255,0.06)',
      borderRadius: 24,
      padding: '40px 32px',
      position: 'relative',
      boxShadow: highlighted ? '0 0 50px rgba(189,0,255,0.1)' : 'none',
      transform: highlighted ? 'translateY(-8px)' : 'none',
      display: 'flex', flexDirection: 'column', height: '100%',
    }}>
      {badge && (
        <div style={{ position: 'absolute', top: -14, left: '50%', transform: 'translateX(-50%)', background: 'linear-gradient(90deg, #00d1ff, #bd00ff)', padding: '4px 16px', borderRadius: 24, fontSize: 11, fontWeight: 800, letterSpacing: 1, textTransform: 'uppercase' }}>
          {badge}
        </div>
      )}
      <div style={{ color: accentColor, fontWeight: 600, fontSize: 15, marginBottom: 12 }}>{name}</div>
      <div style={{ display: 'flex', alignItems: 'baseline', marginBottom: 12 }}>
        <span style={{ fontSize: 48, fontWeight: 800 }}>{price}</span>
        <span style={{ color: '#666', fontSize: 16, marginLeft: 4 }}>{period}</span>
      </div>
      <p style={{ color: '#777', fontSize: 13, marginBottom: 28, lineHeight: 1.6 }}>{desc}</p>
      <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 32px', flex: 1 }}>
        {features.map(f => (
          <li key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#bbb', fontSize: 14, marginBottom: 12 }}>
            <Check size={16} style={{ color: accentColor, flexShrink: 0 }} /> {f}
          </li>
        ))}
      </ul>
      <button onClick={onCta} style={{ padding: '12px 0', width: '100%', border: `1px solid ${ctaBorder}`, borderRadius: 14, background: ctaBg, color: ctaColor, fontWeight: 600, fontSize: 14, cursor: 'pointer' }}>
        {ctaLabel}
      </button>
    </div>
  );
}
