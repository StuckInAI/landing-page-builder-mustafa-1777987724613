import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import clsx from 'clsx';
import styles from './FAQ.module.css';

const faqs = [
  {
    question: 'How does the free plan work?',
    answer: 'The free Starter plan gives you everything you need to get started — up to 5 team members, 3 active projects, and 5GB of storage. No credit card required. You can upgrade anytime.',
  },
  {
    question: 'Can I change plans at any time?',
    answer: 'Yes! You can upgrade, downgrade, or cancel your plan at any time. If you upgrade mid-cycle, you\'ll be prorated. If you downgrade, changes take effect at the next billing date.',
  },
  {
    question: 'What integrations are available?',
    answer: 'Lumina integrates with 200+ tools including GitHub, GitLab, Bitbucket, Jira, Slack, Figma, Notion, Linear, Datadog, PagerDuty, and many more. We also offer a REST API and webhooks for custom integrations.',
  },
  {
    question: 'How secure is my data?',
    answer: 'We take security seriously. Lumina is SOC 2 Type II certified, uses AES-256 encryption at rest and TLS 1.3 in transit, supports SSO/SAML, provides detailed audit logs, and undergoes regular third-party penetration testing.',
  },
  {
    question: 'Do you offer a discount for nonprofits or startups?',
    answer: 'Yes! We offer a 50% discount for registered nonprofits and early-stage startups (less than $1M in funding). Contact our team with proof of eligibility and we\'ll get you set up.',
  },
  {
    question: 'What kind of support do you offer?',
    answer: 'Starter plans get access to our community forum and documentation. Pro plans include priority email support with a 4-hour SLA. Enterprise plans get a dedicated customer success manager and 24/7 support.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section id="faq" className={styles.faq}>
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionBadge}>FAQ</span>
          <h2 className={styles.sectionTitle}>Frequently asked questions</h2>
          <p className={styles.sectionSubtitle}>
            Everything you need to know about Lumina. Can't find your answer?
            <a href="#" className={styles.contactLink}> Chat with our team →</a>
          </p>
        </div>

        <div className={styles.list}>
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={clsx(styles.item, openIndex === i && styles.itemOpen)}
            >
              <button
                className={styles.question}
                onClick={() => toggle(i)}
              >
                <span>{faq.question}</span>
                <ChevronDown
                  size={18}
                  className={clsx(styles.chevron, openIndex === i && styles.chevronOpen)}
                />
              </button>
              {openIndex === i && (
                <div className={styles.answer}>
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
