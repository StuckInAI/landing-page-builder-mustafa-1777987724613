import { ArrowRight, Sparkles } from 'lucide-react';
import styles from './CTA.module.css';

export default function CTA() {
  const handleScroll = () => {
    const target = document.querySelector('#pricing');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className={styles.cta}>
      <div className={styles.container}>
        <div className={styles.card}>
          <div className={styles.glow} />
          <div className={styles.content}>
            <div className={styles.iconWrap}>
              <Sparkles size={28} />
            </div>
            <h2 className={styles.title}>
              Ready to transform how
              <span className={styles.titleAccent}> your team ships?</span>
            </h2>
            <p className={styles.subtitle}>
              Join 50,000+ teams already using Lumina. Start free today —
              no credit card required. Upgrade anytime.
            </p>
            <div className={styles.actions}>
              <button className={styles.btnPrimary} onClick={handleScroll}>
                Get started for free
                <ArrowRight size={18} />
              </button>
              <a href="#" className={styles.btnLink}>
                Schedule a demo →
              </a>
            </div>
            <p className={styles.hint}>Free forever · No credit card · Cancel anytime</p>
          </div>
        </div>
      </div>
    </section>
  );
}
