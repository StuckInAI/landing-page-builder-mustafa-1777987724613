import styles from './LogoBar.module.css';

const logos = [
  'Vercel', 'Stripe', 'Linear', 'Notion', 'Figma', 'GitHub', 'Slack', 'Atlassian',
];

export default function LogoBar() {
  return (
    <section className={styles.logoBar}>
      <div className={styles.container}>
        <p className={styles.label}>Trusted by teams at the world's best companies</p>
        <div className={styles.logos}>
          {logos.map((name) => (
            <div key={name} className={styles.logoItem}>
              <span>{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
