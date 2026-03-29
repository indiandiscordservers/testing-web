import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export function AuthoritySection() {
  const { ref, isInView } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section
      ref={ref}
      className="py-24 md:py-32 bg-card/30"
      aria-labelledby="authority-heading"
    >
      <div className="container px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 id="authority-heading" className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-8">
            Why Indian Discord Servers Hit Different
          </h2>

          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Let's be real — joining an international server where nobody gets your
              references, nobody's online when you are, and nobody speaks your
              language? That gets old fast. Indian Discord servers exist because we
              needed spaces that actually match our vibe, our humor, and our IST schedules.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.35 }}
            >
              When the whole server gets your jokes, watches the same shows, and
              is up at 2 AM on a Tuesday — that's when Discord stops feeling like
              a platform and starts feeling like your friend group. That's the gap
              Indian servers fill. No global server can replicate that energy.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-foreground font-medium"
            >
              eCafe was built for exactly this — a chill, quality space where you
              can game, hang out, and actually make friends who stick around.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
