import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import ModernRetroButton from '@/components/ui/modern-retro-button';

export function FinalCTASection() {
  const { ref, isInView } = useScrollAnimation({ threshold: 0.3 });

  const handleJoin = () => {
    window.open('https://discord.com/invite/ecafe', '_blank', 'noopener,noreferrer');
  };

  return (
    <section ref={ref} className="py-24 md:py-32 bg-card/30" aria-labelledby="cta-heading">
      <div className="container px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6"
            id="cta-heading"
          >
            Your People Are Already Here
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto"
          >
            130K+ Indians already found their corner of the internet here.
            No pressure, no chaos — just good vibes and people who actually get you.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex justify-center"
          >
            <ModernRetroButton
              label="Join the Community →"
              onClick={handleJoin}
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-6 text-sm text-muted-foreground"
          >
            Free forever. Zero spam. Just your people.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
