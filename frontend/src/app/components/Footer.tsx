import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { Link } from 'react-router';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../../constants';
import { useLanguage } from '../i18n/LanguageProvider';

const currentYear = new Date().getFullYear();

const Footer = () => {
  const { translate } = useLanguage();
  return (
    <footer className="border-t border-primary/20 bg-foreground text-white">
      <div className="container mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="space-y-4 sm:space-y-0">
          {/* Main footer row */}
          <div className="flex flex-col gap-4 pb-3 sm:flex-row sm:items-center sm:justify-between">
            {/* Copyright */}
            <p className="text-xs text-white/60">
              © {currentYear} {PERSONAL_INFO.fullName}. {translate("all_rights")}
            </p>

            {/* Contact & Social */}
              <div className="flex flex-wrap items-center gap-5">
              <a
                href={SOCIAL_LINKS.email}
                className="flex items-center gap-2 text-xs text-white/70 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4" />
                Email
              </a>
              <div className="flex gap-4">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 transition-colors hover:text-white"
                  aria-label="LinkedIn"
                >
                  <FaLinkedinIn className="h-4 w-4" />
                </a>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 transition-colors hover:text-white"
                  aria-label="GitHub"
                >
                  <FaGithub className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Legal links */}
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-3 border-t border-white/10 pt-4 text-center text-xs text-white/60 sm:justify-between sm:text-left">
            <Link
              to="/privacy"
              className="transition-colors hover:text-white"
            >
              {translate("privacy_policy")}
            </Link>
            <Link
              to="/cookies"
              className="transition-colors hover:text-white"
            >
              {translate("cookie_policy")}
            </Link>
            <Link
              to="/legal"
              className="transition-colors hover:text-white"
            >
              {translate("legal_notice")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

