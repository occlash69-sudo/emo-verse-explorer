import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Brain, Sparkles, Upload, Zap } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

interface EmotionResult {
  emotion: string;
  confidence: number;
  color: string;
  emoji: string;
}

const Analyzer = () => {
  const [text, setText] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<EmotionResult[]>([]);
  const [dominantEmotion, setDominantEmotion] = useState<EmotionResult | null>(null);
  const { toast } = useToast();

  const emotionData = {
    happy: { color: "emotion-happy", emoji: "😊" },
    sad: { color: "emotion-sad", emoji: "😢" },
    angry: { color: "emotion-angry", emoji: "😠" },
    fear: { color: "emotion-fear", emoji: "😱" },
    surprise: { color: "emotion-surprise", emoji: "😮" },
    love: { color: "emotion-love", emoji: "❤️" },
    neutral: { color: "emotion-neutral", emoji: "😐" },
  };

  const analyzeEmotion = async () => {
    if (!text.trim()) return;

    setIsAnalyzing(true);

    try {
      const { data, error } = await supabase.functions.invoke("analyze-emotion", {
        body: { text },
      });

      if (error) throw error;

      if (data?.error) {
        toast({
          title: "Error",
          description: data.error,
          variant: "destructive",
        });
        setIsAnalyzing(false);
        return;
      }

      const emotionsWithMetadata: EmotionResult[] = data.emotions.map((e: any) => ({
        ...e,
        color: emotionData[e.emotion as keyof typeof emotionData]?.color || "emotion-neutral",
        emoji: emotionData[e.emotion as keyof typeof emotionData]?.emoji || "😐",
      }));

      setResults(emotionsWithMetadata);
      setDominantEmotion(emotionsWithMetadata[0]);
      
      toast({
        title: "Analysis Complete",
        description: `Detected ${emotionsWithMetadata[0].emotion} emotion with ${emotionsWithMetadata[0].confidence}% confidence`,
      });
    } catch (error) {
      console.error("Error analyzing emotion:", error);
      toast({
        title: "Error",
        description: "Failed to analyze emotion. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getEmotionGradient = (emotion: string) => {
    const colors: Record<string, string> = {
      happy: "from-emotion-happy/20 to-emotion-happy/5",
      sad: "from-emotion-sad/20 to-emotion-sad/5",
      angry: "from-emotion-angry/20 to-emotion-angry/5",
      fear: "from-emotion-fear/20 to-emotion-fear/5",
      surprise: "from-emotion-surprise/20 to-emotion-surprise/5",
      love: "from-emotion-love/20 to-emotion-love/5",
      neutral: "from-emotion-neutral/20 to-emotion-neutral/5",
    };
    return colors[emotion] || colors.neutral;
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 mb-6">
            <Brain className="h-4 w-4 text-primary" />
            <span className="text-sm text-muted-foreground">Emotion Analyzer</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Detect Emotions in <span className="gradient-text">Text</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Enter your text below and let our AI analyze the emotional content
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <Card className="p-6 glass border-border/50 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Input Text</h2>
              <Badge variant="outline" className="gap-1">
                <Zap className="h-3 w-3" />
                Live Analysis
              </Badge>
            </div>

            <Textarea
              placeholder="Type or paste your text here to analyze emotions..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="min-h-[300px] resize-none bg-background/50"
            />

            <div className="flex gap-3">
              <Button
                onClick={analyzeEmotion}
                disabled={!text.trim() || isAnalyzing}
                className="flex-1 glow"
              >
                {isAnalyzing ? (
                  <>
                    <Sparkles className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Brain className="mr-2 h-4 w-4" />
                    Detect Emotion
                  </>
                )}
              </Button>
              <Button variant="outline" className="glass">
                <Upload className="h-4 w-4" />
              </Button>
            </div>

            <p className="text-sm text-muted-foreground">
              {text.length} characters • {text.split(/\s+/).filter(Boolean).length} words
            </p>
          </Card>

          {/* Results Section */}
          <Card className="p-6 glass border-border/50 space-y-6">
            <h2 className="text-xl font-semibold">Analysis Results</h2>

            {results.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-[400px] text-center">
                <div className="p-4 rounded-full bg-primary/10 mb-4">
                  <Brain className="h-12 w-12 text-primary opacity-50" />
                </div>
                <p className="text-muted-foreground">
                  Enter text and click "Detect Emotion" to see results
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Dominant Emotion */}
                {dominantEmotion && (
                  <Card
                    className={`p-6 bg-gradient-to-br ${getEmotionGradient(
                      dominantEmotion.emotion
                    )} border-${dominantEmotion.color}/50 animate-fade-in`}
                  >
                    <div className="text-center space-y-2">
                      <div className="text-5xl mb-2">{dominantEmotion.emoji}</div>
                      <h3 className="text-2xl font-bold capitalize">
                        {dominantEmotion.emotion}
                      </h3>
                      <p className="text-sm text-muted-foreground">Dominant Emotion</p>
                      <div className="text-3xl font-bold text-primary">
                        {dominantEmotion.confidence}%
                      </div>
                    </div>
                  </Card>
                )}

                {/* All Emotions */}
                <div className="space-y-3">
                  <h3 className="text-sm font-medium text-muted-foreground">
                    Confidence Scores
                  </h3>
                  {results.map((result, index) => (
                    <div
                      key={result.emotion}
                      className="space-y-2 animate-fade-in"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <span>{result.emoji}</span>
                          <span className="font-medium capitalize">{result.emotion}</span>
                        </div>
                        <span className="text-muted-foreground">{result.confidence}%</span>
                      </div>
                      <Progress value={result.confidence} className="h-2" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Analyzer;
