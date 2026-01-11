import { motion } from "framer-motion";
import { FileText, Brain, Film, Clapperboard } from "lucide-react";

const steps = [
  {
    icon: <FileText className="w-8 h-8" />,
    title: "Script Input",
    description: "Enter your script text describing dialogue, actions, or scene descriptions.",
  },
  {
    icon: <Brain className="w-8 h-8" />,
    title: "AI Analysis",
    description: "Our AI analyzes dialogue and actions to extract hidden emotions and intent.",
  },
  {
    icon: <Film className="w-8 h-8" />,
    title: "Cinema Rules",
    description: "Film grammar knowledge base maps emotions to visual techniques.",
  },
  {
    icon: <Clapperboard className="w-8 h-8" />,
    title: "Visual Plan",
    description: "Receive structured output with camera, lighting, pace, and mood.",
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-20 px-4">
      <div className="container max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl text-gradient-gold mb-4">
            HOW IT WORKS
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Four simple steps to transform your script into a visual masterplan
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 * index, duration: 0.5 }}
              className="relative group"
            >
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-[calc(50%+60px)] w-[calc(100%-60px)] h-px bg-gradient-to-r from-cinema-gold/50 to-cinema-gold/10" />
              )}
              
              <div className="bg-cinema-surface/50 backdrop-blur-sm rounded-2xl border border-border/50 
                            p-6 h-full hover:border-cinema-gold/30 transition-all duration-300
                            group-hover:glow-gold-soft">
                {/* Step number */}
                <div className="absolute -top-3 left-6 px-3 py-1 rounded-full bg-cinema-gold 
                              text-primary-foreground font-display text-sm">
                  0{index + 1}
                </div>
                
                {/* Icon */}
                <div className="w-16 h-16 rounded-xl bg-cinema-gold/10 border border-cinema-gold/20 
                              flex items-center justify-center text-cinema-gold mb-4 mt-2
                              group-hover:bg-cinema-gold/20 transition-colors duration-300">
                  {step.icon}
                </div>
                
                <h3 className="font-display text-xl text-foreground mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
