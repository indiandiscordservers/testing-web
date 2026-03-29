import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Users, MessageSquare, MessagesSquare, Mic, Zap } from 'lucide-react';
import { useEffect, useRef } from 'react';

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  isInView: boolean;
  delay?: number;
}

function AnimatedCounter({ target, suffix = '', isInView, delay = 0 }: AnimatedCounterProps) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => {
    if (v >= 1000) {
      return `${(v / 1000).toFixed(v >= 10000 ? 0 : 1)}K`;
    }
    return Math.round(v).toString();
  });
  const displayRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!isInView) return;
    const timeout = setTimeout(() => {
      const controls = animate(count, target, {
        duration: 2.5,
        ease: [0.16, 1, 0.3, 1],
      });
      return () => controls.stop();
    }, delay);
    return () => clearTimeout(timeout);
  }, [isInView, target, count, delay]);

  useEffect(() => {
    const unsubscribe = rounded.on('change', (v) => {
      if (displayRef.current) {
        displayRef.current.textContent = v + suffix;
      }
    });
    return unsubscribe;
  }, [rounded, suffix]);

  return (
    <span ref={displayRef} className="tabular-nums" aria-live="polite">
      0{suffix}
    </span>
  );
}

function LiveDot() {
  return (
    <span className="relative flex items-center gap-1.5">
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
      </span>
      <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400">Live</span>
    </span>
  );
}

const sideStats = [
  {
    icon: MessageSquare,
    value: 50000,
    suffix: '+',
    label: 'Daily Messages',
    description: 'Yeah, we actually talk here',
  },
  {
    icon: MessagesSquare,
    value: 24,
    suffix: '/7',
    label: 'Active Chats',
    description: 'Someone\'s always typing',
  },
  {
    icon: Mic,
    value: 24,
    suffix: '/7',
    label: 'Voice Channels',
    description: 'Hop in, someone\'s always on',
  },
];

export function StatsSection() {
  const { ref, isInView } = useScrollAnimation({ threshold: 0.15 });

  return (
    <section ref={ref} className="py-20 md:py-32 relative overflow-hidden" aria-labelledby="stats-heading">
      {/* Animated background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
          style={{
            background: 'radial-gradient(circle, hsl(var(--gold) / 0.08) 0%, transparent 70%)',
          }}
          animate={isInView ? { scale: [0.8, 1.1, 1], opacity: [0, 1, 0.8] } : {}}
          transition={{ duration: 2, ease: 'easeOut' }}
        />
        <motion.div
          className="absolute top-1/4 right-1/4 w-[300px] h-[300px] rounded-full"
          style={{
            background: 'radial-gradient(circle, hsl(var(--primary) / 0.06) 0%, transparent 70%)',
          }}
          animate={isInView ? { scale: [0.5, 1], opacity: [0, 0.6] } : {}}
          transition={{ duration: 2.5, delay: 0.3 }}
        />
      </div>

      <div className="container px-4 md:px-6 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
          animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 mb-6">
            <Zap className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">Community Stats</span>
          </div>
          <h2 id="stats-heading" className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-3 leading-tight">
            Don't Just Take Our Word For It
          </h2>
          <p className="text-muted-foreground text-lg max-w-md mx-auto">
            The numbers are doing the talking. We're just here vibing.
          </p>
        </motion.div>

        {/* Hero member count — the centerpiece */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, filter: 'blur(8px)' }}
          animate={isInView ? { opacity: 1, scale: 1, filter: 'blur(0px)' } : {}}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-2xl mx-auto mb-12"
        >
          {/* Outer glow ring */}
          <motion.div
            className="absolute -inset-[1px] rounded-3xl opacity-60"
            style={{
              background: 'linear-gradient(135deg, hsl(var(--gold) / 0.5), hsl(var(--primary) / 0.2), hsl(var(--gold) / 0.5))',
            }}
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
          />
          
          <div className="relative rounded-3xl bg-card border border-border p-8 md:p-12 text-center overflow-hidden">
            {/* Inner shimmer */}
            <motion.div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                background: 'linear-gradient(105deg, transparent 40%, hsl(var(--gold)) 50%, transparent 60%)',
                backgroundSize: '200% 100%',
              }}
              animate={{ backgroundPosition: ['-100% 0', '200% 0'] }}
              transition={{ duration: 3, repeat: Infinity, repeatDelay: 2, ease: 'easeInOut' }}
            />

            <div className="relative z-10">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <Users className="w-7 h-7 text-primary" />
                </div>
                <LiveDot />
              </div>

              <div className="font-heading text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold leading-none mb-3">
                <span className="text-gradient">
                  <AnimatedCounter
                    target={130000}
                    suffix="+"
                    isInView={isInView}
                    delay={300}
                  />
                </span>
              </div>

              <p className="text-lg md:text-xl text-muted-foreground font-medium">
                People Who Actually Stuck Around
              </p>

              {/* Mini progress bar */}
              <div className="mt-6 max-w-xs mx-auto">
                <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
                  <span>Community Goal</span>
                  <span className="text-primary font-semibold">130K / 150K</span>
                </div>
                <div className="h-2 rounded-full bg-muted overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                    initial={{ width: '0%' }}
                    animate={isInView ? { width: '87%' } : {}}
                    transition={{ duration: 2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Secondary stats row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 max-w-3xl mx-auto">
          {sideStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24, filter: 'blur(4px)' }}
              animate={isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}}
              transition={{
                duration: 0.6,
                delay: 0.4 + index * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group"
            >
              <div className="relative p-6 rounded-2xl bg-card border border-border text-center overflow-hidden hover-lift">
                {/* Hover glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-3">
                    <stat.icon className="w-5 h-5 text-primary" />
                  </div>
                  
                  <div className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-1 leading-none">
                    <AnimatedCounter
                      target={stat.value}
                      suffix={stat.suffix}
                      isInView={isInView}
                      delay={600 + index * 150}
                    />
                  </div>
                  
                  <p className="text-sm font-semibold text-foreground/80 mb-0.5">{stat.label}</p>
                  <p className="text-xs text-muted-foreground">{stat.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
