'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { createCompanionProfile } from '@/lib/supabase-operations';
import { generateUuid } from '@/lib/uuid';
import { optionButtonClasses, toggleSelection } from '@/lib/ui-utils';

const skillOptions = [
  'Conversation & companionship',
  'Walking support',
  'Meals and refreshments',
  'Reading and games',
  'Gardening and errands',
  'Household assistance',
  'Transport support',
  'Event company',
];

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const timeSlots = ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM'];

export default function CompanionPage() {
  const [name, setName] = useState('');
  const [skills, setSkills] = useState<string[]>([]);
  const [availability, setAvailability] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [savedId, setSavedId] = useState('');

  const scheduleOptions = useMemo(
    () => days.map((day) => ({
      day,
      slots: timeSlots.map((slot) => `${day} ${slot}`),
    })),
    []
  );

  const handleSubmit = async () => {
    if (!name.trim() || skills.length === 0 || availability.length === 0) return;

    setLoading(true);
    setError('');
    try {
      const userId = generateUuid();

      const profile = await createCompanionProfile(userId, {
        name: name.trim(),
        skills,
        availability,
      });

      setSavedId(profile?.id || userId);
      setSubmitted(true);
    } catch (err) {
      setError((err as Error).message || 'Failed to save profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <div className="page-topbar">
        <Link href="/" className="page-backlink">
          ← Back to Kampungplus home
        </Link>
      </div>

      <div className="page-header">
        <h1>Kampung Crew Companion Portal</h1>
        <p className="page-note">Share your skills and choose weekly slots to increase match probability.</p>
      </div>

      {!submitted ? (
        <section className="section-card">
          <div className="form-section">
            <div className="form-field">
              <label className="page-label">Name</label>
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Enter your name"
                className="input-field"
              />
            </div>

            <div className="form-field">
              <p className="page-label">Skills / Interests</p>
              <div className="option-list">
                {skillOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSkills(toggleSelection(skills, option))}
                    disabled={loading}
                    className={optionButtonClasses(skills.includes(option), loading)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-field">
              <p className="page-label">Availability</p>
              <p className="page-description">
                Pick the weekly slots you can support seniors. More matching availability improves pairing.
              </p>
              <div className="form-section">
                {scheduleOptions.map((dayConfig) => (
                  <div key={dayConfig.day}>
                    <p className="page-label" style={{ margin: 0, fontWeight: 700 }}>{dayConfig.day}</p>
                    <div className="slot-grid">
                      {dayConfig.slots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setAvailability(toggleSelection(availability, slot))}
                          disabled={loading}
                          className={optionButtonClasses(availability.includes(slot), loading)}
                        >
                          {slot.replace(`${dayConfig.day} `, '')}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {error && <p className="error-text">Error: {error}</p>}

          <button
            onClick={handleSubmit}
            disabled={!name.trim() || skills.length === 0 || availability.length === 0 || loading}
            className="button-primary"
          >
            {loading ? 'Saving...' : 'Save Profile'}
          </button>
        </section>
      ) : (
        <section className="section-card">
          <h2>Profile saved</h2>
          <p className="page-note">You are ready to receive companion session requests.</p>
          <pre className="preformatted">{JSON.stringify({ profileId: savedId, name, skills, availability }, null, 2)}</pre>
          <Link href="/" className="button-secondary">
            Back to Kampungplus home
          </Link>
        </section>
      )}
    </main>
  );
}
