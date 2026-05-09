import React from 'react'
import './ViewDetails.css'

export default function ViewDetails({ navigate }) {
  return (
    <div className="mobile-container">
      <div className="topbar">
        <div className="left">
          <div className="menu-icon">☰</div>
          <div>Digital Bus Pass</div>
        </div>
        <svg className="bell-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  <circle cx="12" cy="2" r="1" fill="white" stroke="none" />
</svg>
      </div>

      <div className="route-card">
        <h2>Teen Hath Naka</h2>
        <div className="arrow">⇌</div>
        <h3>TCS Olympus</h3>
        <div className="timings">
          <div>Office In - 08:15</div>
          <div>Office Out - 18:45</div>
        </div>
      </div>

      <div className="pass-card">
        <svg className="green-corner" viewBox="0 0 95 95" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M0 0 L0 95 Q0 35 60 0 Z" fill="#10d400" />
        </svg>
        <div className="pass-content">
          <div className="title">Confirmed Bus Pass</div>
          <div className="divider"></div>

          <div className="details-grid">
            <div>
              <div className="label">Name</div>
              <div className="value">MUNAGALA MIDHUN REDDY</div>
            </div>
            <div>
              <div className="label">Employee ID</div>
              <div className="value">2865096</div>
            </div>
            <div>
              <div className="label">Bus Stop Name</div>
              <div className="value">Cadbury Junction, Thane W</div>
            </div>
            <div>
              <div className="label">Route Type</div>
              <div className="value">Both</div>
            </div>
            <div>
              <div className="label">Start Date</div>
              <div className="value">1st May, 2026</div>
            </div>
            <div>
              <div className="label">End Date</div>
              <div className="value">31st May, 2026</div>
            </div>
          </div>

          <div className="route-text">Route : Teen Hath Naka To TCS Olympus And Return Via-Slow</div>
        </div>
        <button className="btn" onClick={() => navigate('qr')}>
          View QR
        </button>
      </div>

      <div className="logo">
        <img src="/tcs_logo.jpg" alt="TCS Logo" />
      </div>
    </div>
  )
}