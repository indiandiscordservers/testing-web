import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Shield, Clock, Heart, Zap, Globe, Lock } from 'lucide-react';

const reasons = [
  { icon: Shield, text: "Mods that are actually chill" },
  { icon: Clock, text: "Peak hours = IST hours" },
  { icon: Heart, text: "Real friendships, not just @mentions" },
  { icon: Zap, text: "Active but never overwhelming" },
  { icon: Globe, text: "People from all over India" },
  { icon: Lock, text: "Safe space, zero tolerance for BS" },
];

export function WhyChooseSection() {
  const { ref, isInView } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section ref={ref} className="py-24 md:py-32 bg-card/30" aria-labelledby="why-choose-heading">
      <div className="container px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-16">
            <h2 id="why-choose-heading" className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              Why People Pick eCafe Over Everything Else
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're not chasing "biggest server" clout. We'd rather be the one server
              you actually keep unmuted.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {reasons.map((reason, index) => (
              <motion.div
                key={reason.text}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.1 * index }}
                className="flex items-center gap-3 p-4 rounded-lg bg-card border border-border transition-all hover:border-primary/30"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                  <reason.icon className="w-5 h-5" />
                </div>
                <span className="font-medium text-sm md:text-base">{reason.text}</span>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="mt-12 p-8 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/10 text-center"
          >
            <p className="text-lg text-foreground">
              We get Indian humor, Indian timing, and what makes a server feel like home.
              <span className="text-primary font-medium"> That's why people stay.</span>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
