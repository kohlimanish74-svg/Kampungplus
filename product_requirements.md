# Kampungplus Product Requirements

## 1. Purpose
Kampungplus is a Singapore-first companionship platform for seniors aged 65-75, connecting them with paid and motivated young companions called Kampung Crew (KC, 18-28). The product will deliver safe, in-person-first companionship experiences while supporting future virtual options, using a WhatsApp-based senior experience and a dedicated companion mobile app.

## 2. Goals
- Launch a pilot in Singapore focused on in-person companionship.
- Enable easy discovery, booking, and management of companionship sessions.
- Provide a senior-friendly interface with minimal friction.
- Support a companion platform optimized for gig-style work and onboarding.
- Enable caregiver visibility, corporate CSR subsidy support, and a marketplace for local events and age-tech products.
- Maintain trust, safety, and high-quality service matching.

## 3. Business Objectives
- Acquire early adopters in Singapore and validate the senior-companion matching model.
- Generate revenue from subscription plans and corporate partnerships.
- Establish Kampungplus as a trusted social impact brand with youth energy and caregiving credibility.
- Build an operationally simple platform on Vercel + Supabase.

## 4. Scope
### In scope for MVP
- Senior onboarding using a WhatsApp-based interface.
- Kampung Crew companion app for registration, scheduling, session management, and ratings.
- Matching engine that balances location, activity preferences, and personality compatibility.
- Booking and calendar management for sessions and group activity scheduling.
- Payment support for direct senior payment, caregiver-paid plans, and corporate subsidy options.
- Marketplace for local events, classes, and age-tech products.
- Trust and safety features: identity verification, background checks, emergency contacts, ratings and reviews.
- Wellbeing metrics and analytics for loneliness reduction, wellness, and engagement.
- Platform built on Vercel and Supabase.

### Out of scope for MVP
- Government agency onboarding and formal service provider listings.
- Advanced nationwide or multi-country rollout.
- Comprehensive telehealth integrations.
- Full native mobile apps for seniors.

## 5. Personas
### Senior
- Age 65-75, may be living alone or with limited social engagement.
- Wants reliable companionship, easy scheduling, and activities aligned to her interests.
- Prefers simple interfaces, ideally WhatsApp messaging rather than a new native app.

### Kampung Crew Companion
- Age 18-28, motivated to earn and gain experience in social support.
- Prefers gig-style flexibility and straightforward onboarding.
- Needs a mobile app to manage bookings, sessions, and payments.

### Family / Caregiver
- Wants control, visibility, and reassurance into senior activity and wellbeing.
- Needs scheduling, alerts, and reporting without needing to manage the companion directly.

### Corporate Partner
- Interested in CSR programs and subsidizing senior companionship for social impact.
- Wants long-term employee program alignment and easy funding mechanisms.

## 6. Functional Requirements
### 6.1 Senior Experience
- R1: Senior onboarding via WhatsApp integration.
- R2: Senior profile creation with preferences, interests, mobility, availability, and emergency contacts.
- R3: Easy session booking and confirmation through WhatsApp prompts or simple forms.
- R4: Activity suggestions and reminders via WhatsApp or SMS.
- R5: Rating companions after sessions.
- R6: Access wellbeing prompts and follow-up check-ins.

### 6.2 Companion Experience
- R7: Companion app registration, verification, and profile creation.
- R8: Availability management and schedule handling.
- R9: Session acceptance, rescheduling, and visit note logging.
- R10: Training progress tracking and onboarding tasks.
- R11: Ratings and payment tracking.

### 6.3 Matching and Discovery
- R12: Match seniors and companions by proximity, activity, and personality.
- R13: Discover local events, classes, and age-tech products in a marketplace.
- R14: Offer both one-on-one companionship and separate group activity scheduling.

### 6.4 Scheduling and Payments
- R15: Shared calendar for seniors, family/caregivers, and companions.
- R16: Booking reminders via notifications, WhatsApp/SMS, and email.
- R17: Payment flows for seniors, caregivers, and corporate subsidies. No transaction fee model for year one.

### 6.5 Safety and Trust
- R18: Identity verification for all Kampung Crew companions.
- R19: Mandatory basic onboarding and training modules.
- R20: Emergency contact and help button support.
- R21: Privacy controls and consent management.

### 6.6 Metrics and Reporting
- R22: Track loneliness reduction, wellness, and engagement metrics.
- R23: Provide caregiver reports on session history and wellbeing.
- R24: Capture conversion, retention, NPS, and subscription metrics.

## 7. Nonfunctional Requirements
- N1: Use Vercel and Supabase as the single platform foundation.
- N2: Ensure high availability and performance during peak booking windows.
- N3: Meet accessibility best practices for seniors.
- N4: Store data securely with encryption at rest and in transit.
- N5: Support Singapore time zone and regional currency by default.
- N6: Provide a maintainable architecture with low operational overhead.

## 8. Acceptance Criteria
- A senior can register, create a profile, and request a companion session through WhatsApp.
- A Kampung Crew companion can register, manage availability, accept sessions, and submit visit notes.
- The matching engine successfully matches by proximity, activities, and personality criteria.
- Family/caregivers can see session schedules and receive alerts.
- Marketplace items can be listed and booked by seniors/caregivers.
- Corporate subsidy flows can apply a partial payment discount.
- Wellbeing and engagement metrics are captured and visible in reports.

## 9. Risks and Assumptions
- Assumption: WhatsApp integration is the simplest senior-friendly interface.
- Risk: Seniors may still prefer voice or phone support beyond WhatsApp.
- Assumption: Kampung Crew will adopt a gig-style companion experience.
- Risk: Matching quality may require tuning before high retention is attainable.
- Assumption: Vercel + Supabase can support the MVP workload effectively.

## 10. Future Enhancements
- Expand to native senior mobile apps.
- Add advanced AI-driven matching and personalized wellbeing recommendations.
- Add formal service provider listings and government partnerships.
- Introduce multi-city and multi-region support.
- Add richer group activity coordination and community events.
