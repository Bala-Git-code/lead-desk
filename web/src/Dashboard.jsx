import { useCallback, useEffect, useState } from 'react';
import { api, formatIST } from './api.js';
import { StampAvatar, TeamStamp } from './theme.jsx';

function getScopeLabel(user) {
  if (!user) return 'Loading scope…';
  if (user.role === 'admin') return 'All teams (Sales & Accounts)';
  if (user.role === 'manager') return `${user.team} team ledger`;
  return `Assigned & unassigned · ${user.team}`;
}

export default function Dashboard({ currentUser, onOpenLead, onViewAll, onOpenForm }) {
  const [stats, setStats] = useState(null);
  const [leads, setLeads] = useState(null);
  const [digest, setDigest] = useState(null);
  const [sendingDigest, setSendingDigest] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setError('');
    try {
      const [statsRes, leadsRes] = await Promise.all([api('/stats'), api('/leads')]);
      setStats(statsRes);
      setLeads(leadsRes);
    } catch (e) {
      setError(e.message);
    }
  }, []);

  useEffect(() => {
    void load();
    const timer = setInterval(() => {
      api('/stats')
        .then(setStats)
        .catch(() => {});
    }, 10000);
    return () => clearInterval(timer);
  }, [load]);

  async function sendDigest() {
    setError('');
    setSendingDigest(true);
    try {
      const result = await api('/internal/digest', { method: 'POST' });
      setDigest(result);
    } catch (e) {
      setError(e.message);
    } finally {
      setSendingDigest(false);
    }
  }

  const totalVisible = leads?.length ?? 0;
  const salesCount = leads ? leads.filter((l) => l.team === 'sales').length : 0;
  const accountsCount = leads ? leads.filter((l) => l.team === 'accounts').length : 0;
  const unassignedCount = leads ? leads.filter((l) => !l.owner_id).length : 0;
  const salesPct = totalVisible > 0 ? Math.round((salesCount / totalVisible) * 100) : 0;
  const recentLeads = leads ? leads.slice(0, 6) : [];
  const scopeText = getScopeLabel(currentUser);

  let recentContent;
  if (!leads) {
    recentContent = <div className="empty-box">Loading recent arrivals…</div>;
  } else if (recentLeads.length === 0) {
    recentContent = (
      <div className="empty-box">
        <p>No enquiries visible for this operator yet.</p>
        <button type="button" className="btn btn-secondary" onClick={onOpenForm}>
          Submit a test enquiry
        </button>
      </div>
    );
  } else {
    recentContent = (
      <ul className="tape-list">
        {recentLeads.map((lead) => (
          <li key={lead.id}>
            <button type="button" className="tape-row" onClick={() => onOpenLead(lead.id)}>
              <span className="tape-id">#{String(lead.id).padStart(4, '0')}</span>
              <StampAvatar name={lead.name} tone={lead.team} size="sm" />
              <span className="tape-person">
                <span className="tape-name">{lead.name}</span>
                <span className="tape-email">{lead.email}</span>
              </span>
              <TeamStamp team={lead.team} />
              <span className="tape-owner">{lead.owner_name ?? 'Unassigned'}</span>
              <span className="tape-time">{formatIST(lead.created_at)}</span>
            </button>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <section aria-label="Desk overview">
      <header className="masthead">
        <div>
          <p className="masthead-eyebrow">Operations ledger</p>
          <h1>Today&apos;s desk</h1>
          <p className="masthead-sub">
            Scope: <strong>{scopeText}</strong>
          </p>
        </div>
        <div className="masthead-actions">
          <button type="button" className="btn btn-secondary" onClick={onViewAll}>
            Open ledger
          </button>
          <button type="button" className="btn btn-ink" onClick={onOpenForm}>
            + Log enquiry
          </button>
        </div>
      </header>

      {error && (
        <div className="alert alert-error" role="alert" style={{ marginBlockStart: '1.25rem' }}>
          <span>{error}</span>
          <button type="button" className="btn btn-secondary btn-sm" onClick={load}>
            Retry
          </button>
        </div>
      )}

      <div className="hero-grid" style={{ marginBlockStart: '1.5rem' }}>
        <article className="hero-counter-card">
          <div className="hero-top">
            <span className="hero-kicker">Leads received today</span>
            <span className="pulse-badge">
              <span className="pulse-dot" aria-hidden="true" /> Live DB count
            </span>
          </div>
          <div className="hero-number">{stats ? stats.leadsToday : '—'}</div>
          <div className="hero-bottom">
            <span className="mono">00:00 → 23:59 IST</span>
            <span>Shared across every API instance</span>
          </div>
        </article>

        <div className="hero-stack">
          <article className="paper-card">
            <div className="panel-header">
              <h2 className="panel-label">Queue split</h2>
              <span className="queue-unassigned">{unassignedCount} unassigned</span>
            </div>
            <div className="queue-figures">
              <strong className="queue-total">{leads ? totalVisible : '—'}</strong>
              <span className="muted" style={{ fontSize: '0.84rem' }}>
                visible enquiries
              </span>
            </div>
            <div
              className="split-meter"
              role="img"
              aria-label={`Sales ${salesCount}, Accounts ${accountsCount}`}
            >
              <span className="split-meter-sales" style={{ width: `${salesPct}%` }} />
            </div>
            <div className="split-legend">
              <span>SALES · {salesCount}</span>
              <span>ACCOUNTS · {accountsCount}</span>
            </div>
          </article>

          <article className="paper-card digest-ticket">
            <div className="panel-header" style={{ marginBlockEnd: 0 }}>
              <h2 className="panel-label">Daily summary dispatch</h2>
              <span className="mono muted" style={{ fontSize: '0.72rem' }}>
                09:00 IST
              </span>
            </div>
            <p className="digest-meta">
              Compiles yesterday&apos;s IST enquiries and queues the digest email to{' '}
              <span className="mono">sales-head@leaddesk.example</span>.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={sendDigest}
              disabled={sendingDigest}
            >
              {sendingDigest ? 'Dispatching summary…' : "Send yesterday's summary now"}
            </button>
            {digest && (
              <div className="alert alert-success" role="status" aria-live="polite">
                <span>
                  Dispatched <strong>{digest.date}</strong> · {digest.count}{' '}
                  {digest.count === 1 ? 'lead' : 'leads'} logged in outbox.
                </span>
              </div>
            )}
          </article>
        </div>
      </div>

      <article className="ledger-card" style={{ marginBlockStart: '1.75rem' }}>
        <div className="section-head">
          <h2>Recent arrivals</h2>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onViewAll}>
            Full ledger →
          </button>
        </div>

        {recentContent}
      </article>
    </section>
  );
}
