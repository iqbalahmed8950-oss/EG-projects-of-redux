import React from 'react'
import ComData from "./User-Profile cards/ComData.json"
import "./Style.css"

const App = () => {
  return (
    <main className="page-shell">
      <header className="head-container">
        <div className="brand-mark" aria-hidden="true">
          <span>U</span>
        </div>
        <div className="header-copy">
          <p className="eyebrow">Professional network</p>
          <h1>Meet the team</h1>
          <p className="subtitle">Connect with industry leaders and elite talent.</p>
        </div>
        <div className="member-count" aria-label={`${ComData.length} team members`}>
          <strong>{ComData.length}</strong>
          <span>Members</span>
        </div>
      </header>

      <section className="main-container" aria-label="Team members">
        <div className="section-heading">
          <div>
            <p className="eyebrow">People</p>
            <h2>Featured profiles</h2>
          </div>
          <button className="filter-button" type="button">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 7h16M7 12h10M10 17h4" />
            </svg>
            All members
          </button>
        </div>

        <div className="containers-adj">
          {ComData.map((item, index) => {
            const statusClass = item.status.toLowerCase().replace(/\s+/g, '-')

            return (
              <article className="sep-cont" key={item.id} style={{ '--delay': `${index * 80}ms` }}>
                <div className="card">
                  <div className="card-pattern" aria-hidden="true" />
                  <span className={`status-badge ${statusClass}`}>
                    <span className="status-dot" />
                    {item.status.trim()}
                  </span>
                </div>

                <div className="profile-image-wrap">
                  <img src={item.image} alt={`${item.tittle.trim()} profile`} className="card-image" />
                </div>

                <div className="content-info">
                  <h2>{item.tittle.trim()}</h2>
                  <p className="role">{item.workFor.trim()}</p>

                  <div className="details">
                    <div className="detail-row">
                      <span className="detail-icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24"><path d="M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>
                      </span>
                      <span className="Q">Experience</span>
                      <strong className="A">{item.expirience.trim()}</strong>
                    </div>

                    <div className="detail-row">
                      <span className="detail-icon" aria-hidden="true">
                        <svg viewBox="0 0 24 24"><path d="M4 6h16v12H4zM4 7l8 6 8-6" /></svg>
                      </span>
                      <span className="Q">Email</span>
                      <a className="A email" href={`mailto:${item.email.trim()}`}>{item.email.trim()}</a>
                    </div>
                  </div>

                  <a className="profile-link" href={`mailto:${item.email.trim()}`}>
                    View profile
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      </section>
    </main>
  )
}

export default App
