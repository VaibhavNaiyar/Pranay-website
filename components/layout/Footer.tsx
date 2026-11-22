import Link from 'next/link';
import { Mail, Mark, Phone, Pin } from '@/components/ui/Icons';
import { families, site, stats } from '@/lib/content';
import { navItems } from '@/lib/sections';

/**
 * The footer carries navigation and contact details, and nothing else.
 *
 * It deliberately has NO enquiry form: the contact section already has one,
 * and two forms asking for the same thing is a worse experience rather than
 * a second chance. Same reasoning for the WhatsApp and email shortcuts that
 * used to sit here, both of which already exist further up the page.
 */
export default function Footer() {
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft__main">
          <div className="ft__brand">
            <span className="mark">
              <Mark />
              <span className="mark__txt">
                {site.name}
                <em>{site.tagline}</em>
              </span>
            </span>
            {/* the same three figures as the About section, in its colours */}
            <ul className="ft__stats">
              {stats.map((s) => (
                <li key={s.label}>
                  <b>
                    {s.value}
                    {s.suffix ?? ''}
                  </b>
                  <span>{s.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="ft__col">
            <h4>Company</h4>
            <nav aria-label="Footer">
              {navItems.map((n) => (
                <Link key={n.href} href={n.href}>
                  {n.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="ft__col">
            <h4>Range</h4>
            <nav aria-label="Product range">
              {families.map((f) => (
                <Link key={f.id} href={`/fabrics?family=${f.id}`}>
                  {f.title}
                </Link>
              ))}
            </nav>
          </div>

          <div className="ft__col">
            <h4>Contact details</h4>
            <ul className="ft__contact">
              <li>
                <Phone />
                <a href={site.phoneHref}>{site.phone}</a>
              </li>
              <li>
                <Mail />
                <a href={site.emailHref}>{site.email}</a>
              </li>
              <li>
                <Pin />
                <span>
                  {site.city}, {site.region}, {site.country}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="ft__legal">
          <p>
            © {new Date().getFullYear()} {site.name} · Fabric dyeing and knitted fabric manufacture
          </p>
        </div>
      </div>
    </footer>
  );
}
