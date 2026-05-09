import React from 'react'
import './QRPage.css'

export default function QRPage({ navigate }) {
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

      <div className="qr-card">
        <svg className="green-corner" viewBox="0 0 95 95" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M0 0 L0 95 Q0 35 60 0 Z" fill="#10d400" />
        </svg>
        <div className="qr-content">
          <div className="title">Confirmed Bus Pass</div>
          <div className="divider"></div>
          <div className="qr-box">
            <img src="/qr_f.png" alt="QR Code" />
          </div>
        </div>
        <button className="btn" onClick={() => navigate('details')}>
          View Details
        </button>
      </div>

      <div className="logo">
        <img src="/tcs_logo.jpg" alt="TCS Logo" />
      </div>
    </div>
  )
}