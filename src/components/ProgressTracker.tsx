import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, Circle, Calendar } from "lucide-react";

interface DayData {
  day: number;
  tool: string;
  topic: string;
  duration: number;
  completed: boolean;
}

const challengeData: DayData[] = [
  { day: 1, tool: "ChatGPT", topic: "Introduction to AI Prompting", duration: 15, completed: false },
  { day: 2, tool: "ChatGPT", topic: "Writing Effective Prompts", duration: 15, completed: false },
  { day: 3, tool: "ChatGPT", topic: "Advanced Prompt Techniques", duration: 17, completed: false },
  { day: 4, tool: "ChatGPT", topic: "Creative Writing with AI", duration: 17, completed: false },
  { day: 5, tool: "Perplexity", topic: "Research & Fact-Finding", duration: 12, completed: false },
  { day: 6, tool: "Perplexity", topic: "Market Analysis Basics", duration: 12, completed: false },
  { day: 7, tool: "Notion AI", topic: "Organizing Your Knowledge", duration: 15, completed: false },
  { day: 8, tool: "Notion AI", topic: "Building Habit Trackers", duration: 15, completed: false },
  { day: 9, tool: "Midjourney", topic: "Creating Your First Images", duration: 17, completed: false },
  { day: 10, tool: "Midjourney", topic: "Style and Composition", duration: 17, completed: false },
  { day: 11, tool: "DALL-E", topic: "Image Generation Basics", duration: 18, completed: false },
  { day: 12, tool: "DALL-E", topic: "Creative Storytelling", duration: 18, completed: false },
  { day: 13, tool: "Runway", topic: "Video Creation Fundamentals", duration: 22, completed: false },
  { day: 14, tool: "Runway", topic: "Advanced Video Techniques", duration: 22, completed: false },
  // Week 3 continues the cycle
  { day: 15, tool: "ChatGPT", topic: "Business Applications", duration: 15, completed: false },
  { day: 16, tool: "ChatGPT", topic: "Personal Productivity", duration: 15, completed: false },
  { day: 17, tool: "Perplexity", topic: "Industry Insights", duration: 12, completed: false },
  { day: 18, tool: "Perplexity", topic: "Trend Analysis", duration: 12, completed: false },
  { day: 19, tool: "Notion AI", topic: "Project Management", duration: 15, completed: false },
  { day: 20, tool: "Notion AI", topic: "Knowledge Synthesis", duration: 15, completed: false },
  { day: 21, tool: "Midjourney", topic: "Professional Imagery", duration: 17, completed: false },
  { day: 22, tool: "Midjourney", topic: "Brand Development", duration: 17, completed: false },
  { day: 23, tool: "DALL-E", topic: "Marketing Visuals", duration: 18, completed: false },
  { day: 24, tool: "DALL-E", topic: "Social Media Content", duration: 18, completed: false },
  { day: 25, tool: "Runway", topic: "Explainer Videos", duration: 22, completed: false },
  { day: 26, tool: "Runway", topic: "Presentation Videos", duration: 22, completed: false },
  { day: 27, tool: "Integration", topic: "Combining All Tools", duration: 20, completed: false },
  { day: 28, tool: "Graduation", topic: "Your AI Mastery Plan", duration: 15, completed: false },
];

const getToolColor = (tool: string) => {
  const colors: { [key: string]: string } = {
    "ChatGPT": "ai-green",
    "Perplexity": "ai-blue", 
    "Notion AI": "ai-purple",
    "Midjourney": "ai-teal",
    "DALL-E": "ai-orange",
    "Runway": "ai-red",
    "Integration": "ai-purple",
    "Graduation": "ai-green"
  };
  return colors[tool] || "ai-purple";
};

const ProgressTracker = () => {
  const [days, setDays] = useState(challengeData);
  
  const completedDays = days.filter(day => day.completed).length;
  const progressPercentage = (completedDays / 28) * 100;
  
  const toggleDay = (dayNumber: number) => {
    setDays(days.map(day => 
      day.day === dayNumber 
        ? { ...day, completed: !day.completed }
        : day
    ));
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-ai-purple/5 to-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-secondary bg-clip-text text-transparent">
            Track Your Progress
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Monitor your daily achievements and stay motivated throughout the challenge
          </p>
          
          <Card className="max-w-md mx-auto mb-12">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-ai-purple" />
                Overall Progress
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-ai-purple mb-2">
                {completedDays}/28 Days
              </div>
              <Progress value={progressPercentage} className="mb-2" />
              <div className="text-sm text-muted-foreground">
                {Math.round(progressPercentage)}% Complete
              </div>
            </CardContent>
          </Card>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {days.map((day) => (
            <Card 
              key={day.day}
              className={`cursor-pointer transition-smooth hover:shadow-card ${
                day.completed ? 'ring-2 ring-ai-green' : ''
              }`}
              onClick={() => toggleDay(day.day)}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <Badge 
                    variant="outline" 
                    className={`bg-${getToolColor(day.tool)}/10 text-${getToolColor(day.tool)} border-${getToolColor(day.tool)}/20`}
                  >
                    Day {day.day}
                  </Badge>
                  {day.completed ? (
                    <CheckCircle className="w-5 h-5 text-ai-green" />
                  ) : (
                    <Circle className="w-5 h-5 text-muted-foreground" />
                  )}
                </div>
                
                <h3 className="font-semibold text-sm mb-1">{day.tool}</h3>
                <p className="text-xs text-muted-foreground mb-2">{day.topic}</p>
                <div className="text-xs text-ai-purple font-medium">
                  {day.duration} minutes
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button variant="challenge" size="lg" className="text-lg px-8 py-4 h-auto">
            Start Today's Challenge
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProgressTracker;