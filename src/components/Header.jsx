export default function Header({ tasks, user, onLogout }) {
  const total = tasks.length;
  const pending = tasks.filter(t => t.status === 'pending').length;
  const completed = tasks.filter(t => t.status === 'completed').length;
  const overdue = tasks.filter(t => {
    if (t.status === 'completed') return false;
    if (!t.dueDate) return false;
    return new Date(t.dueDate) < new Date();
  }).length;

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric'
  });

  return (
    <div className="hero">
      <div className="container">
        <nav className="nav">
          <div className="nav-logo">
            <div className="nav-logo-icon">📋</div>
            <div>
              <div className="nav-title">StudySync</div>
              <div className="nav-date">{today}</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '13px', opacity: 0.7 }}>Hi, {user?.name}</span>
            <button className="focus-btn" onClick={onLogout}>Logout</button>
          </div>
        </nav>

        <h1>Stay ahead of every deadline.</h1>
        <p>A quiet, focused space to capture assignments, track exams, and watch your week get lighter as you check things off.</p>

        <div className="stats-row">
          <div className="stat-card">
            <div className="stat-label">TOTAL <span className="stat-icon blue">☰</span></div>
            <div className="stat-value">{total}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">PENDING <span className="stat-icon blue">☰</span></div>
            <div className="stat-value">{pending}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">COMPLETED <span className="stat-icon green">✓</span></div>
            <div className="stat-value">{completed}</div>
          </div>
          <div className="stat-card">
            <div className="stat-label">OVERDUE <span className="stat-icon orange">⚠</span></div>
            <div className="stat-value">{overdue}</div>
          </div>
        </div>
      </div>
    </div>
  );
}