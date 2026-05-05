import styles from './Stats.module.css';

const stats = [
  { value: '50K', label: 'Teams worldwide', suffix: '+' },
  { value: '2.4M', label: 'Projects shipped', suffix: '+' },
  { value: '99.99', label: 'Uptime SLA', suffix: '%' },
  { value: '4.9', label: 'Average rating', suffix: '/5' },
];

export default function Stats() {
  return (
    <section className={styles.stats}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {stats.map((stat, i) => (
            <div key={i} className={styles.stat}>
              <div className={styles.value}>
                {stat.value}
                <span className={styles.suffix}>{stat.suffix}</span>
              </div>
              <div className={styles.label}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
