'use client';

import Link from 'next/link';
import { useState } from 'react';

const mockSessions = [
  {
    id: '1',
    senior: 'Mrs. Lim',
    date: '2026-07-01',
    time: '10:00 AM',
    companion: 'Amina',
    status: 'Confirmed',
  },
  {
    id: '2',
    senior: 'Mr. Tan',
    date: '2026-07-03',
    time: '2:00 PM',
    companion: 'Justin',
    status: 'Pending',
  },
];

export default function DashboardPage() {
  const [sessions] = useState(mockSessions);

  return (
    <main>
      <div className="page-topbar">
        <Link href="/" className="page-backlink">
          ← Back to Kampungplus home
        </Link>
      </div>

      <div className="page-header">
        <h1>Pilot Dashboard</h1>
        <p className="page-note">Review session requests, bookings, and feedback for the pilot.</p>
      </div>

      <div className="page-links">
        {sessions.map((session) => (
          <div key={session.id} className="status-card">
            <h2>{session.senior}</h2>
            <p>{session.date} · {session.time}</p>
            <p>Companion: {session.companion}</p>
            <p>Status: {session.status}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
