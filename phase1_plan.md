# Kampungplus Phase 1 Plan

## Purpose
Phase 1 is the Validation and MVP stage for Kampungplus. The goal is to deliver a pilot-ready senior-companion matching, booking, and messaging experience using Vercel + Supabase, while preserving senior usability and trust.

## Phase 1 Objectives
- Validate the core senior-companion matching model.
- Enable seniors to request companionship sessions easily.
- Enable Kampung Crew companions to accept and manage sessions.
- Support basic feedback and pilot usability improvements.
- Collect early user insights from a small Singapore pilot.

## Core Phase 1 Scope
### Must-have features
- Senior onboarding and profile creation
- Companion app onboarding and availability management
- Matching engine that uses proximity, activity preferences, and compatibility
- Session booking, confirmation, cancellation, and schedule management
- Basic messaging and notifications for session flow
- Companion visit notes and session ratings
- Pilot launch support and feedback collection

### Boundaries for Phase 1
- Focus on in-person-first companionship; virtual support is secondary
- Use a dummy chatbot for the Phase 1 senior experience instead of WhatsApp APIs
- No nationwide or multi-region rollout yet
- No formal government agency onboarding
- Marketplace, advanced analytics, and CSR subsidy management are reserved for later phases

## Key Personas and Phase 1 Journeys
### Senior
- Onboard via a dummy chatbot or a simplified form
- Create or update profile: interests, mobility, availability, emergency contact
- Request a companion session or receive a recommended match
- Confirm or cancel bookings with simple notifications
- Rate session after completion

### Kampung Crew Companion
- Register and complete profile, verification, and availability
- View matched session requests
- Accept or decline bookings and manage schedule
- Record visit notes after each session
- Receive ratings and basic session history

### Family / Caregiver (Phase 1 visibility)
- Receive alerts for senior bookings and session status
- View session history and companion notes at a high level

## Phase 1 Architecture and Implementation Approach
### Platform
- Frontend: Next.js on Vercel for the companion portal and caregiver interface
- Backend/Data: Supabase Postgres, Auth, Realtime, Storage, Edge Functions
- Senior interface: dummy chatbot flow for onboarding and bookings
- Notifications: chatbot messages plus fallback email/SMS for reminders

### Data model essentials
- Users: senior, companion, caregiver roles
- Profiles: senior preferences, companion skills, availability windows
- Sessions: booking requests, confirmed visits, status changes
- Matches: score or reasons based on location/activity/compatibility
- Feedback: visit notes, companion ratings

### Integration approach
- Use Supabase Auth for login and role-based access
- Build simple rules for a first-pass match engine
- Keep WhatsApp integration modular for later expansion
- Keep payment out of the first development spike unless pilot feedback requires it immediately

## Phase 1 Milestones
- [x] Define detailed MVP feature set and success criteria
- [x] Finalize data model and user flows
- [x] Build senior onboarding + companion onboarding flows
- [x] Build booking and matching flows
- [x] Add messaging/notification and feedback flows
- [x] Prepare pilot validation plan and feedback instrumentation

## Success Criteria for Phase 1
- [x] A senior can request a companion session through the planned pilot interface
- [x] A companion can onboard, receive requests, and confirm sessions
- [x] Sessions can be matched and scheduled reliably
- [x] Companion notes and session ratings can be captured
- [x] Pilot users can provide feedback on the process

## Next step before coding
- Confirm the final Phase 1 feature list and acceptance criteria with you
- Decide whether to start with the senior WhatsApp flow or the companion portal first
- Agree on the minimum viable data model and first set of screens
