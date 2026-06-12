# Kampungplus Application Development Blueprint

## 1. Executive Summary
Kampungplus (kampungplus.com) is a companionship platform for seniors that connects elderly users (65-75 years) with paid and motivated young companions called the Kampung Crew (KC, 18-28 years). The initial pilot will focus on Singapore and prioritize in-person companionship while supporting virtual options later. The application should provide a safe, simple, and trusting digital experience and support both in-person and virtual companionship flows via senior-friendly interfaces (including a WhatsApp-based senior interface) and a dedicated companion mobile app.

## 2. Business Model Overview
- Problem: Seniors face loneliness, social isolation, and difficulty accessing companionship of choice — to do the activities they want to do and in their own time. Befriending is often one-directional and legacy-based, with volunteers engaging seniors in the community rather than building ongoing, flexible social connection.
- Solution: A digital platform that matches seniors with companions based on preference, scheduled visits, and activities; enables virtual and in-person support; and empowers caregivers and family members.
- Target users:
  - Seniors 65-75 years old, who may or may not be living alone but have limited opportunities for social interaction and intellectual and/or physical stimulation
  - Family members and caregivers seeking secure coordination and care for their nominated parents
  - Paid companions (Kampung Crew) and volunteer companions, plus service providers and community organizations (government agency onboarding is out of scope for day one)
  - Community organizations and local care services

## 3. Value Proposition
- For seniors: easy-to-use companionship, activity planning, reminders, and wellness check-ins.
- For families/caregivers: coordination, visibility, and reassurance through shared schedules, notifications, and progress reports.
- For companions/service providers: flexible gig-style opportunities to earn, offer companionship and support, with streamlined onboarding, mandatory basic training modules, and management; a new potential career path in social services.
- For partners: channel to reach seniors and deliver community-based services.

## 4. Revenue Streams
- Primary year-one revenue from subscription plans for families/caregivers and premium senior features (support both direct senior payment and caregiver-paid plans).
- Corporate partnerships and funding: long-term CSR employee programs and corporate-subsidies (supporting partial senior payment, e.g., 50% subsidy options).
- Sponsored content, local offers, or affiliate services adapted for seniors.

## 5. Key Product Capabilities
### 5.1 User Profiles
- Senior profile with care preferences, interests, mobility level, health notes, availability, and emergency contacts.
- Companion profile with skills, availability, certifications, training status, and rating.
- Family/caregiver profile for shared access and communication.
- Service provider profile for local partner organizations.

-### 5.2 Matching and Discovery
- Match seniors with available companions or activities based on three prioritized factors: proximity (location), activity preferences, and personality/compatibility — all three are critical to the experience and balancing during matching.
- Discovery of local events, classes, and volunteer opportunities.

### 5.3 Scheduling and Reminders
- Book companionship sessions, virtual chats, and activity visits.
- Shared calendars for seniors, families, and companions.
- Automatic reminders via app notification, SMS, or voice.

### 5.4 Communication
- Secure messaging between seniors, companions, and caregivers.
- Voice / video calls with simplified interfaces.
- Group updates and check-ins for family members.

### 5.5 Safety and Trust
- Identity verification for companions and service providers.
- Background checks and reviews.
- Emergency contact and help button.
- Privacy controls and consent management.

### 5.6 Content and Well-being
- Curated activity suggestions for cognitive, social, and physical engagement.
- Wellness resources for seniors and caregiver support.
- Event creation and participation for community activities.

## 6. Business Operations and Support
- Onboarding process for seniors, companions, and partners.
- Training and certification tracking for companion providers.
- Customer support workflows through chat, phone, or help desk.
- Analytics and reporting for usage, engagement, and service quality.

## 7. User Journey Flows
### 7.1 Senior
1. Register with simplified signup and profile setup.
2. Set companionship preferences and available times.
3. Browse or receive matched companion suggestions.
4. Book a visit, chat, or activity.
5. Receive reminders and follow-up check-ins.
6. Rate the session and update preferences.

### 7.2 Family / Caregiver
1. Create linked caregiver account and invite the senior.
2. Monitor schedule, activity history, and companion notes.
3. Receive alerts for upcoming visits or irregularities.
4. Communicate with companions and manage permissions.

### 7.3 Companion / Volunteer
1. Register and complete background verification.
2. Build a profile with available times and service types.
3. Accept or propose companion sessions.
4. Log visit notes and receive feedback.

### 7.4 Community Partner
1. Register organization and service offerings.
2. Publish local events and class schedules.
3. Allow seniors and caregivers to book services.
4. Track attendance and service outcomes.

## 8. Technology Architecture
-### 8.1 Platform Components
- WhatsApp-based senior interface (primary senior touchpoint) and a dedicated mobile app for Kampung Crew companions (iOS / Android).
- Web portal for families, caregivers, and partners.
- Backend API to support matching, scheduling, messaging, and analytics.
- Database for user profiles, bookings, activity logs, and trust data.
- Notification engine for email, push, SMS, and voice reminders.

### 8.2 Suggested Tech Stack
- Primary platform: Vercel and Supabase only.
- Frontend: Next.js (React) hosted on Vercel — single codebase for web portal and PWA-style senior interface (WhatsApp integration handled via webhooks/Edge Functions hosted on Vercel).
- Backend / Data: Supabase (Postgres) for relational data, Supabase Auth for authentication, Supabase Realtime for presence/messaging, and Supabase Storage for media.
- Serverless / Edge logic: Vercel Edge Functions and Supabase Edge Functions for business logic and webhook handling.
- Notes: The architecture intentionally relies on Vercel + Supabase as the core managed platform to minimise operational overhead; third-party integrations (SMS, telephony) can be added later but are not required in the primary stack.

### 8.3 Security and Compliance
- Data encryption at rest and in transit.
- GDPR / CCPA compliance for personal information and consent.
- Secure authentication and role-based access control.
- Regular backups and audit logs.
- Accessibility-first UI for seniors.

## 9. MVP Scope
- Senior registration and profile management.
- Companion discovery and matching.
- Booking and scheduling with reminders.
- Secure messaging and basic notifications.
- Family/caregiver shared access and alerts.
- Companion onboarding and ratings.
 - Community marketplace for local events, classes, and age-tech products (included in MVP).
 - Payment flows supporting direct senior payment, caregiver-paid subscriptions, and corporate subsidy options (50% subsidy flow as configurable).

## 10. Roadmap and Phases
### Phase 1: Validation and MVP
- [x] Build core senior-companion matching, booking, and messaging.
- [x] Launch pilot with a small group of seniors and Kampung Crew companions.
- [x] Collect feedback and improve usability.
- [x] Phase 1 planning completed and validated for the current pilot scope.

### Phase 2: Growth and Monetization
- [ ] Add premium subscriptions and partner marketplace.
- [ ] Introduce video calls, caregiver dashboards, and advanced analytics.
- [ ] Expand to local partners, CSR partners, and community programs.

### Phase 3: Scale and Ecosystem
- [ ] Add third-party integrations with healthcare providers and community services.
- [ ] Introduce AI-driven recommendations for companionship and wellness.
- [ ] Expand to multiple geographies and languages.

## 11. Metrics and Success Measures
- Active seniors, companions, and caregiver accounts.
- Session bookings, completed visits, and repeat engagement.
- User satisfaction and Net Promoter Score.
- Conversion from free to paid plans.
- Retention and referral rates.

## 12. Next Steps
- Confirm key user personas and priority use cases.
- Define MVP feature set and success criteria.
- Validate with target seniors and caregiver stakeholders.
- Build a minimum viable product with usability prioritized for seniors.
- Iterate using real user data and early partner feedback.
