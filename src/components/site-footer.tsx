import { EMAIL, socials } from "@/lib/site-data";
import { SocialIcon } from "@/components/icons";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <ul className="flex flex-wrap gap-x-6">
          <li>
            <a href={`mailto:${EMAIL}`} className="footer-link">
              <SocialIcon name="email" /> Email
            </a>
          </li>
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer me" className="footer-link">
                <SocialIcon name={s.icon} /> {s.label}
              </a>
            </li>
          ))}
          <li>
            <a href="/feed.xml" className="footer-link">
              <SocialIcon name="feed" /> RSS
            </a>
          </li>
        </ul>
        <p className="muted mt-4">© 2026 Ejikeme Amako</p>
      </div>
    </footer>
  );
}
