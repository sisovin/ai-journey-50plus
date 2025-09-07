import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-ai-purple/5 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <Badge className="mb-6 text-sm px-4 py-2 bg-gradient-primary text-white border-0">
          Perfect for beginners over 40
        </Badge>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-hero bg-clip-text text-transparent">
          28-Day AI Challenge
        </h1>
        
        <p className="text-xl md:text-2xl mb-4 text-foreground/80 max-w-2xl mx-auto">
          <span className="font-semibold text-ai-purple">Just 15 minutes a day</span> to level up your AI knowledge
        </p>
        
        <p className="text-lg mb-8 text-muted-foreground max-w-xl mx-auto">
          Master essential AI tools including ChatGPT, Perplexity, Notion AI, Midjourney, DALL-E, and Runway
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button variant="hero" size="lg" className="text-lg px-8 py-4 h-auto">
            Start Challenge Now
          </Button>
          <Button variant="outline" size="lg" className="text-lg px-8 py-4 h-auto">
            Learn More
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="p-6 rounded-lg bg-card border shadow-card">
            <div className="text-3xl font-bold text-ai-blue mb-2">28</div>
            <div className="text-muted-foreground">Days of Learning</div>
          </div>
          <div className="p-6 rounded-lg bg-card border shadow-card">
            <div className="text-3xl font-bold text-ai-green mb-2">15</div>
            <div className="text-muted-foreground">Minutes Daily</div>
          </div>
          <div className="p-6 rounded-lg bg-card border shadow-card">
            <div className="text-3xl font-bold text-ai-orange mb-2">6</div>
            <div className="text-muted-foreground">AI Tools Mastered</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;