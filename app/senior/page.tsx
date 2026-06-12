'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { createSeniorProfile } from '@/lib/supabase-operations';
import { generateUuid } from '@/lib/uuid';
import { optionButtonClasses, toggleSelection } from '@/lib/ui-utils';

const questions = [
  'What is your name?',
  'Which activities would you enjoy? Pick as many as you like.',
  'Which days and time slots work best for you?',
  'Do you need any mobility or support accommodations? (optional)',
  'Who should we call in an emergency?',
];

const interestOptions = [
  'Walking',
  'Coffee & chat',
  'Meals',
  'Reading',
  'Gardening',
  'Games & puzzles',
  'Music',
  'Crafts',
];

const mobilityOptions = [
  'No extra support needed',
  'Uses walking aid',
  'Needs wheelchair access',
  'Prefers seated activities',
  'Hearing support',
  'Visual support',
];

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const timeSlots = ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM'];

export default function SeniorChatbotPage() {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [interests, setInterests] = useState<string[]>([]);
  const [availability, setAvailability] = useState<string[]>([]);
  const [mobilityNotes, setMobilityNotes] = useState<string[]>([]);
  const [emergencyContact, setEmergencyContact] = useState('');
  const [complete, setComplete] = useState(false);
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

  const stepValid =
    step === 0
      ? name.trim().length > 0
      : step === 1
      ? interests.length > 0
      : step === 2
      ? availability.length > 0
      : step === 3
      ? true
      : step === 4
      ? emergencyContact.trim().length > 0
      : false;

  const handleNext = async () => {
    if (!stepValid || loading) return;

    if (step < questions.length - 1) {
      setStep(step + 1);
      return;
    }

    setLoading(true);
    setError('');

    try {
      const userId = generateUuid();

      const profile = await createSeniorProfile(userId, {
        name: name.trim(),
        interests,
        availability,
        mobilityNotes,
        emergencyContact: emergencyContact.trim(),
      });

      setSavedId(profile?.id || userId);
      setComplete(true);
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
        <h1>Senior Pilot Onboarding</h1>
        <p className="page-note">Answer questions using text and multiple-choice options to improve matching.</p>
      </div>

      {!complete ? (
        <section className="section-card">
          <p className="page-label">
            <strong>Chatbot:</strong> {questions[step]}
          </p>

          {step === 0 && (
            <div className="form-field">
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Enter your name"
                className="input-field"
              />
            </div>
          )}

          {step === 1 && (
            <div className="option-list">
              {interestOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setInterests(toggleSelection(interests, option))}
                  disabled={loading}
                  className={optionButtonClasses(interests.includes(option), loading)}
                >
                  {option}
                </button>
              ))}
            </div>
          )}

          {step === 2 && (
            <div className="form-section">
              <p className="page-label">Select one or more day/time slots:</p>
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
          )}

          {step === 3 && (
            <div className="option-list">
              {mobilityOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setMobilityNotes(toggleSelection(mobilityNotes, option))}
                  disabled={loading}
                  className={optionButtonClasses(mobilityNotes.includes(option), loading)}
                >
                  {option}
                </button>
              ))}
            </div>
          )}

          {step === 4 && (
            <div className="form-field">
              <input
                value={emergencyContact}
                onChange={(event) => setEmergencyContact(event.target.value)}
                placeholder="Emergency contact name and phone"
                className="input-field"
              />
            </div>
          )}

          {error && <p className="error-text">Error: {error}</p>}

          <button onClick={handleNext} disabled={!stepValid || loading} className="button-primary">
            {loading ? 'Saving...' : step < questions.length - 1 ? 'Next' : 'Finish'}
          </button>
        </section>
      ) : (
        <section className="section-card">
          <h2>Thank you!</h2>
          <p className="page-note">Your senior profile is ready for pilot matching.</p>
          <pre className="preformatted">
            {JSON.stringify(
              {
                profileId: savedId,
                name,
                interests,
                availability,
                mobilityNotes,
                emergencyContact,
              },
              null,
              2
            )}
          </pre>
          <Link href="/" className="button-secondary">
            Back to Kampungplus home
          </Link>
        </section>
      )}
    </main>
  );
}
