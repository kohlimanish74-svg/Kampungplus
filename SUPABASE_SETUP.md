# Kampungplus Supabase Integration Setup

## Quick Start

Follow these steps to set up your Supabase database for Phase 1:

### Step 1: Create Tables

1. Go to your Supabase dashboard: https://supabase.com
2. Navigate to your project: `kampungplus`
3. Go to the **SQL Editor** section
4. Click **New Query**
5. Copy and paste the SQL from `supabase/migrations/001_initial_schema.sql`
6. Click **Run** to execute the migration

This will create all required tables for Phase 1:
- `users` — User accounts with roles (senior, companion, caregiver)
- `senior_profiles` — Senior companion preferences
- `companion_profiles` — Companion availability and skills
- `sessions` — Booking requests and confirmations
- `matches` — Matching algorithm results
- `feedback` — Session ratings and visit notes

### Step 2: Verify Your App

After creating the tables, the app will start saving data to Supabase:

1. Go to `https://kampungplus.vercel.app/senior` and complete the Senior Chatbot onboarding
2. Go to `https://kampungplus.vercel.app/companion` and complete the Companion Portal registration
3. Check your Supabase dashboard **Table Editor** to see the saved profiles

### Current Integration

✅ **Senior Chatbot** — Saves senior profiles to Supabase
✅ **Companion Portal** — Saves companion profiles to Supabase
⏳ **Sessions & Matching** — Ready for next phase

### Testing

You can query the data directly in Supabase:

```sql
-- View all senior profiles
SELECT * FROM senior_profiles;

-- View all companion profiles
SELECT * FROM companion_profiles;

-- View all sessions
SELECT * FROM sessions;
```

### Next Steps

Once tables are created, Phase 1 can extend to:
- Session booking flow (seniors request sessions)
- Simple matching algorithm
- Session acceptance flow (companions accept/decline)
- Feedback and ratings system
