import { Quote } from 'lucide-react';
import styles from './Testimonials.module.css';

const testimonials = [
  {
    quote: "Lumina completely transformed how our team ships products. We went from 2-week cycles to daily deploys. It's the single biggest lever we pulled this year.",
    author: 'Sarah Chen',
    role: 'VP of Engineering',
    company: 'Metaflow',
    initials: 'SC',
    color: 'var(--color-primary)',
  },
  {
    quote: "The analytics alone are worth 10x the price. We finally have visibility into where we're losing velocity and can fix bottlenecks before they become crises.",
    author: 'Marcus Williams',
    role: 'CTO',
    company: 'Drift Labs',
    initials: 'MW',
    color: 'var(--color-accent)',
  },
  {
    quote: "I've tried every project management tool out there. Lumina is the first one that actually feels built for how engineers work, not how managers think engineers work.",
    author: 'Priya Patel',
    role: 'Staff Engineer',
    company: 'Hyperion',
    initials: 'PP',
    color: '#a78bfa',
  },
  {
    quote: "Onboarding new engineers used to take two weeks. With Lumina it takes two days. The documentation, context, and tooling is all right there.",
    author: 'James Park',
    role: 'Engineering Manager',
    company: 'NovaTech',
    initials: 'JP',
    color: '#f59e0b',
  },
  {
    quote: "We evaluated 6 platforms before choosing Lumina. The integrations with our existing stack were seamless and the team was up and running in under an hour.",
    author: 'Elena Rodriguez',
    role: 'Director of Product',
    company: 'Skybridge',
    initials: 'ER',
    color: '#60efff',
  },
  {
    quote: "The collaboration features are game-changing. No more 'which version is the latest?' or missed comments. Everything is in sync, always.",
    author: 'David Kim',
    role: 'Lead Designer',
    company: 'Prismatic',
    initials: 'DK',
    color: '#fb7185',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className={styles.testimonials}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionBadge}>Testimonials</span>
          <h2 className={styles.sectionTitle}>Loved by engineering teams</h2>
          <p className={styles.sectionSubtitle}>
            Don't take our word for it. Here's what real teams are saying about Lumina.
          </p>
        </div>

        <div className={styles.grid}>
          {testimonials.map((t, i) => (
            <div key={i} className={styles.card}>
              <Quote size={28} className={styles.quoteIcon} />
              <p className={styles.quote}>{t.quote}</p>
              <div className={styles.author}>
                <div
                  className={styles.avatar}
                  style={{ background: `radial-gradient(circle, ${t.color}33, ${t.color}11)`, border: `1px solid ${t.color}44`, color: t.color }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className={styles.authorName}>{t.author}</div>
                  <div className={styles.authorRole}>{t.role} · {t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
