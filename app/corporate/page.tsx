'use client';

import Link from 'next/link';

export default function CorporatePage() {
  return (
    <main>
      <div className="page-topbar">
        <Link href="/" className="page-backlink">
          ← Back to Kampungplus home
        </Link>
      </div>

      <div className="page-header">
        <h1>Corporate Portal</h1>
        <p className="page-note">This page is a placeholder for corporate testing and pilot controls.</p>
      </div>

      <div className="page-links">
        <div className="status-card">
          <h2>Pilot status</h2>
          <p>Session testing and user flow validation can be tracked here.</p>
        </div>
        <div className="status-card">
          <h2>Test actions</h2>
          <p>In later phases, corporate users can upload pilot requirements and review progress.</p>
        </div>
      </div>
    </main>
  );
}
