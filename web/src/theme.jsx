import { getInitials } from './api.js';

export const GLOBAL_STYLES = `
:root {
  --bone: #f6f3ec;
  --chalk: #fffdf9;
  --paper-tint: #efebe1;
  --ink: #141512;
  --ink-soft: #262722;
  --stone: #5b584e;
  --rule: #d9d2c4;
  --rule-strong: #b9b09f;
  --emerald: #115e4b;
  --emerald-dark: #0b4637;
  --emerald-soft: #dcf2eb;
  --terracotta: #c2410c;
  --terracotta-bright: #ea580c;
  --terracotta-soft: #ffedd5;
  --indigo: #312e81;
  --indigo-soft: #e6e8fa;
  --indigo-rule: #c1c6f0;
  --danger: #991b1b;
  --danger-soft: #fee2e2;
  --danger-rule: #fca5a5;
  --font-display: Georgia, "Iowan Old Style", "Palatino Linotype", "Book Antiqua", serif;
  --font-sans: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  --font-mono: ui-monospace, "Cascadia Mono", "SFMono-Regular", Menlo, Consolas, monospace;
  --shadow-offset: 4px 4px 0 #141512;
  --shadow-offset-sm: 2px 2px 0 #141512;
}

*, *::before, *::after {
  box-sizing: border-box;
}

html {
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

body {
  margin: 0;
  font-family: var(--font-sans);
  line-height: 1.5;
  color: var(--ink);
  background-color: var(--bone);
  background-image: radial-gradient(rgba(20, 21, 18, 0.08) 1px, transparent 1px);
  background-size: 22px 22px;
}

a {
  color: var(--emerald);
  text-decoration: none;
  font-weight: 500;
}
a:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

:is(button, a, input, select, textarea):focus-visible {
  outline: 2.5px solid var(--terracotta-bright);
  outline-offset: 2px;
}

.visually-hidden {
  position: absolute;
  clip-path: inset(50%);
  overflow: hidden;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  border: 0;
  white-space: nowrap;
}

.mono {
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
}

.muted {
  color: var(--stone);
}

/* App Shell: Obsidian Left Command Rail + Editorial Bone Canvas */
.desk-shell {
  min-height: 100dvh;
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr);
}

.rail {
  position: sticky;
  inset-block-start: 0;
  block-size: 100dvh;
  background: var(--ink);
  color: var(--bone);
  display: flex;
  flex-direction: column;
  padding: 1.5rem 1.25rem;
  border-inline-end: 1px solid #000;
  gap: 1.5rem;
  overflow-y: auto;
}

.brand-btn {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  border: 0;
  background: transparent;
  color: var(--bone);
  padding: 0.25rem 0;
  text-align: start;
  cursor: pointer;
}

.brand-mark {
  inline-size: 36px;
  block-size: 36px;
  flex-shrink: 0;
}

.brand-stack {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.brand-title {
  font-family: var(--font-display);
  font-size: 1.25rem;
  letter-spacing: -0.01em;
}

.brand-kicker {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #a8a497;
  margin-block-start: 0.18rem;
}

.rail-clock {
  border-block: 1px solid rgba(246, 243, 236, 0.14);
  padding: 0.75rem 0;
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.rail-clock-label {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: #a8a497;
}

.rail-clock-time {
  font-family: var(--font-mono);
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--bone);
}

.rail-clock-date {
  font-size: 0.78rem;
  color: #c7c3b7;
}

.rail-nav {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.rail-nav-btn {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.85rem;
  width: 100%;
  border: 1px solid transparent;
  background: transparent;
  color: #cbc7bc;
  font: inherit;
  font-size: 0.92rem;
  font-weight: 500;
  padding: 0.72rem 0.85rem;
  border-radius: 6px;
  cursor: pointer;
  text-align: start;
  transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}

.rail-nav-btn:hover {
  background: rgba(246, 243, 236, 0.08);
  color: var(--bone);
}

.rail-nav-btn[aria-current="page"] {
  background: var(--emerald);
  color: var(--chalk);
  border-color: rgba(255, 255, 255, 0.22);
  font-weight: 600;
}

.rail-nav-btn[aria-current="page"]::before {
  content: "";
  position: absolute;
  inset-inline-start: 0;
  inset-block: 0.45rem;
  inline-size: 3px;
  border-radius: 2px;
  background: #fdba74;
}

.rail-nav-idx {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  opacity: 0.7;
}

.rail-nav-btn[aria-current="page"] .rail-nav-idx {
  color: #fdba74;
  opacity: 1;
}

.rail-footer {
  margin-block-start: auto;
  border: 1px solid rgba(246, 243, 236, 0.18);
  background: var(--ink-soft);
  border-radius: 8px;
  padding: 0.85rem;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.rail-operator {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.rail-operator-meta {
  display: flex;
  flex-direction: column;
  min-inline-size: 0;
}

.rail-operator-name {
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--chalk);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.rail-operator-role {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #fdba74;
}

.rail-select-label {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: #a8a497;
}

.rail-select {
  appearance: none;
  width: 100%;
  font: inherit;
  font-size: 0.82rem;
  color: var(--chalk);
  background-color: var(--ink);
  border: 1px solid rgba(246, 243, 236, 0.25);
  border-radius: 6px;
  padding: 0.5rem 1.8rem 0.5rem 0.65rem;
  cursor: pointer;
  background-image: linear-gradient(45deg, transparent 50%, #c7c3b7 50%),
    linear-gradient(135deg, #c7c3b7 50%, transparent 50%);
  background-position: calc(100% - 12px) 50%, calc(100% - 7px) 50%;
  background-size: 5px 5px;
  background-repeat: no-repeat;
}

/* Main Workspace */
.workspace {
  min-inline-size: 0;
  padding: 2.25rem clamp(1.25rem, 3.5vw, 3rem) 4rem;
}

.workspace-inner {
  max-inline-size: 1120px;
  margin-inline: auto;
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

/* Editorial Masthead */
.masthead {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.25rem;
  padding-block-end: 1.25rem;
  border-block-end: 2px solid var(--ink);
  flex-wrap: wrap;
}

.masthead-eyebrow {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--terracotta);
  font-weight: 600;
  margin: 0 0 0.35rem;
}

.masthead h1 {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(2rem, 3.6vw, 2.75rem);
  font-weight: 400;
  line-height: 1.08;
  letter-spacing: -0.02em;
}

.masthead-sub {
  margin: 0.45rem 0 0;
  color: var(--stone);
  font-size: 0.94rem;
  max-inline-size: 62ch;
}

.masthead-actions {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  flex-wrap: wrap;
}

/* Tactile Buttons */
.btn {
  appearance: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  font: inherit;
  font-size: 0.875rem;
  font-weight: 600;
  padding: 0.62rem 1.15rem;
  min-block-size: 40px;
  border-radius: 6px;
  border: 1.5px solid var(--ink);
  cursor: pointer;
  white-space: nowrap;
  transition: transform 0.12s ease, box-shadow 0.12s ease, background-color 0.15s ease;
}

.btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.btn-sm {
  min-block-size: 34px;
  padding: 0.35rem 0.75rem;
  font-size: 0.8125rem;
}

.btn-block {
  width: 100%;
  min-block-size: 46px;
}

.btn-primary {
  background: var(--emerald);
  color: var(--chalk);
  box-shadow: var(--shadow-offset-sm);
}

.btn-primary:hover:not(:disabled) {
  background: var(--emerald-dark);
  transform: translate(-1px, -1px);
  box-shadow: 3px 3px 0 var(--ink);
}

.btn-primary:active:not(:disabled) {
  transform: translate(1px, 1px);
  box-shadow: 1px 1px 0 var(--ink);
}

.btn-ink {
  background: var(--ink);
  color: var(--bone);
  box-shadow: 2px 2px 0 var(--terracotta);
}

.btn-ink:hover:not(:disabled) {
  background: #272924;
  transform: translate(-1px, -1px);
  box-shadow: 3px 3px 0 var(--terracotta);
}

.btn-secondary {
  background: var(--chalk);
  color: var(--ink);
  border-color: var(--rule-strong);
}

.btn-secondary:hover:not(:disabled) {
  border-color: var(--ink);
  background: var(--paper-tint);
}

.btn-ghost {
  background: transparent;
  border-color: transparent;
  color: var(--stone);
  padding-inline: 0.5rem;
}

.btn-ghost:hover:not(:disabled) {
  color: var(--ink);
  background: var(--paper-tint);
}

/* Cards & Ledger Panels */
.ledger-card {
  background: var(--chalk);
  border: 1px solid var(--ink);
  border-radius: 8px;
  padding: 1.35rem;
  box-shadow: var(--shadow-offset);
}

.paper-card {
  background: var(--chalk);
  border: 1px solid var(--rule-strong);
  border-radius: 8px;
  padding: 1.35rem;
}

/* Avatars & Ink Stamps */
.stamp-avatar {
  display: inline-grid;
  place-items: center;
  flex-shrink: 0;
  inline-size: 36px;
  block-size: 36px;
  border-radius: 6px;
  font-family: var(--font-mono);
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  border: 1px solid var(--ink);
}

.stamp-avatar-sm {
  inline-size: 30px;
  block-size: 30px;
  font-size: 0.68rem;
}

.stamp-avatar-lg {
  inline-size: 52px;
  block-size: 52px;
  font-size: 1rem;
  box-shadow: var(--shadow-offset-sm);
}

.stamp-avatar-dark {
  background: var(--emerald);
  color: var(--chalk);
  border-color: rgba(246, 243, 236, 0.35);
}

.stamp-avatar-sales {
  background: var(--emerald-soft);
  color: var(--emerald-dark);
  border-color: #84c5b2;
}

.stamp-avatar-accounts {
  background: var(--indigo-soft);
  color: var(--indigo);
  border-color: var(--indigo-rule);
}

.team-stamp {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.2rem 0.55rem;
  border-radius: 4px;
  font-family: var(--font-mono);
  font-size: 0.69rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  border: 1px solid transparent;
  white-space: nowrap;
}

.team-stamp-sales {
  background: var(--emerald-soft);
  color: var(--emerald-dark);
  border-color: #7cc0ac;
}

.team-stamp-accounts {
  background: var(--indigo-soft);
  color: var(--indigo);
  border-color: var(--indigo-rule);
}

.count-stamp {
  display: inline-flex;
  align-items: center;
  padding: 0.12rem 0.55rem;
  border: 1px solid var(--ink);
  background: var(--paper-tint);
  border-radius: 4px;
  font-family: var(--font-mono);
  font-size: 0.85rem;
  font-weight: 700;
  vertical-align: middle;
  margin-inline-start: 0.45rem;
}

/* Alerts */
.alert {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.85rem;
  padding: 0.8rem 1rem;
  border-radius: 6px;
  border: 1px solid var(--ink);
  font-size: 0.88rem;
  font-weight: 500;
}

.alert-error {
  background: var(--danger-soft);
  color: var(--danger);
  border-color: var(--danger-rule);
}

.alert-success {
  background: var(--emerald-soft);
  color: var(--emerald-dark);
  border-color: #7cc0ac;
}

.alert-info {
  background: var(--paper-tint);
  color: var(--ink);
  border-color: var(--rule-strong);
}

/* Dashboard Hero Asymmetric Split */
.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
  gap: 1.5rem;
  align-items: stretch;
}

.hero-counter-card {
  background: var(--emerald);
  color: var(--bone);
  border: 1px solid var(--ink);
  border-radius: 8px;
  padding: 1.75rem;
  box-shadow: var(--shadow-offset);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.5rem;
  position: relative;
  overflow: hidden;
}

.hero-counter-card::after {
  content: "";
  position: absolute;
  inset-block-start: -45px;
  inset-inline-end: -45px;
  inline-size: 165px;
  block-size: 165px;
  border-radius: 999px;
  border: 1.5px solid rgba(253, 186, 116, 0.28);
  pointer-events: none;
}

.hero-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.hero-kicker {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: #cfe9e0;
}

.pulse-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-family: var(--font-mono);
  font-size: 0.68rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  background: rgba(20, 21, 18, 0.35);
  color: #fed7aa;
  border: 1px solid rgba(253, 186, 116, 0.45);
  padding: 0.22rem 0.6rem;
  border-radius: 999px;
}

@keyframes pulseDot {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(0.8); }
}

.pulse-dot {
  inline-size: 7px;
  block-size: 7px;
  border-radius: 999px;
  background: #fb923c;
  animation: pulseDot 2s ease-in-out infinite;
}

.hero-number {
  font-family: var(--font-display);
  font-size: clamp(4.25rem, 8vw, 6.25rem);
  line-height: 0.92;
  letter-spacing: -0.04em;
  font-variant-numeric: tabular-nums;
}

.hero-bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  border-block-start: 1px solid rgba(246, 243, 236, 0.22);
  padding-block-start: 0.9rem;
  font-size: 0.84rem;
  color: #d6ece4;
  flex-wrap: wrap;
}

.hero-stack {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-block-end: 0.85rem;
}

.panel-label {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--stone);
  margin: 0;
}

.queue-figures {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  margin-block-end: 0.85rem;
  flex-wrap: wrap;
}

.queue-total {
  font-family: var(--font-display);
  font-size: 2.35rem;
  line-height: 1;
}

.queue-unassigned {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  padding: 0.22rem 0.55rem;
  border: 1px dashed var(--terracotta);
  background: var(--terracotta-soft);
  color: #9a3412;
  border-radius: 4px;
}

.split-meter {
  block-size: 12px;
  border-radius: 4px;
  border: 1px solid var(--ink);
  background: var(--indigo-soft);
  overflow: hidden;
  display: flex;
}

.split-meter-sales {
  background: var(--emerald);
  block-size: 100%;
  transition: width 0.3s ease;
}

.split-legend {
  display: flex;
  justify-content: space-between;
  margin-block-start: 0.55rem;
  font-family: var(--font-mono);
  font-size: 0.76rem;
  color: var(--stone);
}

.digest-ticket {
  border-style: dashed;
  border-color: var(--ink);
  background: var(--chalk);
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  flex: 1;
}

.digest-meta {
  font-size: 0.87rem;
  color: var(--stone);
  margin: 0;
}

/* Recent Tape List */
.section-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
  margin-block-end: 0.75rem;
}

.section-head h2 {
  margin: 0;
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 400;
}

.tape-list {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--ink);
}

.tape-list li {
  border-bottom: 1px solid var(--rule);
}

.tape-row {
  width: 100%;
  border: 0;
  background: transparent;
  padding: 0.9rem 0.65rem;
  display: grid;
  grid-template-columns: 58px auto minmax(0, 1fr) auto 128px auto;
  align-items: center;
  gap: 0.9rem;
  text-align: start;
  cursor: pointer;
  color: var(--ink);
  font: inherit;
  transition: background-color 0.12s ease;
}

.tape-row:hover {
  background: var(--paper-tint);
}

.tape-id {
  font-family: var(--font-mono);
  font-size: 0.76rem;
  color: var(--stone);
}

.tape-person {
  display: flex;
  flex-direction: column;
  min-inline-size: 0;
}

.tape-name {
  font-weight: 650;
  font-size: 0.94rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tape-email {
  font-size: 0.8rem;
  color: var(--stone);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.tape-owner {
  font-size: 0.84rem;
  color: var(--stone);
  white-space: nowrap;
}

.tape-time {
  font-family: var(--font-mono);
  font-size: 0.76rem;
  color: var(--stone);
  white-space: nowrap;
}

/* Search & Filter Toolbar */
.toolbar {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  flex-wrap: wrap;
}

.search-box {
  flex: 1 1 260px;
}

.tab-strip {
  display: inline-flex;
  border: 1px solid var(--ink);
  border-radius: 6px;
  overflow: hidden;
  background: var(--chalk);
}

.tab-btn {
  border: 0;
  border-inline-end: 1px solid var(--rule);
  background: transparent;
  color: var(--stone);
  font-family: var(--font-mono);
  font-size: 0.76rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 0.62rem 0.95rem;
  cursor: pointer;
}

.tab-btn:last-child {
  border-inline-end: 0;
}

.tab-btn[aria-pressed="true"] {
  background: var(--ink);
  color: var(--bone);
}

/* Form Controls */
.field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.field label {
  font-size: 0.84rem;
  font-weight: 650;
  color: var(--ink);
}

.req-star {
  color: var(--terracotta);
}

.opt-tag {
  font-weight: 400;
  color: var(--stone);
  font-size: 0.8rem;
}

.input,
.select,
.textarea {
  font: inherit;
  font-size: 1rem;
  color: var(--ink);
  background: var(--chalk);
  border: 1.5px solid var(--rule-strong);
  border-radius: 6px;
  padding: 0.6rem 0.8rem;
  min-block-size: 42px;
  width: 100%;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.textarea {
  min-block-size: 104px;
  resize: vertical;
  line-height: 1.55;
}

.input:focus,
.select:focus,
.textarea:focus {
  border-color: var(--emerald);
  box-shadow: 0 0 0 3px rgba(17, 94, 75, 0.14);
}

.input:user-invalid,
.textarea:user-invalid,
.input[aria-invalid="true"],
.textarea[aria-invalid="true"] {
  border-color: var(--danger);
}

.field-error {
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--danger);
}

.field-hint {
  font-size: 0.78rem;
  color: var(--stone);
}

/* Ledger Table */
.table-shell {
  padding: 0;
  overflow: hidden;
}

.table-scroll {
  overflow-x: auto;
  container-type: inline-size;
}

.ledger-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  font-size: 0.88rem;
}

.ledger-table thead th {
  text-align: start;
  padding: 0.85rem 1rem;
  background: var(--ink);
  color: var(--bone);
  font-family: var(--font-mono);
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  white-space: nowrap;
}

.ledger-table thead th:last-child,
.ledger-table tbody td:last-child {
  text-align: end;
}

.ledger-table tbody tr {
  position: relative;
  cursor: pointer;
}

.ledger-table tbody tr:hover th,
.ledger-table tbody tr:hover td {
  background: var(--paper-tint);
}

.ledger-table tbody th,
.ledger-table tbody td {
  padding: 0.72rem 1rem;
  border-block-end: 1px solid var(--rule);
  vertical-align: middle;
  background: var(--chalk);
}

.ledger-table tbody tr:last-child th,
.ledger-table tbody tr:last-child td {
  border-block-end: 0;
}

.row-trigger {
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  border: 0;
  background: transparent;
  padding: 0.1rem 0;
  color: inherit;
  font: inherit;
  text-align: start;
  cursor: pointer;
}

.row-trigger::after {
  content: "";
  position: absolute;
  inset: 0;
}

.row-identity {
  display: flex;
  flex-direction: column;
}

.row-name {
  font-weight: 650;
  color: var(--ink);
}

.row-email {
  font-size: 0.78rem;
  color: var(--stone);
  font-weight: 400;
}

.note-count-chip {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-inline-size: 28px;
  padding: 0.14rem 0.48rem;
  border: 1px solid var(--rule-strong);
  border-radius: 4px;
  background: var(--paper-tint);
  font-family: var(--font-mono);
  font-size: 0.76rem;
  font-weight: 700;
}

@container (width < 680px) {
  .ledger-table,
  .ledger-table thead,
  .ledger-table tbody,
  .ledger-table tr,
  .ledger-table th,
  .ledger-table td {
    display: block;
  }
  .ledger-table thead {
    display: none;
  }
  .ledger-table tbody {
    padding: 0.85rem;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }
  .ledger-table tbody tr {
    border: 1px solid var(--ink);
    border-radius: 6px;
    overflow: hidden;
  }
  .ledger-table tbody th {
    background: var(--paper-tint);
  }
  .ledger-table tbody td {
    display: flex;
    justify-content: space-between;
    align-items: center;
    text-align: end;
  }
  .ledger-table tbody td::before {
    content: attr(data-label);
    font-family: var(--font-mono);
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--stone);
  }
}

.pager {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.8rem 1rem;
  background: var(--paper-tint);
  border-block-start: 1px solid var(--ink);
  flex-wrap: wrap;
}

.pager-actions {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

/* Client Dossier (Lead Detail) */
.dossier-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 310px;
  gap: 1.5rem;
  align-items: start;
}

.dossier-main {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.dossier-top {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding-block-end: 1.15rem;
  border-block-end: 1px solid var(--rule);
  flex-wrap: wrap;
}

.dossier-name {
  margin: 0;
  font-family: var(--font-display);
  font-size: 1.85rem;
  font-weight: 400;
  line-height: 1.1;
}

.quote-block {
  position: relative;
  margin-block-start: 1.1rem;
  padding: 1.15rem 1.25rem 1.15rem 2.6rem;
  background: var(--bone);
  border-inline-start: 3px solid var(--emerald);
  border-radius: 0 6px 6px 0;
}

.quote-glyph {
  position: absolute;
  inset-inline-start: 0.65rem;
  inset-block-start: 0.35rem;
  font-family: var(--font-display);
  font-size: 2.5rem;
  line-height: 1;
  color: var(--emerald);
  opacity: 0.45;
}

.quote-text {
  margin: 0;
  font-size: 1rem;
  line-height: 1.65;
  white-space: pre-wrap;
}

.timeline {
  list-style: none;
  margin: 0 0 1.25rem;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.timeline-item {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 0.85rem;
  align-items: start;
}

.timeline-body {
  background: var(--bone);
  border: 1px solid var(--rule);
  border-radius: 6px;
  padding: 0.8rem 1rem;
}

.timeline-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 0.5rem;
  margin-block-end: 0.25rem;
  flex-wrap: wrap;
}

.timeline-text {
  margin: 0;
  font-size: 0.93rem;
  white-space: pre-wrap;
}

.note-composer {
  padding-block-start: 1.1rem;
  border-block-start: 1px solid var(--rule);
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}

.meta-dl {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.meta-dl dt {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--stone);
  margin-block-end: 0.18rem;
}

.meta-dl dd {
  margin: 0;
  font-size: 0.92rem;
  word-break: break-word;
}

/* Split Enquiry Specimen */
.specimen-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(320px, 1.05fr);
  gap: 1.75rem;
  align-items: start;
}

.specimen-dark {
  background: var(--ink);
  color: var(--bone);
  border: 1px solid var(--ink);
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 4px 4px 0 var(--emerald);
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.specimen-dark h1 {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(2.1rem, 4vw, 2.9rem);
  font-weight: 400;
  line-height: 1.05;
}

.specimen-dark p {
  margin: 0;
  color: #cbc7bc;
  font-size: 0.95rem;
  line-height: 1.6;
}

.flow-steps {
  list-style: none;
  margin: 0.5rem 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  border-block-start: 1px solid rgba(246, 243, 236, 0.16);
  padding-block-start: 1.15rem;
}

.flow-steps li {
  display: grid;
  grid-template-columns: 32px minmax(0, 1fr);
  gap: 0.75rem;
  align-items: start;
}

.flow-num {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  font-weight: 700;
  color: #fdba74;
  border: 1px solid rgba(253, 186, 116, 0.45);
  border-radius: 4px;
  text-align: center;
  padding: 0.18rem 0;
}

.flow-steps strong {
  display: block;
  font-size: 0.9rem;
  color: var(--chalk);
}

.flow-steps span {
  font-size: 0.82rem;
  color: #b7b3a6;
}

.form-title {
  margin: 0 0 1.25rem;
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 400;
}

.enquiry-stack {
  display: flex;
  flex-direction: column;
  gap: 1.05rem;
}

.team-fieldset {
  border: 0;
  margin: 0;
  padding: 0;
}

.team-fieldset legend {
  font-size: 0.84rem;
  font-weight: 650;
  margin-block-end: 0.45rem;
}

.radio-pair {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.7rem;
}

.radio-tile {
  display: flex;
  align-items: flex-start;
  gap: 0.55rem;
  padding: 0.8rem;
  border: 1.5px solid var(--rule-strong);
  border-radius: 6px;
  background: var(--chalk);
  cursor: pointer;
  transition: border-color 0.15s ease, background-color 0.15s ease, box-shadow 0.15s ease;
}

.radio-tile:has(input:checked) {
  border-color: var(--ink);
  background: var(--emerald-soft);
  box-shadow: var(--shadow-offset-sm);
}

.radio-tile input {
  margin-block-start: 0.22rem;
  accent-color: var(--emerald);
}

.radio-tile strong {
  display: block;
  font-size: 0.88rem;
}

.radio-tile small {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--stone);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

/* Empty State */
.empty-box {
  text-align: center;
  padding: 2.5rem 1.25rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.8rem;
  color: var(--stone);
}

.empty-box p {
  margin: 0;
}

/* Responsive collapse */
@media (max-width: 960px) {
  .desk-shell {
    grid-template-columns: 1fr;
  }

  .rail {
    position: sticky;
    block-size: auto;
    padding: 0.9rem 1.15rem;
    gap: 0.85rem;
    border-inline-end: 0;
    border-block-end: 1px solid #000;
  }

  .rail-clock {
    display: none;
  }

  .rail-nav {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 0.4rem;
  }

  .rail-nav-btn {
    width: auto;
    padding: 0.45rem 0.75rem;
    font-size: 0.84rem;
  }

  .rail-footer {
    margin-block-start: 0;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding: 0.55rem 0.75rem;
    flex-wrap: wrap;
  }

  .rail-select-wrap {
    min-inline-size: 200px;
    flex: 1;
  }

  .hero-grid,
  .dossier-grid,
  .specimen-grid {
    grid-template-columns: 1fr;
  }

  .tape-row {
    grid-template-columns: auto minmax(0, 1fr) auto;
  }

  .tape-id,
  .tape-owner,
  .tape-time {
    display: none;
  }
}

@media (max-width: 560px) {
  .radio-pair {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
`;

export function DeskStyles() {
  return <style>{GLOBAL_STYLES}</style>;
}

export function LogoMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect
        x="2"
        y="2"
        width="28"
        height="28"
        rx="6"
        fill="#115E4B"
        stroke="#F6F3EC"
        strokeWidth="1.5"
      />
      <line
        x1="8"
        y1="11.5"
        x2="24"
        y2="11.5"
        stroke="#F6F3EC"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        x1="8"
        y1="16.5"
        x2="18.5"
        y2="16.5"
        stroke="#FDBA74"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="22.5" cy="20.5" r="2.6" fill="#EA580C" />
    </svg>
  );
}

const AVATAR_SIZE_CLASS = {
  sm: 'stamp-avatar-sm',
  md: '',
  lg: 'stamp-avatar-lg',
};

const AVATAR_TONE_CLASS = {
  dark: 'stamp-avatar-dark',
  accounts: 'stamp-avatar-accounts',
  sales: 'stamp-avatar-sales',
};

export function StampAvatar({ name, tone = 'sales', size = 'md' }) {
  const sizeClass = AVATAR_SIZE_CLASS[size] ?? '';
  const toneClass = AVATAR_TONE_CLASS[tone] ?? 'stamp-avatar-sales';
  return (
    <span className={`stamp-avatar ${toneClass} ${sizeClass}`.trim()} aria-hidden="true">
      {getInitials(name)}
    </span>
  );
}

export function TeamStamp({ team }) {
  const tone = team === 'accounts' ? 'team-stamp-accounts' : 'team-stamp-sales';
  return <span className={`team-stamp ${tone}`}>{team}</span>;
}
