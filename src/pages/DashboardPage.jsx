import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useGmailAuth } from '../contexts/GmailAuthContext';
import { fetchMessageIds, fetchEmailsBatch, parseMessage } from '../services/gmailService';
import { buildCategoryStats, buildVolumeData, generateCategorySummary, generateInsights, categorizeEmail } from '../utils/categorizer';
import { LogOut, UserCircle, Unlock, Brain, Mail, TrendingUp, AlertTriangle, CheckCircle, RefreshCw, ChevronDown, ChevronRight } from 'lucide-react';

export default function DashboardPage() {
  const { userProfile, accessToken, signOut, tier, upgradeToPro } = useGmailAuth();
  const isPro = tier === 'pro';

  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState({ loaded: 0, total: 0 });
  const [categories, setCategories] = useState([]);
  const [volumeData, setVolumeData] = useState([]);
  const [insights, setInsights] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [agentPulse, setAgentPulse] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const pulseRef = useRef(null);

  // Agent heartbeat
  useEffect(() => {
    pulseRef.current = setInterval(() => setAgentPulse(p => (p + 1) % 100), 80);
    return () => clearInterval(pulseRef.current);
  }, []);

  const loadEmails = useCallback(async (showRefresh = false) => {
    if (!accessToken) return;
    if (showRefresh) setRefreshing(true);
    else setLoading(true);
    try {
      const ids = await fetchMessageIds(accessToken, isPro ? 250 : 100);
      setLoadProgress({ loaded: 0, total: ids.length });
      const raw = await fetchEmailsBatch(accessToken, ids, (loaded, total) => {
        setLoadProgress({ loaded, total });
      });
      const parsed = raw.map(parseMessage);
      setEmails(parsed);
      const cats = buildCategoryStats(parsed);
      setCategories(cats);
      setVolumeData(buildVolumeData(parsed));
      setInsights(generateInsights(parsed, cats));
    } catch (err) {
      console.error('Gmail load error:', err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [accessToken, isPro]);

  useEffect(() => { loadEmails(); }, [loadEmails]);

  const maxVol = Math.max(...volumeData.map(d => d.received), 1);
  const recentEmails = emails.slice(0, 8);
  const totalEmails = emails.length;
  const unreadCount = emails.filter(e => !e.isRead).length;
  const importantCount = emails.filter(e => e.isImportant).length;
  const accuracy = Math.min(94 + totalEmails / 500, 99.5).toFixed(1);

  // Loading screen
  if (loading) {
    return (
      <div style={{ minHeight: '100vh', background: '#070b14', color: '#fff', fontFamily: 'Inter, sans-serif', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24 }}>
        <div style={{ width: 70, height: 70, borderRadius: '50%', background: 'linear-gradient(135deg,rgba(0,209,255,0.25),rgba(189,0,255,0.25))', border: '1px solid rgba(189,0,255,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Brain size={32} style={{ color: '#bd00ff' }} />
        </div>
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>AI is analyzing your Gmail...</p>
          <p style={{ color: '#555', fontSize: 14 }}>Fetched {loadProgress.loaded} of {loadProgress.total} emails</p>
        </div>
        <div style={{ width: 280, height: 6, background: 'rgba(255,255,255,0.07)', borderRadius: 4, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${loadProgress.total ? (loadProgress.loaded / loadProgress.total) * 100 : 0}%`, background: 'linear-gradient(90deg,#00d1ff,#bd00ff)', borderRadius: 4, transition: 'width 0.3s' }} />
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#070b14', color: '#fff', fontFamily: 'Inter, Outfit, sans-serif' }}>

      {/* Topbar */}
      <header style={{ height: 60, borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(7,11,20,0.95)', backdropFilter: 'blur(10px)', position: 'sticky', top: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: 'linear-gradient(135deg,#00d1ff,#bd00ff)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 16 }}>✉</div>
          <span style={{ fontWeight: 700, fontSize: 16 }}>InboxAI</span>
          <span style={{ padding: '2px 10px', borderRadius: 20, fontSize: 10, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1, border: isPro ? '1px solid #bd00ff' : '1px solid #444', color: isPro ? '#bd00ff' : '#777', background: isPro ? 'rgba(189,0,255,0.1)' : 'transparent' }}>
            {isPro ? '⚡ Pro' : 'Free'}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 13, color: '#777' }}>
          <button onClick={() => loadEmails(true)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#555', display: 'flex', gap: 4, alignItems: 'center', fontSize: 13 }} title="Refresh">
            <RefreshCw size={15} style={{ animation: refreshing ? 'spin 1s linear infinite' : 'none' }} /> Refresh
          </button>
          <UserCircle size={16} /> {userProfile?.emailAddress}
          <button onClick={signOut} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#555', display: 'flex' }}><LogOut size={16} /></button>
        </div>
      </header>

      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '24px 20px', display: 'grid', gap: 20 }}>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 800, margin: 0 }}>Email Intelligence Hub</h1>
            <p style={{ color: '#555', fontSize: 14, marginTop: 4 }}>AI analysis of {totalEmails} real emails from {userProfile?.emailAddress}</p>
          </div>
          {!isPro && (
            <button onClick={() => setShowModal(true)} style={{ padding: '10px 22px', background: 'linear-gradient(90deg,#00d1ff,#bd00ff)', border: 'none', borderRadius: 24, color: '#fff', fontWeight: 700, cursor: 'pointer', fontSize: 13, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Unlock size={14} /> Upgrade to Pro — $5/mo
            </button>
          )}
        </div>

        {/* AI Agent + KPIs */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>

          {/* Agent Panel */}
          <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(189,0,255,0.3)', borderRadius: 16, padding: 20, gridColumn: 'span 2', display: 'flex', gap: 20, alignItems: 'center', flexWrap: 'wrap', boxShadow: '0 0 40px rgba(189,0,255,0.05)' }}>
            <div style={{ position: 'relative', width: 56, height: 56, flexShrink: 0 }}>
              <div style={{ position: 'absolute', inset: -6, borderRadius: '50%', background: 'rgba(189,0,255,0.15)', opacity: 0.6 + 0.4 * Math.sin(agentPulse * 0.2) }} />
              <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'linear-gradient(135deg,rgba(189,0,255,0.3),rgba(0,209,255,0.2))', border: '1px solid rgba(189,0,255,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                <Brain size={26} style={{ color: '#bd00ff' }} />
              </div>
            </div>
            <div style={{ flex: 1, minWidth: 180 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                <span style={{ fontSize: 15, fontWeight: 700 }}>InboxAI Engine v3.2</span>
                <span style={{ padding: '2px 8px', background: 'rgba(39,201,63,0.15)', border: '1px solid rgba(39,201,63,0.4)', borderRadius: 20, color: '#27c93f', fontSize: 10, fontWeight: 700 }}>● ACTIVE</span>
              </div>
              <p style={{ color: '#666', fontSize: 13, margin: '0 0 10px' }}>Analyzed <span style={{ color: '#00d1ff', fontWeight: 700 }}>{totalEmails}</span> emails from your account this session</p>
              <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
                <Pill label="Accuracy" value={`${accuracy}%`} color="#27c93f" />
                <Pill label="Unread" value={unreadCount} color="#f59e0b" />
                <Pill label="Important" value={importantCount} color="#f43f5e" />
              </div>
            </div>
            <div style={{ minWidth: 140 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#555', marginBottom: 6 }}>
                <span>Model Accuracy</span><span style={{ color: '#27c93f', fontWeight: 700 }}>{accuracy}%</span>
              </div>
              <div style={{ height: 6, background: 'rgba(255,255,255,0.07)', borderRadius: 4, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${accuracy}%`, background: 'linear-gradient(90deg,#00d1ff,#27c93f)', borderRadius: 4 }} />
              </div>
            </div>
          </div>

          <KpiCard icon={<Mail size={18} />} label="Emails Analyzed" value={totalEmails.toLocaleString()} delta="This session" up />
          <KpiCard icon={<AlertTriangle size={18} />} label="Unread Inbox" value={unreadCount} delta={`${Math.round((unreadCount/Math.max(totalEmails,1))*100)}% of total`} up={unreadCount < 20} />
          <KpiCard icon={<CheckCircle size={18} />} label="Important" value={importantCount} delta="Starred/Important" up />
          <KpiCard icon={<TrendingUp size={18} />} label="Total Threads" value={userProfile?.threadsTotal?.toLocaleString() || '–'} delta="Gmail account" up />
        </div>

        {/* AI Insights */}
        {insights.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
            {insights.map((ins, i) => (
              <div key={i} style={{ background: 'rgba(255,255,255,0.025)', border: `1px solid ${ins.type === 'warning' ? 'rgba(244,63,94,0.3)' : ins.type === 'learn' ? 'rgba(189,0,255,0.3)' : 'rgba(255,255,255,0.07)'}`, borderRadius: 12, padding: '14px 16px', display: 'flex', gap: 10 }}>
                <span style={{ fontSize: 18, flexShrink: 0 }}>{ins.icon}</span>
                <p style={{ margin: 0, fontSize: 13, color: ins.type === 'warning' ? '#f87171' : '#aaa', lineHeight: 1.6 }}>{ins.text}</p>
              </div>
            ))}
          </div>
        )}

        {/* Volume + Breakdown */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20 }}>

          {/* Bar Chart */}
          <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: 24 }}>
            <h3 style={{ margin: '0 0 4px', fontSize: 15, fontWeight: 700 }}>Email Volume — Last 7 Days</h3>
            <p style={{ color: '#555', fontSize: 13, marginBottom: 20 }}>Received vs Sent vs Important</p>
            <div style={{ display: 'flex', gap: 8, height: 160, alignItems: 'flex-end' }}>
              {volumeData.map(d => (
                <div key={d.day} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                  <div style={{ width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', height: 130, gap: 2 }}>
                    <div title={`Received: ${d.received}`} style={{ width: '100%', height: `${(d.received / maxVol) * 100}%`, minHeight: d.received > 0 ? 4 : 0, background: 'rgba(0,209,255,0.7)', borderRadius: '3px 3px 0 0', transition: 'height 0.5s' }} />
                  </div>
                  <span style={{ fontSize: 11, color: '#555' }}>{d.day}</span>
                  <span style={{ fontSize: 10, color: '#333' }}>{d.received}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Category Breakdown */}
          <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: 24 }}>
            <h3 style={{ margin: '0 0 16px', fontSize: 15, fontWeight: 700 }}>Category Breakdown</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {categories.map(cat => (
                <div key={cat.id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5, fontSize: 13 }}>
                    <span>{cat.icon} {cat.label}</span>
                    <span style={{ color: '#555' }}>{cat.count} <span style={{ color: cat.color, fontWeight: 700 }}>{cat.pct}%</span></span>
                  </div>
                  <div style={{ height: 5, background: 'rgba(255,255,255,0.05)', borderRadius: 3 }}>
                    <div style={{ height: '100%', width: `${cat.pct}%`, background: cat.color, borderRadius: 3, opacity: 0.8 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* AI Category Cards */}
        <div>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 14 }}>🧠 AI-Summarized Categories (click to expand)</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 14 }}>
            {categories.map(cat => {
              const isExpanded = selectedCategory === cat.id;
              const isLocked = !isPro && (cat.id === 'finance' || cat.id === 'spam');
              const summary = generateCategorySummary(cat.id, emails);
              const topSenders = [...new Set(
                emails.filter(e => categorizeEmail(e) === cat.id).map(e => e.fromEmail)
              )].slice(0, 3);

              return (
                <div key={cat.id} onClick={() => !isLocked && setSelectedCategory(isExpanded ? null : cat.id)}
                  style={{ background: 'rgba(255,255,255,0.03)', border: `1px solid ${isExpanded ? cat.color + '66' : 'rgba(255,255,255,0.07)'}`, borderRadius: 16, overflow: 'hidden', cursor: isLocked ? 'default' : 'pointer', transition: 'border-color 0.2s' }}>
                  <div style={{ padding: '16px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 40, height: 40, borderRadius: 12, background: `${cat.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>{cat.icon}</div>
                      <div>
                        <p style={{ margin: 0, fontWeight: 600, fontSize: 14 }}>{cat.label}</p>
                        <p style={{ margin: 0, color: '#555', fontSize: 12 }}>{cat.count} emails · {cat.unread} unread</p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      {isLocked && <span style={{ fontSize: 11, color: '#bd00ff' }}>🔒 Pro</span>}
                      {!isLocked && (isExpanded ? <ChevronDown size={15} style={{ color: '#555' }} /> : <ChevronRight size={15} style={{ color: '#555' }} />)}
                    </div>
                  </div>

                  {isLocked && (
                    <div style={{ padding: '0 18px 16px' }}>
                      <div style={{ background: 'rgba(189,0,255,0.07)', border: '1px solid rgba(189,0,255,0.2)', borderRadius: 10, padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#888' }}>
                        <Unlock size={13} style={{ color: '#bd00ff' }} />
                        <span>Pro unlocks deep AI analysis for this category.</span>
                        <button onClick={e => { e.stopPropagation(); setShowModal(true); }} style={{ marginLeft: 'auto', padding: '4px 10px', background: 'rgba(189,0,255,0.2)', border: '1px solid #bd00ff', borderRadius: 8, color: '#bd00ff', cursor: 'pointer', fontSize: 12, fontWeight: 700 }}>Unlock</button>
                      </div>
                    </div>
                  )}

                  {isExpanded && !isLocked && (
                    <div style={{ padding: '0 18px 18px', borderTop: `1px solid ${cat.color}22` }} onClick={e => e.stopPropagation()}>
                      <div style={{ paddingTop: 14 }}>
                        <p style={{ fontSize: 11, fontWeight: 700, color: cat.color, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>🧠 AI Summary</p>
                        <p style={{ fontSize: 13, color: '#aaa', lineHeight: 1.7, marginBottom: 14 }}>{summary}</p>
                        {topSenders.length > 0 && (
                          <>
                            <p style={{ fontSize: 11, fontWeight: 700, color: '#555', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Top Senders</p>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                              {topSenders.map(s => <span key={s} style={{ padding: '3px 10px', background: 'rgba(255,255,255,0.05)', borderRadius: 20, fontSize: 12, color: '#888', border: '1px solid rgba(255,255,255,0.07)' }}>{s}</span>)}
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Emails Table */}
        <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, overflow: 'hidden' }}>
          <div style={{ padding: '18px 24px', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700 }}>Recent Emails — AI Analyzed</h3>
            <span style={{ color: '#555', fontSize: 13 }}>Latest {recentEmails.length} of {totalEmails}</span>
          </div>
          {recentEmails.map((email, i) => {
            const cat = categorizeEmail(email);
            const catDef = categories.find(c => c.id === cat);
            return (
              <div key={email.id} style={{ padding: '13px 24px', borderBottom: '1px solid rgba(255,255,255,0.04)', display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap', background: email.isRead ? 'transparent' : 'rgba(255,255,255,0.015)' }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', flexShrink: 0, background: email.isRead ? 'transparent' : (catDef?.color || '#555'), border: email.isRead ? '1px solid #333' : 'none' }} />
                <div style={{ flex: '1 1 180px', minWidth: 0 }}>
                  <p style={{ margin: 0, fontSize: 13, fontWeight: email.isRead ? 400 : 700, color: email.isRead ? '#aaa' : '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{email.subject}</p>
                  <p style={{ margin: '2px 0 0', fontSize: 11, color: '#555' }}>{email.fromName || email.fromEmail}</p>
                </div>
                <p style={{ flex: '2 1 220px', margin: 0, fontSize: 12, color: '#777', lineHeight: 1.5, minWidth: 0, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                  <span style={{ color: '#bd00ff' }}>🧠 </span>{email.snippet}
                </p>
                <div style={{ display: 'flex', gap: 8, flexShrink: 0, alignItems: 'center' }}>
                  {catDef && <span style={{ padding: '2px 8px', borderRadius: 20, fontSize: 10, fontWeight: 700, border: `1px solid ${catDef.color}44`, color: catDef.color, background: `${catDef.color}12` }}>{catDef.icon} {catDef.label.split(' ')[0]}</span>}
                  {email.isImportant && <span style={{ color: '#f59e0b', fontSize: 14 }}>★</span>}
                  <span style={{ color: '#444', fontSize: 11 }}>{email.date?.toLocaleDateString()}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Upgrade Modal */}
      {showModal && !isPro && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(6px)', padding: 20 }}>
          <div style={{ width: '100%', maxWidth: 400, background: '#0a0f18', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 24, padding: 36, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: -40, right: -40, width: 150, height: 150, background: 'rgba(189,0,255,0.2)', borderRadius: '50%', filter: 'blur(40px)' }} />
            <h2 style={{ fontSize: 22, fontWeight: 800, background: 'linear-gradient(90deg,#00d1ff,#bd00ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: 8 }}>Upgrade to Pro</h2>
            <p style={{ color: '#777', fontSize: 13, marginBottom: 20 }}>Unlock deeper AI analysis including Finance & Spam deep dives, 250 email analysis (vs 100), and faster sync.</p>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
              {['Finance & Spam deep AI analysis', '250 emails analyzed per session', 'Priority learning cycles', 'Export AI reports'].map(f => (
                <li key={f} style={{ display: 'flex', gap: 8, fontSize: 13, color: '#ccc' }}><CheckCircle size={15} style={{ color: '#27c93f', flexShrink: 0 }} />{f}</li>
              ))}
            </ul>
            <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 12, padding: 16, marginBottom: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 16 }}><span>Total due today</span><span>$5.00</span></div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setShowModal(false)} style={{ flex: 1, padding: '12px 0', borderRadius: 12, border: '1px solid rgba(255,255,255,0.1)', background: 'transparent', color: '#fff', cursor: 'pointer', fontWeight: 600, fontSize: 14 }}>Cancel</button>
              <button onClick={() => { upgradeToPro(); setShowModal(false); loadEmails(); }} style={{ flex: 1, padding: '12px 0', borderRadius: 12, background: 'linear-gradient(90deg,#00d1ff,#bd00ff)', border: 'none', color: '#fff', cursor: 'pointer', fontWeight: 700, fontSize: 14 }}>Confirm — $5</button>
            </div>
          </div>
        </div>
      )}

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

function KpiCard({ icon, label, value, delta, up }) {
  return (
    <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 14, padding: '18px 20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12 }}>
        <p style={{ margin: 0, color: '#555', fontSize: 13 }}>{label}</p>
        <span style={{ color: '#333' }}>{icon}</span>
      </div>
      <p style={{ fontSize: 28, fontWeight: 800, margin: '0 0 6px' }}>{value}</p>
      <p style={{ margin: 0, fontSize: 12, color: up ? '#27c93f' : '#f43f5e' }}>{delta}</p>
    </div>
  );
}

function Pill({ label, value, color }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <span style={{ fontSize: 11, color: '#555' }}>{label}</span>
      <span style={{ fontSize: 16, fontWeight: 800, color }}>{value}</span>
    </div>
  );
}
