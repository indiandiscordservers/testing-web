import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Coffee, Volume2, Users } from 'lucide-react';

const features = [
{
  icon: Coffee,
  title: "No Pressure, Ever",
  description: "We built eCafe like your favorite late-night cafe — you show up when you want, leave when you want. No \"be active or get kicked\" energy. Just chill."
},
{
  icon: Volume2,
  title: "Zero Spam, Zero Chaos",
  description: "Most Indian servers are a mess — 50 pings, random spam, mods on a power trip. eCafe is the opposite. Clean channels, chill moderation, and your notifications stay peaceful."
},
{
  icon: Users,
  title: "People Actually Stay",
  description: "We don't flex member count. We flex retention. People join eCafe and stick around for months because it feels like a group chat with your best friends, not some random server."
}];


export function WhyeCafeSection() {
  const { ref, isInView } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section ref={ref} className="py-24 md:py-32" aria-labelledby="why-ecafe-heading">
      <div className="container px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16">

          <h2 id="why-ecafe-heading" className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Why We Built This
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Because every other server cares about clout, not the people in it. We said "nah" and built something where the experience actually matters.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {features.map((feature, index) =>
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.15 * index }}
            className="group relative p-8 rounded-2xl bg-card border border-border hover-lift">

              <div className="mb-6 inline-flex items-center justify-center w-14 h-14 rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="font-heading text-xl font-semibold mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}