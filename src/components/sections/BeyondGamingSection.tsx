import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Mic, MessageCircle, Tv, Music } from 'lucide-react';
import { InteractiveProductCard } from '@/components/ui/card-7';

const features = [
  {
    icon: Mic,
    title: "Late Night VC Sessions",
    description: "2 AM existential crisis talks? Weekend movie watch parties? Random karaoke at midnight? Yeah, there's always someone in VC. Just hop in."
  },
  {
    icon: MessageCircle,
    title: "Convos That Actually Flow",
    description: "Memes, hot takes, random rants, deep life discussions — the text channels stay active without feeling like a chore."
  },
  {
    icon: Tv,
    title: "Anime Corner",
    description: "Weebs, assemble. Debate your top 5, get new recommendations, and argue about who's the best character. It gets heated and we love it."
  },
  {
    icon: Music,
    title: "Music & Chill",
    description: "Drop your playlists, discover hidden gems, and just vibe together. AP Dhillon to Radiohead — no genre gatekeeping here."
  }
];

const communityVibes = [
  {
    title: "Voice Chats",
    description: "Always someone in VC",
    price: "24/7 Active",
    imageUrl: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Anime Nights",
    description: "Watch parties & debates",
    price: "Weekly Events",
    imageUrl: "https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=800&auto=format&fit=crop",
  },
  {
    title: "Music Sessions",
    description: "Share, discover, vibe",
    price: "No Gatekeeping",
    imageUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=800&auto=format&fit=crop",
  },
];

export function BeyondGamingSection() {
  const { ref, isInView } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section ref={ref} className="py-24 md:py-32" aria-labelledby="community-heading">
      <div className="container px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 id="community-heading" className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            It's Not Just About Gaming
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            eCafe is a whole hangout spot. Think of it as your digital adda — the place you
            come to when you're bored, need to vent, or just want to exist around cool people.
          </p>
        </motion.div>

        {/* 3D Tilt Cards — community vibe showcase */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex flex-wrap items-center justify-center gap-6 md:gap-8 mb-16"
        >
          {communityVibes.map((vibe, index) => (
            <motion.div
              key={vibe.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.12 }}
            >
              <InteractiveProductCard
                title={vibe.title}
                description={vibe.description}
                price={vibe.price}
                imageUrl={vibe.imageUrl}
                className="w-[260px] md:w-[280px] aspect-[9/12]"
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Feature detail cards */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 + 0.1 * index }}
              className="group flex gap-5 p-6 rounded-xl bg-card border border-border hover-lift"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center transition-all group-hover:bg-primary/20">
                <feature.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
