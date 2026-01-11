import { motion } from "framer-motion";
import { Film, Sparkles, Camera, Sun, Gauge } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden film-grain">
      {/* Animated background elements */}
      <div className="absolute inset-0 bg-cinema-dark">
        <div className="absolute inset-0 bg-gradient-to-b from-cinema-gold/5 via-transparent to-transparent" />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-cinema-gold/10 blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-cinema-amber/10 blur-[100px]"
        />
      </div>

      {/* Film strip decoration */}
      <div className="absolute top-0 left-0 right-0 h-2 film-strip-border opacity-50" />
      <div className="absolute bottom-0 left-0 right-0 h-2 film-strip-border opacity-50" />

      <div className="container relative z-10 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cinema-gold/30 
                       bg-cinema-surface/50 backdrop-blur-sm mb-8"
          >
            <Sparkles className="w-4 h-4 text-cinema-gold animate-glow-pulse" />
            <span className="text-sm text-foreground/80">AI-Powered Cinematic Intelligence</span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-wide mb-6"
          >
            <span className="text-gradient-gold">SCENE INTENT</span>
            <br />
            <span className="text-foreground">&</span>{" "}
            <span className="text-gradient-gold">VISUAL PLANNING</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12"
          >
            Transform your scripts into structured visual plans. Extract emotions, 
            camera angles, lighting, and pacing with AI that thinks like a director.
          </motion.p>

          {/* Feature Pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <FeaturePill icon={<Film className="w-4 h-4" />} label="Emotion Detection" />
            <FeaturePill icon={<Camera className="w-4 h-4" />} label="Camera Planning" />
            <FeaturePill icon={<Sun className="w-4 h-4" />} label="Lighting Suggestions" />
            <FeaturePill icon={<Gauge className="w-4 h-4" />} label="Pacing Analysis" />
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-sm text-muted-foreground">Scroll to analyze</span>
            <div className="w-6 h-10 rounded-full border-2 border-cinema-gold/30 flex justify-center pt-2">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="w-1.5 h-1.5 rounded-full bg-cinema-gold"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function FeaturePill({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-cinema-surface/80 
                    border border-border/50 text-sm text-foreground/80">
      <span className="text-cinema-gold">{icon}</span>
      {label}
    </div>
  );
}
