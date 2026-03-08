import { useNavigate } from "react-router";
import { useState } from "react";
import { Button } from "../../components/ui/button";
import { Zap, Music, Mic, Sparkles, Star, Palette } from "lucide-react";
import { ProgressSteps } from "../../components/admin/ProgressSteps";

interface Theme {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

export default function ModulePicker() {
  const navigate = useNavigate();
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null);

  const themes: Theme[] = [
    {
      id: "dance",
      name: "Dance",
      description: "Move to the rhythm",
      icon: <Music className="w-8 h-8" />,
      color: "#EC4899",
    },
    {
      id: "singing",
      name: "Singing",
      description: "Let your voice shine",
      icon: <Mic className="w-8 h-8" />,
      color: "#8B5CF6",
    },
    {
      id: "anime",
      name: "Anime",
      description: "Journey into anime worlds",
      icon: <Sparkles className="w-8 h-8" />,
      color: "#06B6D4",
    },
    {
      id: "pop-culture",
      name: "Pop Culture",
      description: "Stay trendy and current",
      icon: <Star className="w-8 h-8" />,
      color: "#F59E0B",
    },
    {
      id: "art",
      name: "Art & Design",
      description: "Creative expression",
      icon: <Palette className="w-8 h-8" />,
      color: "#10B981",
    },
    {
      id: "general",
      name: "General Mix",
      description: "A bit of everything",
      icon: <Zap className="w-8 h-8" />,
      color: "#FF6B00",
    },
  ];

  const selectedThemeData = themes.find(t => t.id === selectedTheme);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="flex items-center justify-between px-4 md:px-8 py-4 border-b border-[#1a1a1a]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#FF6B00] rounded-xl flex items-center justify-center">
            <Zap className="w-6 h-6 text-white" fill="currentColor" />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[#FF6B00] font-bold">*SCAPE</span>
            <span className="text-white">| PULSE</span>
          </div>
        </div>
        <Button
          variant="ghost"
          onClick={() => navigate("/identity")}
          className="text-gray-400 hover:text-white"
        >
          Back
        </Button>
      </header>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-5xl mx-auto">
          <ProgressSteps currentStep={3} totalSteps={5} />

          <div className="mt-12 text-center mb-8">
            <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-[#3d2817] to-[#1a1a1a] rounded-3xl flex items-center justify-center border-2 border-[#4d3420]">
              <Palette className="w-12 h-12 text-[#FF6B00]" />
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Choose Your Theme
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto mb-6">
              Select a theme that resonates with your group. We'll generate a customized experience just for you!
            </p>
            
            {selectedTheme && (
              <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-[#FF6B00]/20 to-purple-500/20 border border-[#FF6B00]/30 rounded-xl">
                <Sparkles className="w-5 h-5 text-[#FF6B00]" />
                <span className="text-white font-medium">
                  We will generate your{" "}
                  <span className="font-bold" style={{ color: selectedThemeData?.color }}>
                    {selectedThemeData?.name}
                  </span>{" "}
                  experience for you!
                </span>
              </div>
            )}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {themes.map((theme) => (
              <button
                key={theme.id}
                onClick={() => setSelectedTheme(theme.id)}
                className={`bg-[#0a0a0a] border-2 rounded-2xl p-6 transition-all text-left group ${
                  selectedTheme === theme.id
                    ? "border-[#FF6B00] bg-[#FF6B00]/5 scale-105"
                    : "border-[#1a1a1a] hover:border-[#2a2a2a]"
                }`}
              >
                <div 
                  className={`w-16 h-16 rounded-xl flex items-center justify-center mb-4 transition-all ${
                    selectedTheme === theme.id 
                      ? "text-white scale-110" 
                      : "bg-[#1a1a1a] text-gray-400 group-hover:scale-105"
                  }`}
                  style={selectedTheme === theme.id ? { backgroundColor: theme.color } : {}}
                >
                  {theme.icon}
                </div>
                <h3 
                  className="text-lg font-semibold mb-2"
                  style={{ color: selectedTheme === theme.id ? theme.color : "white" }}
                >
                  {theme.name}
                </h3>
                <p className="text-sm text-gray-400">
                  {theme.description}
                </p>
              </button>
            ))}
          </div>

          <Button
            onClick={() => navigate("/content")}
            disabled={!selectedTheme}
            className="w-full mt-8 bg-[#FF6B00] hover:bg-[#e55f00] text-white h-12 rounded-xl"
          >
            Generate My Experience
          </Button>
        </div>
      </div>
    </div>
  );
}
