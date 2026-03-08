import { useNavigate } from "react-router";
import { useState } from "react";
import { Button } from "../../components/ui/button";
import { Zap, Heart, Users, Sparkles } from "lucide-react";
import { ProgressSteps } from "../../components/admin/ProgressSteps";

interface Purpose {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
}

export default function IdentityPhase() {
  const navigate = useNavigate();
  const [selectedPurpose, setSelectedPurpose] = useState<string | null>(null);

  const purposes: Purpose[] = [
    {
      id: "fun",
      name: "Having Fun",
      description: "Let's have a great time together",
      icon: <Sparkles className="w-8 h-8" />,
    },
    {
      id: "know-each-other",
      name: "Getting to Know Each Other",
      description: "Break the ice and connect",
      icon: <Users className="w-8 h-8" />,
    },
    {
      id: "team-building",
      name: "Team Building",
      description: "Strengthen bonds and collaboration",
      icon: <Heart className="w-8 h-8" />,
    },
  ];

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
          onClick={() => navigate("/")}
          className="text-gray-400 hover:text-white"
        >
          Back
        </Button>
      </header>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-4xl mx-auto">
          <ProgressSteps currentStep={2} totalSteps={5} />

          <div className="mt-12 text-center mb-8">
            <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-[#3d2817] to-[#1a1a1a] rounded-3xl flex items-center justify-center border-2 border-[#4d3420]">
              <Heart className="w-12 h-12 text-[#FF6B00]" />
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              What's Your Purpose?
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Tell us what you're hoping to achieve with this session. 
              We'll tailor the experience to match your goals.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4 mb-8">
            {purposes.map((purpose) => (
              <button
                key={purpose.id}
                onClick={() => setSelectedPurpose(purpose.id)}
                className={`bg-[#0a0a0a] border-2 rounded-2xl p-6 transition-all text-left ${
                  selectedPurpose === purpose.id
                    ? "border-[#FF6B00] bg-[#FF6B00]/10 scale-105"
                    : "border-[#1a1a1a] hover:border-[#2a2a2a] hover:scale-102"
                }`}
              >
                <div 
                  className={`w-16 h-16 rounded-xl flex items-center justify-center mb-4 ${
                    selectedPurpose === purpose.id 
                      ? "bg-[#FF6B00] text-white" 
                      : "bg-[#1a1a1a] text-gray-400"
                  }`}
                >
                  {purpose.icon}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {purpose.name}
                </h3>
                <p className="text-sm text-gray-400">
                  {purpose.description}
                </p>
              </button>
            ))}
          </div>

          <Button
            onClick={() => navigate("/modules")}
            disabled={!selectedPurpose}
            className="w-full bg-[#FF6B00] hover:bg-[#e55f00] text-white h-12 rounded-xl"
          >
            Next: Choose Your Theme
          </Button>
        </div>
      </div>
    </div>
  );
}
