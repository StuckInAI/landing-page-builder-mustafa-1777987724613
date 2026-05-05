import { Zap, Shield, Users, BarChart2, Globe, Layers } from 'lucide-react';
import styles from './Features.module.css';

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Build and deploy in seconds with our optimized infrastructure. Zero cold starts, instant previews, and sub-100ms response times.',
    accent: true,
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'SOC 2 Type II certified with end-to-end encryption, SSO, audit logs, and fine-grained access controls built in from day one.',
    accent: false,
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Real-time multiplayer editing, threaded comments, live cursors, and async workflows that keep distributed teams in perfect sync.',
    accent: false,
  },
  {
    icon: BarChart2,
    title: 'Advanced Analytics',
    description: 'Deep insights into team velocity, project health, and bottlenecks. Make data-driven decisions with beautiful, actionable dashboards.',
    accent: false,
  },
  {
    icon: Globe,
    title: 'Global CDN',
    description: 'Deploy to 150+ edge locations worldwide. Your app is always fast, no matter where your users are located.',
    accent: false,
  },
  {
    icon: Layers,
    title: 'Integrations',
    description: 'Connect with 200+ tools your team already loves. GitHub, Jira, Slack, Figma, and more — all in one unified workspace.',
    accent: false,
  },
];

export default function Features() {
  return (
    <section id="features" className={styles.features}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionBadge}>Features</span>
          <h2 className={styles.sectionTitle}>Everything your team needs to ship</h2>
          <p className={styles.sectionSubtitle}>
            Lumina brings together the tools modern teams need to move fast and build great products.
          </p>
        </div>

        <div className={styles.grid}>
          {features.map((feature, i) => (
            <div key={i} className={`${styles.card} ${feature.accent ? styles.cardAccent : ''}`}>
              <div className={`${styles.iconWrap} ${feature.accent ? styles.iconAccent : ''}`}>
                <feature.icon size={22} />
              </div>
              <h3 className={styles.cardTitle}>{feature.title}</h3>
              <p className={styles.cardDesc}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
