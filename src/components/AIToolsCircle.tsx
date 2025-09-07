import { Badge } from "@/components/ui/badge";

interface AITool {
  name: string;
  description: string;
  duration: string;
  color: string;
  icon: string;
}

const aiTools: AITool[] = [
  {
    name: "ChatGPT",
    description: "Prompt engineering mastery",
    duration: "17 min",
    color: "ai-green",
    icon: "🤖"
  },
  {
    name: "Perplexity",
    description: "Lightning-fast insights",
    duration: "12 min",
    color: "ai-blue",
    icon: "⚡"
  },
  {
    name: "Notion AI",
    description: "Habit tracker optimization",
    duration: "15 min",
    color: "ai-purple",
    icon: "📝"
  },
  {
    name: "Midjourney",
    description: "Master visual creation",
    duration: "17 min",
    color: "ai-teal",
    icon: "🎨"
  },
  {
    name: "DALL-E",
    description: "Creative image generation",
    duration: "18 min",
    color: "ai-orange",
    icon: "🎭"
  },
  {
    name: "Runway",
    description: "Video creation mastery",
    duration: "22 min",
    color: "ai-red",
    icon: "🎬"
  }
];

const AIToolsCircle = () => {
  return (
    <section className="py-20 px-4 bg-gradient-to-b from-background to-ai-purple/5">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Master 6 Essential AI Tools
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Each tool is carefully structured with daily lessons designed specifically for mature learners
          </p>
        </div>
        
        <div className="relative">
          {/* Central Challenge Logo */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-48 h-48 rounded-full bg-gradient-hero flex items-center justify-center shadow-glow">
              <div className="text-center text-white">
                <div className="text-2xl font-bold mb-2">28-DAY</div>
                <div className="text-lg">AI CHALLENGE</div>
              </div>
            </div>
          </div>
          
          {/* Tools arranged in a circle */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-24 pb-24">
            {aiTools.map((tool, index) => (
              <div 
                key={tool.name}
                className="bg-card border rounded-xl p-6 shadow-card hover:shadow-glow transition-smooth hover:scale-105"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-4xl">{tool.icon}</div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">{tool.name}</h3>
                    <Badge 
                      className={`bg-${tool.color} text-white border-0 text-xs`}
                    >
                      {tool.duration}
                    </Badge>
                  </div>
                </div>
                <p className="text-muted-foreground">{tool.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIToolsCircle;