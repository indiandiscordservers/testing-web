import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Gamepad2, Sword, Pickaxe, Target, Flame, Users2 } from 'lucide-react';
import { MediaButton } from '@/components/ui/media-button';

const games = [
  { icon: Gamepad2, name: "Roblox", description: "Build, explore, troll your friends — the usual" },
  { icon: Sword, name: "Valorant", description: "Find a squad that actually comms and doesn't rage quit" },
  { icon: Pickaxe, name: "Minecraft", description: "Survival, creative, or just mining and vibing at 3 AM" },
  { icon: Target, name: "BGMI", description: "Squad up for classic or payload — mobile gamers, this is your spot" },
  { icon: Flame, name: "Free Fire", description: "Quick matches with people who actually use their mic" },
  { icon: Users2, name: "Among Us", description: "Trust issues, sus accusations, and unhinged laughter. Every. Single. Time." },
];

const gamePreviews = [
  {
    label: "Valorant Nights",
    mediaUrl: "https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExaHJ5ZDhvM3Uxb3FrMXRzNGlhZTlhbGI0dWJ4dHdncXJ1ZjE2eiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3ohzdYJK1wAdPWVk88/giphy.gif",
  },
  {
    label: "Minecraft Vibes",
    mediaUrl: "https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExNnVqMGx4OHp0cGZldGxjcjlheGF0NHpqcnYzd2hsZ2RyaW5qeTR5aSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/xUPGcLy2gaR52FgGre/giphy.gif",
  },
  {
    label: "Late Night Gaming",
    mediaUrl: "https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExZ2Q5Nmd0NjM3cWV0M3hueDdlOTN1NTQ3Z2t0bXcxeXN0cHpnZSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/l0HlBO7eyXzSZkJri/giphy.gif",
  },
];

export function GamingSection() {
  const { ref, isInView } = useScrollAnimation({ threshold: 0.1 });

  const handleJoinGaming = () => {
    window.open('https://discord.com/invite/ecafe', '_blank', 'noopener,noreferrer');
  };

  return (
    <section ref={ref} className="py-24 md:py-32 bg-card/30" aria-labelledby="gaming-heading">
      <div className="container px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 id="gaming-heading" className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Games We're Currently Obsessed With
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We play for fun, not for rank. Whether it's chaotic Among Us nights or
            sweaty BGMI squads at midnight — there's always someone down to play.
            No tryhard energy. Just hop in and game.
          </p>
        </motion.div>

        {/* Game cards grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto">
          {games.map((game, index) => (
            <motion.div
              key={game.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.1 * index }}
              className="group relative p-6 rounded-xl bg-card border border-border hover-lift text-center"
            >
              <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary transition-all group-hover:bg-primary/20 group-hover:scale-110">
                <game.icon className="w-6 h-6" />
              </div>
              <h3 className="font-heading text-lg font-semibold mb-1">
                {game.name}
              </h3>
              <p className="text-sm text-muted-foreground">
                {game.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Media preview buttons — hover to see gameplay vibes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4 mt-12"
        >
          {gamePreviews.map((preview) => (
            <MediaButton
              key={preview.label}
              label={preview.label}
              mediaUrl={preview.mediaUrl}
              onClick={handleJoinGaming}
            />
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="text-center mt-8 text-muted-foreground"
        >
          Plus a bunch more. We're not an esports org — we're just people who like playing games together.
          <span className="text-foreground font-medium"> Fun &gt; rank. Always.</span>
        </motion.p>
      </div>
    </section>
  );
}
