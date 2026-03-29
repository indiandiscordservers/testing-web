import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    question: "What even are Indian Discord servers?",
    answer: "They're basically online hangout spots made by Indians, for Indians. Same timezone, same humor, same references. Active during IST hours with stuff that actually matters to us — gaming, anime, voice chats, memes, late-night convos. Way better than joining some random international server where nobody gets you."
  },
  {
    question: "Is eCafe actually an Indian server?",
    answer: "100%. Built by Indians, run by Indians, vibes curated for Indians. We're not a copy-paste template server — we focus on quality hangouts, good gaming sessions, and real conversations. No spam, no clout farming."
  },
  {
    question: "Do I have to pay anything?",
    answer: "Nope. Completely free. No premium tiers, no paywalled channels, no \"boost to unlock\" nonsense. Everyone gets the same experience from day one. That's a promise."
  },
  {
    question: "What games do people play here?",
    answer: "Valorant, Minecraft, BGMI, Free Fire, Roblox, Among Us — and whatever's trending that week. We're not an esports org, we're just gamers who want to play together. If you wanna play something, just ask in chat. Someone's always down."
  },
  {
    question: "I'm not super active — is that okay?",
    answer: "That's literally who we built this for. No activity requirements, no XP grinding, no \"chat or get kicked\" rules. Show up when you feel like it, disappear for a week, come back whenever. Zero pressure."
  },
  {
    question: "Are voice channels actually active?",
    answer: "Yeah, that's kind of our thing. There's almost always someone in VC — gaming, ranting about their day, doing a music session, or just existing together in comfortable silence. It's giving cozy."
  },
  {
    question: "How active is this server really?",
    answer: "We're not gonna cap — we're active every single day. Especially evenings and late nights IST (you know, when India actually goes online). We're not the biggest server out there, but we might be the most consistently alive one."
  }
];

export function FAQSection() {
  const { ref, isInView } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section ref={ref} className="py-24 md:py-32" aria-labelledby="faq-heading">
      <div className="container px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 id="faq-heading" className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Got Questions? We Got Answers.
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Here's everything people usually ask before hitting that join button.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border border-border rounded-xl px-6 data-[state=open]:border-primary/30 transition-colors"
              >
                <AccordionTrigger className="text-left font-heading font-semibold text-base md:text-lg hover:no-underline hover:text-primary transition-colors py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>

      {/* JSON-LD structured data for FAQ rich snippets */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          }),
        }}
      />
    </section>
  );
}
