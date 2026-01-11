import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Film, Sparkles, Camera, Sun, Clock, Palette, Clapperboard, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface AnalysisResult {
  analysis: {
    primary_emotion: string;
    secondary_emotion: string;
    mood: string;
    camera_shot: string;
    lighting_style: string;
    scene_pace: string;
    color_tone: string;
  };
  explanation: string;
  director_notes: string;
}

const exampleScripts = [
  {
    label: "Tension",
    text: "He hesitates before answering. His voice trembles as he avoids her gaze.",
  },
  {
    label: "Hidden Pain",
    text: "She smiles, but her eyes reveal pain. A tear escapes before she quickly wipes it away.",
  },
  {
    label: "Confrontation",
    text: "He clenches his fists as he listens, trying to stay calm. The silence between them grows heavy.",
  },
];

export function SceneAnalyzer() {
  const [script, setScript] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const analyzeScene = async () => {
    if (!script.trim()) {
      toast.error("Please enter a script to analyze");
      return;
    }

    setIsAnalyzing(true);
    setResult(null);

    try {
      const { data, error } = await supabase.functions.invoke("analyze-scene", {
        body: { script },
      });

      if (error) {
        throw new Error(error.message);
      }

      if (data.error) {
        throw new Error(data.error);
      }

      setResult(data);
      toast.success("Scene analyzed successfully!");
    } catch (error) {
      console.error("Analysis error:", error);
      toast.error(error instanceof Error ? error.message : "Failed to analyze scene");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <section className="py-20 px-4">
      <div className="container max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-4xl md:text-5xl text-gradient-gold mb-4">
            ANALYZE YOUR SCENE
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Enter your script text below and let our AI extract the cinematic intent
          </p>
        </motion.div>

        {/* Example Scripts */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-8"
        >
          {exampleScripts.map((example, index) => (
            <button
              key={index}
              onClick={() => setScript(example.text)}
              className="px-4 py-2 rounded-full border border-cinema-gold/30 bg-cinema-surface/50 
                         text-sm text-foreground/80 hover:bg-cinema-gold/10 hover:border-cinema-gold/50
                         transition-all duration-300"
            >
              Try: {example.label}
            </button>
          ))}
        </motion.div>

        {/* Input Area */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="bg-cinema-surface/50 backdrop-blur-sm rounded-2xl border border-cinema-gold/20 p-6 md:p-8 mb-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <Film className="w-5 h-5 text-cinema-gold" />
            <span className="font-medium text-foreground/90">Script Input</span>
          </div>
          
          <Textarea
            value={script}
            onChange={(e) => setScript(e.target.value)}
            placeholder="Enter your script text here... e.g., 'He pauses before answering. His voice trembles.'"
            className="min-h-[150px] bg-background/50 border-border/50 focus:border-cinema-gold/50 
                       resize-none text-foreground placeholder:text-muted-foreground/50"
          />
          
          <div className="flex justify-end mt-4">
            <Button
              onClick={analyzeScene}
              disabled={isAnalyzing || !script.trim()}
              className="bg-gradient-to-r from-cinema-gold to-cinema-amber text-primary-foreground 
                         hover:opacity-90 font-medium px-8 py-6 text-lg glow-gold-soft"
            >
              {isAnalyzing ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  >
                    <Sparkles className="w-5 h-5 mr-2" />
                  </motion.div>
                  Analyzing...
                </>
              ) : (
                <>
                  <Clapperboard className="w-5 h-5 mr-2" />
                  Generate Visual Plan
                </>
              )}
            </Button>
          </div>
        </motion.div>

        {/* Results */}
        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-6"
            >
              {/* Visual Plan Grid */}
              <div className="bg-cinema-surface/50 backdrop-blur-sm rounded-2xl border border-cinema-gold/20 p-6 md:p-8">
                <h3 className="font-display text-2xl text-cinema-gold mb-6 flex items-center gap-3">
                  <Sparkles className="w-6 h-6" />
                  VISUAL PLAN OUTPUT
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <ResultCard
                    icon={<AlertCircle className="w-5 h-5" />}
                    label="Primary Emotion"
                    value={result.analysis.primary_emotion}
                    accent
                  />
                  <ResultCard
                    icon={<AlertCircle className="w-5 h-5" />}
                    label="Secondary Emotion"
                    value={result.analysis.secondary_emotion}
                  />
                  <ResultCard
                    icon={<Palette className="w-5 h-5" />}
                    label="Mood"
                    value={result.analysis.mood}
                  />
                  <ResultCard
                    icon={<Palette className="w-5 h-5" />}
                    label="Color Tone"
                    value={result.analysis.color_tone}
                  />
                  <ResultCard
                    icon={<Camera className="w-5 h-5" />}
                    label="Camera Shot"
                    value={result.analysis.camera_shot}
                    accent
                  />
                  <ResultCard
                    icon={<Sun className="w-5 h-5" />}
                    label="Lighting Style"
                    value={result.analysis.lighting_style}
                  />
                  <ResultCard
                    icon={<Clock className="w-5 h-5" />}
                    label="Scene Pace"
                    value={result.analysis.scene_pace}
                  />
                </div>
              </div>

              {/* Explanation & Notes */}
              <div className="grid md:grid-cols-2 gap-6">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="bg-cinema-surface/50 backdrop-blur-sm rounded-xl border border-cinema-gold/20 p-6"
                >
                  <h4 className="font-display text-lg text-cinema-gold mb-3">ANALYSIS</h4>
                  <p className="text-foreground/80 leading-relaxed">{result.explanation}</p>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="bg-cinema-surface/50 backdrop-blur-sm rounded-xl border border-cinema-gold/20 p-6"
                >
                  <h4 className="font-display text-lg text-cinema-gold mb-3">DIRECTOR'S NOTES</h4>
                  <p className="text-foreground/80 leading-relaxed">{result.director_notes}</p>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function ResultCard({
  icon,
  label,
  value,
  accent = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`rounded-xl p-4 border ${
        accent
          ? "bg-cinema-gold/10 border-cinema-gold/30"
          : "bg-background/30 border-border/50"
      }`}
    >
      <div className={`flex items-center gap-2 mb-2 ${accent ? "text-cinema-gold" : "text-muted-foreground"}`}>
        {icon}
        <span className="text-xs uppercase tracking-wider">{label}</span>
      </div>
      <p className="font-medium text-foreground">{value}</p>
    </motion.div>
  );
}
