import { Check } from 'lucide-react';
import styles from './Pricing.module.css';

const plans = [
  {
    name: 'Starter',
    price: '$0',
    period: 'forever',
    description: 'Perfect for small teams getting started.',
    features: [
      'Up to 5 team members',
      '3 active projects',
      '5GB storage',
      'Basic analytics',
      'Community support',
    ],
    cta: 'Get started free',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '$29',
    period: 'per seat / month',
    description: 'For growing teams that need more power.',
    features: [
      'Unlimited team members',
      'Unlimited projects',
      '100GB storage',
      'Advanced analytics',
      'Priority support',
      'SSO & audit logs',
      'Custom integrations',
    ],
    cta: 'Start 14-day trial',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'contact us',
    description: 'For large organizations with complex needs.',
    features: [
      'Everything in Pro',
      'Dedicated infrastructure',
      'SLA guarantee',
      'Custom contracts',
      'Onboarding & training',
      'SAML / SCIM',
      '24/7 dedicated support',
    ],
    cta: 'Contact sales',
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className={styles.pricing}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionBadge}>Pricing</span>
          <h2 className={styles.sectionTitle}>Simple, transparent pricing</h2>
          <p className={styles.sectionSubtitle}>
            No hidden fees, no surprise overages. Start free and scale as you grow.
          </p>
        </div>

        <div className={styles.grid}>
          {plans.map((plan, i) => (
            <div key={i} className={`${styles.card} ${plan.highlighted ? styles.cardHighlighted : ''}`}>
              {plan.highlighted && (
                <div className={styles.popularBadge}>Most Popular</div>
              )}
              <div className={styles.planName}>{plan.name}</div>
              <div className={styles.priceRow}>
                <span className={styles.price}>{plan.price}</span>
                <span className={styles.period}>{plan.period}</span>
              </div>
              <p className={styles.planDesc}>{plan.description}</p>
              <button
                className={plan.highlighted ? styles.btnPrimary : styles.btnSecondary}
              >
                {plan.cta}
              </button>
              <ul className={styles.features}>
                {plan.features.map((f, j) => (
                  <li key={j} className={styles.featureItem}>
                    <span className={styles.checkIcon}><Check size={14} /></span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
