import { Zap, Github, Twitter, Linkedin } from 'lucide-react';
import styles from './Footer.module.css';

const footerLinks = [
  {
    heading: 'Product',
    links: [
      { label: 'Features', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Changelog', href: '#' },
      { label: 'Roadmap', href: '#' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Press', href: '#' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Documentation', href: '#' },
      { label: 'API Reference', href: '#' },
      { label: 'Integrations', href: '#' },
      { label: 'Status', href: '#' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Cookie Policy', href: '#' },
      { label: 'Security', href: '#' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <a href="#" className={styles.logo}>
              <span className={styles.logoIcon}><Zap size={18} /></span>
              <span className={styles.logoText}>Lumina</span>
            </a>
            <p className={styles.tagline}>
              The all-in-one platform for modern engineering teams to build and ship faster.
            </p>
            <div className={styles.social}>
              <a href="#" className={styles.socialLink} aria-label="GitHub"><Github size={18} /></a>
              <a href="#" className={styles.socialLink} aria-label="Twitter"><Twitter size={18} /></a>
              <a href="#" className={styles.socialLink} aria-label="LinkedIn"><Linkedin size={18} /></a>
            </div>
          </div>

          <div className={styles.links}>
            {footerLinks.map((group) => (
              <div key={group.heading} className={styles.linkGroup}>
                <h4 className={styles.linkHeading}>{group.heading}</h4>
                <ul className={styles.linkList}>
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className={styles.link}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Lumina, Inc. All rights reserved.
          </p>
          <p className={styles.madeWith}>
            Made with ♥ for engineering teams everywhere
          </p>
        </div>
      </div>
    </footer>
  );
}
