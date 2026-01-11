import { motion } from "framer-motion";
import { Camera, Sun, Clock } from "lucide-react";

const filmGrammar = [
  { emotion: "Fear", camera: "Close-up", lighting: "Low-key", pace: "Slow" },
  { emotion: "Anger", camera: "Low angle", lighting: "Harsh", pace: "Fast" },
  { emotion: "Love", camera: "Medium shot", lighting: "Soft", pace: "Slow" },
  { emotion: "Joy", camera: "Wide shot", lighting: "Bright", pace: "Medium" },
  { emotion: "Sadness", camera: "Extreme close-up", lighting: "Cool", pace: "Slow" },
  { emotion: "Tension", camera: "Over-the-shoulder", lighting: "Chiaroscuro", pace: "Deliberate" },
];

export function FilmGrammarSection() {
  return (
    <section className="py-20 px-4 bg-cinema-dark/50">
      <div className="container max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-4xl md:text-5xl text-gradient-gold mb-4">
            FILM GRAMMAR KNOWLEDGE BASE
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our AI understands the visual language of cinema, mapping emotions to proven 
            cinematic techniques used by professional directors.
          </p>
        </motion.div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="bg-cinema-surface/50 backdrop-blur-sm rounded-2xl border border-cinema-gold/20 overflow-hidden"
        >
          {/* Header */}
          <div className="grid grid-cols-4 gap-4 p-4 md:p-6 border-b border-border/50 bg-cinema-gold/5">
            <div className="font-display text-sm md:text-base text-cinema-gold tracking-wider">
              EMOTION
            </div>
            <div className="font-display text-sm md:text-base text-cinema-gold tracking-wider flex items-center gap-2">
              <Camera className="w-4 h-4 hidden sm:block" />
              CAMERA
            </div>
            <div className="font-display text-sm md:text-base text-cinema-gold tracking-wider flex items-center gap-2">
              <Sun className="w-4 h-4 hidden sm:block" />
              LIGHTING
            </div>
            <div className="font-display text-sm md:text-base text-cinema-gold tracking-wider flex items-center gap-2">
              <Clock className="w-4 h-4 hidden sm:block" />
              PACE
            </div>
          </div>

          {/* Rows */}
          {filmGrammar.map((row, index) => (
            <motion.div
              key={row.emotion}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * index }}
              className={`grid grid-cols-4 gap-4 p-4 md:p-6 ${
                index !== filmGrammar.length - 1 ? "border-b border-border/30" : ""
              } hover:bg-cinema-gold/5 transition-colors duration-300`}
            >
              <div className="font-medium text-foreground">{row.emotion}</div>
              <div className="text-foreground/70 text-sm md:text-base">{row.camera}</div>
              <div className="text-foreground/70 text-sm md:text-base">{row.lighting}</div>
              <div className="text-foreground/70 text-sm md:text-base">{row.pace}</div>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center text-muted-foreground mt-6 text-sm"
        >
          This enables AI to apply cinematic language automatically 🎥
        </motion.p>
      </div>
    </section>
  );
}
