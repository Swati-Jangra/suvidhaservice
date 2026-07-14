import Link from "next/link";
import { company } from "@/data/content";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <Link className="brand footer-brand" href="/">
            <span className="brand-mark">S</span>
            <span>
              <strong>Suvidaha</strong>
              <small>Services & Engineers</small>
            </span>
          </Link>
          <p>
            Premium construction, civil engineering, interiors, electrical services, renovation,
            and ready-to-move homes.
          </p>
        </div>
        <div>
          <h3>Company</h3>
          <Link href="/about">About</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/careers">Careers</Link>
          <Link href="/blog">Blog</Link>
        </div>
        <div>
          <h3>Services</h3>
          <Link href="/services">Construction</Link>
          <Link href="/services">Interior Design</Link>
          <Link href="/services">Civil Engineering</Link>
          <Link href="/services">Electrical Work</Link>
        </div>
        <div>
          <h3>Contact</h3>
          <p>{company.phone}</p>
          <p>{company.email}</p>
          <p>New Delhi NCR, India</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 {company.name}. All rights reserved.</p>
        <Link href="/">Back to home ↑</Link>
      </div>
    </footer>
  );
}
