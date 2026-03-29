import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import ecafeLogo from '@/assets/ECAFE_NEW_CAT_LOGO.gif';

export function FooterSection() {
  const { ref, isInView } = useScrollAnimation({ threshold: 0.3 });
  const currentYear = new Date().getFullYear();

  return (
    <footer ref={ref} className="py-16 border-t border-border">
      <div className="container px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          {/* Footer logo */}
          <div className="flex justify-center mb-10">
            <div className="w-32 h-32 rounded-2xl bg-card border border-border flex items-center justify-center">
              <img
                src={ecafeLogo}
                alt="eCafe logo"
                className="w-full h-full object-contain"
                width={128}
                height={128}
              />
            </div>
          </div>

          {/* Navigation links */}
          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-4 mb-10" aria-label="Footer navigation">
            <a
              href="#gaming"
              className="text-muted-foreground hover:text-primary link-underline transition-colors"
            >
              Gaming
            </a>
            <a
              href="#community"
              className="text-muted-foreground hover:text-primary link-underline transition-colors"
            >
              Community
            </a>
            <a
              href="#faq"
              className="text-muted-foreground hover:text-primary link-underline transition-colors"
            >
              FAQ
            </a>
            <a
              href="https://discord.com/invite/ecafe"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary link-underline transition-colors"
            >
              Join Discord
            </a>
          </nav>

          {/* Copyright */}
          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              &copy; {currentYear} eCafe. India's chill corner of the internet.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
