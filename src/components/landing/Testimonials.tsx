import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Quote, Star } from 'lucide-react';

interface TestimonialData {
  name: string;
  role: string;
  content: string;
  result: string;
}

const testimonials: TestimonialData[] = [
  {
    name: 'Sarah Chen',
    role: 'Marketing Professional',
    content:
      "SmartGain's adaptive algorithm changed everything. In just 3 months, I lost 12 lbs while actually enjoying my workouts. The AI-powered nutrition plan felt personalized, not generic.",
    result: 'Lost 12 lbs | 22% body fat reduction',
  },
  {
    name: 'Marcus Thompson',
    role: 'Software Engineer',
    content:
      "As someone with an unpredictable schedule, the dynamic meal recommendations and workout adjustments saved me. I've never felt more in control of my fitness journey.",
    result: 'Gained 15 lbs muscle | +45% strength',
  },
  {
    name: 'Emily Rodriguez',
    role: 'College Student',
    content:
      "Finally, a fitness app that doesn't judge my busy lifestyle. SmartGain adapted to my exam schedule and still helped me build sustainable habits. Life-changing!",
    result: '6-week transformation | 5x more consistent',
  },
  {
    name: 'David Patel',
    role: 'Fitness Coach',
    content:
      'I recommend SmartGain to all my clients now. The data-driven insights and metabolic profiling are incredible. It\'s like having a sports scientist in your pocket.',
    result: 'Clients see 3x faster results',
  },
  {
    name: 'Jessica Williams',
    role: 'Working Mom',
    content:
      "Balancing two kids and a career is tough, but SmartGain made fitness fit into my life. The meal prep suggestions are actually realistic. I've never felt healthier!",
    result: 'Lost 18 lbs | +2 years of wellness',
  },
  {
    name: 'Alex Kumar',
    role: 'Personal Trainer',
    content:
      'The advanced metrics and macro tracking integration is unmatched. My clients are getting results faster than ever before. This is the future of fitness.',
    result: 'Client satisfaction +89%',
  },
];

export function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="relative py-24 md:py-32 bg-background overflow-hidden" ref={ref}>
      <div className="absolute inset-0 landing-mesh opacity-40 pointer-events-none" />

      <div className="container relative px-4 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.3 }}
          className="text-center mb-14 md:mb-16 max-w-2xl mx-auto"
        >
          <p className="section-label mx-auto w-fit">Community</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display tracking-tight mb-5 leading-tight">
            Success <span className="gradient-text">Stories</span>
          </h2>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
            Real transformations from our growing community using cutting-edge methods.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.25, delay: index * 0.08 }}
              className="feature-card flex flex-col p-6 md:p-7 h-full"
            >
              <div className="flex items-center justify-between mb-4">
                <Quote className="w-8 h-8 text-primary/30" />
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-warning text-warning" />
                  ))}
                </div>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-6">
                &ldquo;{testimonial.content}&rdquo;
              </p>

              <div className="pt-5 border-t border-border/50">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/25 to-accent/20 flex items-center justify-center shrink-0">
                    <span className="text-sm font-bold text-primary">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-sm truncate">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-xs font-semibold text-accent">{testimonial.result}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
