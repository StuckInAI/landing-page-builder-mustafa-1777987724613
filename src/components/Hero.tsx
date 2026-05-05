import { ArrowRight, Play, Star } from 'lucide-react';
import styles from './Hero.module.css';

export default function Hero() {
  const handleScroll = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className={styles.hero}>
      <div className={styles.bgGlow} />
      <div className={styles.bgGrid} />

      <div className={styles.container}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          <Star size={12} className={styles.badgeStar} />
          <span>Trusted by 50,000+ teams worldwide</span>
        </div>

        <h1 className={styles.heading}>
          Build Faster,
          <span className={styles.headingAccent}> Ship Smarter</span>
          <br />with Lumina
        </h1>

        <p className={styles.subheading}>
          The all-in-one platform that empowers modern teams to collaborate
          seamlessly, automate workflows, and deliver exceptional products — all
          in one beautiful workspace.
        </p>

        <div className={styles.actions}>
          <button
            className={styles.btnPrimary}
            onClick={() => handleScroll('#pricing')}
          >
            Start for free
            <ArrowRight size={18} />
          </button>
          <button className={styles.btnSecondary}>
            <span className={styles.playBtn}><Play size={14} fill="currentColor" /></span>
            Watch demo
          </button>
        </div>

        <div className={styles.socialProof}>
          <div className={styles.avatars}>
            {['A','B','C','D','E'].map((l, i) => (
              <div key={i} className={styles.avatar} style={{ zIndex: 5 - i }}>{l}</div>
            ))}
          </div>
          <div className={styles.proofText}>
            <div className={styles.stars}>
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} fill="#f59e0b" color="#f59e0b" />
              ))}
            </div>
            <span>4.9/5 from 2,400+ reviews</span>
          </div>
        </div>

        <div className={styles.heroImage}>
          <div className={styles.dashboardMock}>
            <div className={styles.mockHeader}>
              <div className={styles.mockDots}>
                <span className={styles.dotRed} />
                <span className={styles.dotYellow} />
                <span className={styles.dotGreen} />
              </div>
              <span className={styles.mockTitle}>Lumina Dashboard</span>
            </div>
            <div className={styles.mockBody}>
              <div className={styles.mockSidebar}>
                {['Overview','Projects','Team','Analytics','Settings'].map((item) => (
                  <div key={item} className={styles.mockSidebarItem}>{item}</div>
                ))}
              </div>
              <div className={styles.mockContent}>
                <div className={styles.mockGrid}>
                  <div className={styles.mockCard}>
                    <div className={styles.mockCardLabel}>Active Projects</div>
                    <div className={styles.mockCardValue} style={{ color: 'var(--color-primary)' }}>24</div>
                    <div className={styles.mockCardBadge} style={{ background: 'var(--color-primary-light)', color: 'var(--color-primary)' }}>↑ 12%</div>
                  </div>
                  <div className={styles.mockCard}>
                    <div className={styles.mockCardLabel}>Team Members</div>
                    <div className={styles.mockCardValue} style={{ color: 'var(--color-accent)' }}>142</div>
                    <div className={styles.mockCardBadge} style={{ background: 'var(--color-accent-light)', color: 'var(--color-accent)' }}>↑ 8%</div>
                  </div>
                  <div className={styles.mockCard}>
                    <div className={styles.mockCardLabel}>Tasks Done</div>
                    <div className={styles.mockCardValue} style={{ color: '#a78bfa' }}>1,840</div>
                    <div className={styles.mockCardBadge} style={{ background: 'rgba(167,139,250,0.12)', color: '#a78bfa' }}>↑ 23%</div>
                  </div>
                  <div className={styles.mockCard}>
                    <div className={styles.mockCardLabel}>Velocity</div>
                    <div className={styles.mockCardValue} style={{ color: '#f59e0b' }}>98%</div>
                    <div className={styles.mockCardBadge} style={{ background: 'rgba(245,158,11,0.12)', color: '#f59e0b' }}>↑ 5%</div>
                  </div>
                </div>
                <div className={styles.mockChartArea}>
                  <div className={styles.mockChartLabel}>Sprint Progress</div>
                  <div className={styles.mockBars}>
                    {[60, 80, 45, 90, 70, 85, 55].map((h, i) => (
                      <div key={i} className={styles.mockBar} style={{ height: `${h}%` }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
