import { useEffect, useState } from 'react';
import Dashboard from './Dashboard.jsx';
import EnquiryForm from './EnquiryForm.jsx';
import LeadDetail from './LeadDetail.jsx';
import LeadList from './LeadList.jsx';
import { api, formatISTClock, formatISTToday, getUser, setUser } from './api.js';
import { DeskStyles, LogoMark, StampAvatar } from './theme.jsx';

const NAV_ITEMS = [
  { id: 'dashboard', index: '01', label: 'Desk overview' },
  { id: 'leads', index: '02', label: 'Enquiries' },
  { id: 'form', index: '03', label: 'Contact form' },
];

export default function App() {
  const [users, setUsers] = useState([]);
  const [userId, setUserId] = useState(getUser());
  const [page, setPage] = useState({ name: 'dashboard' });
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    api('/users')
      .then((list) => {
        setUsers(list);
        if (list.length > 0 && !list.some((u) => u.id === getUser())) {
          setUser(list[0].id);
          setUserId(list[0].id);
        }
      })
      .catch(() => setUsers([]));
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);

  const currentUser = users.find((u) => u.id === userId) ?? null;

  function switchUser(id) {
    setUser(id);
    setUserId(id);
    setPage((prev) => (prev.name === 'lead' ? { name: 'leads' } : prev));
  }

  return (
    <>
      <DeskStyles />
      <div className="desk-shell">
        <aside className="rail" aria-label="Workspace navigation">
          <button
            type="button"
            className="brand-btn"
            onClick={() => setPage({ name: 'dashboard' })}
          >
            <LogoMark />
            <span className="brand-stack">
              <span className="brand-title">Lead Desk</span>
              <span className="brand-kicker">Edition 1.4 · IST</span>
            </span>
          </button>

          <div className="rail-clock" aria-label="Current time in India">
            <span className="rail-clock-label">Mumbai Desk Clock</span>
            <span className="rail-clock-time">{formatISTClock(now)} IST</span>
            <span className="rail-clock-date">{formatISTToday()}</span>
          </div>

          <nav className="rail-nav" aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              const isCurrent =
                page.name === item.id || (item.id === 'leads' && page.name === 'lead');
              return (
                <button
                  key={item.id}
                  type="button"
                  className="rail-nav-btn"
                  aria-current={isCurrent ? 'page' : undefined}
                  onClick={() => setPage({ name: item.id })}
                >
                  <span className="rail-nav-idx" aria-hidden="true">
                    {item.index}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="rail-footer">
            <div className="rail-operator">
              <StampAvatar name={currentUser?.name ?? 'User'} tone="dark" size="sm" />
              <div className="rail-operator-meta">
                <span className="rail-operator-name">{currentUser?.name ?? 'Loading…'}</span>
                <span className="rail-operator-role">
                  {currentUser ? `${currentUser.role} · ${currentUser.team}` : 'connecting'}
                </span>
              </div>
            </div>

            <div className="rail-select-wrap">
              <label htmlFor="current-user" className="rail-select-label">
                Switch operator
              </label>
              <select
                id="current-user"
                name="current_user"
                className="rail-select"
                value={userId}
                onChange={(e) => switchUser(Number(e.target.value))}
              >
                {users.length === 0 ? (
                  <option value={userId}>Loading users…</option>
                ) : (
                  users.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name} ({u.role}, {u.team})
                    </option>
                  ))
                )}
              </select>
            </div>
          </div>
        </aside>

        <main className="workspace">
          <div className="workspace-inner">
            {page.name === 'dashboard' && (
              <Dashboard
                key={userId}
                currentUser={currentUser}
                onOpenLead={(id) => setPage({ name: 'lead', id })}
                onViewAll={() => setPage({ name: 'leads' })}
                onOpenForm={() => setPage({ name: 'form' })}
              />
            )}
            {page.name === 'leads' && (
              <LeadList
                key={userId}
                onOpen={(id) => setPage({ name: 'lead', id })}
                onOpenForm={() => setPage({ name: 'form' })}
              />
            )}
            {page.name === 'lead' && (
              <LeadDetail
                key={`${userId}-${page.id}`}
                id={page.id}
                onBack={() => setPage({ name: 'leads' })}
              />
            )}
            {page.name === 'form' && <EnquiryForm />}
          </div>
        </main>
      </div>
    </>
  );
}
