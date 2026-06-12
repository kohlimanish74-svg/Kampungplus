import Link from 'next/link';

const cards = [
  {
    title: 'Senior Chatbot',
    href: '/senior',
    description: 'Start the dummy senior chatbot onboarding flow.',
  },
  {
    title: 'Companion Portal',
    href: '/companion',
    description: 'Manage profile, availability, and session requests.',
  },
  {
    title: 'Corporate Portal',
    href: '/corporate',
    description: 'View corporate pilot information and testing controls.',
  },
  {
    title: 'Hello World',
    href: '/hello',
    description: 'A simple new feature to show Hello World in the app.',
  },
];

export default function Home() {
  return (
    <main>
      <section className="page-hero">
        <span className="eyebrow">Senior companionship pilot</span>
        <h1>Warm support built around real people.</h1>
        <p className="page-note">
          Kampungplus brings seniors, companions, and pilot teams together through a calm, compassionate experience.
        </p>
        <div className="hero-visual-wrap">
          <img
            className="hero-visual"
            src="/images/companionship-hero.svg"
            alt="Illustration of a senior and young adult companion spending time together"
          />
        </div>
      </section>

      <section className="page-links">
        {cards.map((card) => (
          <Link key={card.href} href={card.href} className="card">
            <h2>{card.title}</h2>
            <p>{card.description}</p>
          </Link>
        ))}
      </section>
    </main>
  );
}
