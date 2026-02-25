import React, { useState } from 'react';

export default function InteractiveLayout() {
  const [dark, setDark] = useState(false);
  const [query, setQuery] = useState('');
  const items = [
    { id: 1, title: 'Course feedback', meta: 'See recent responses' },
    { id: 2, title: 'Instructor analytics', meta: 'Engagement trends' },
    { id: 3, title: 'Service queue', meta: 'Open tickets and SLA' },
    { id: 4, title: 'Student growth', meta: 'Enrollment and churn' },
    { id: 5, title: 'Surveys', meta: 'Create and manage surveys' },
    { id: 6, title: 'Settings', meta: 'Manage access and roles' }
  ];

  function toggleTheme() {
    setDark(d => !d);
    const root = document.documentElement;
    if (!dark) root.classList.add('dark'); else root.classList.remove('dark');
  }

  return (
    <div className="app-root">
      <header className="header">
        <div className="brand">
          <div className="logo">FS</div>
          <div>
            <div style={{fontWeight:700,fontSize:18}}>FSAD Dashboard</div>
            <div style={{fontSize:12,color:'#64748b'}}>Interactive preview</div>
          </div>
        </div>

        <div className="search" role="search">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{opacity:0.6}}>
            <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
            <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></circle>
          </svg>
          <input placeholder="Search features, feedback or users..." value={query} onChange={e=>setQuery(e.target.value)} />
          <button className="cta">Create</button>
        </div>

        <div className="controls">
          <div className="toggle" data-on={dark} onClick={toggleTheme} aria-label="Toggle theme">
            <div className="knob" />
          </div>
        </div>
      </header>

      <main className="container">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:16}}>
          <h3 style={{margin:0}}>Overview</h3>
          <div style={{color:'#64748b',fontSize:13}}>Quick actions</div>
        </div>

        <div className="grid">
          {items.filter(i => i.title.toLowerCase().includes(query.toLowerCase())).map(item=> (
            <article key={item.id} className="card">
              <div className="title">{item.title}</div>
              <div className="meta">{item.meta}</div>
              <div style={{marginTop:12}}>
                <button className="cta">Open</button>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
