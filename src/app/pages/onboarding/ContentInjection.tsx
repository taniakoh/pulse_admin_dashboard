import { useNavigate } from "react-router";
import { useState } from "react";
import { Button } from "../../components/ui/button";
import { Zap, Loader2, CheckCircle2, Sparkles } from "lucide-react";
import { ProgressSteps } from "../../components/admin/ProgressSteps";

export default function ContentInjection() {
  const navigate = useNavigate();
  const [isGenerating, setIsGenerating] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    
    // Simulate generation process
    setTimeout(() => {
      setIsGenerating(false);
      setIsComplete(true);
      
      // Auto navigate after showing success
      setTimeout(() => {
        navigate("/launch");
      }, 1500);
    }, 3000);
  };

  const generationSteps = [
    { label: "Analyzing your preferences", delay: 500 },
    { label: "Curating questions", delay: 1200 },
    { label: "Customizing experience", delay: 2000 },
    { label: "Finalizing setup", delay: 2800 },
  ];

  const [currentStep, setCurrentStep] = useState(0);

  useState(() => {
    if (isGenerating && currentStep < generationSteps.length) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => Math.min(prev + 1, generationSteps.length - 1));
      }, generationSteps[currentStep].delay);
      return () => clearTimeout(timer);
    }
  });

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
          onClick={() => navigate("/modules")}
          className="text-gray-400 hover:text-white"
          disabled={isGenerating}
        >
          Back
        </Button>
      </header>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-3xl mx-auto">
          <ProgressSteps currentStep={4} totalSteps={5} />

          <div className="mt-12 text-center mb-12">
            {!isGenerating && !isComplete && (
              <>
                <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-[#3d2817] to-[#1a1a1a] rounded-3xl flex items-center justify-center border-2 border-[#4d3420]">
                  <Sparkles className="w-12 h-12 text-[#FF6B00]" />
                </div>
                
                <h1 className="text-3xl md:text-4xl font-bold mb-4">
                  Ready to Generate Your Experience
                </h1>
                <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                  We'll create a personalized gaming experience based on your selections. 
                  This will only take a moment!
                </p>
              </>
            )}

            {isGenerating && (
              <>
                <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-[#3d2817] to-[#1a1a1a] rounded-3xl flex items-center justify-center border-2 border-[#4d3420]">
                  <Loader2 className="w-12 h-12 text-[#FF6B00] animate-spin" />
                </div>
                
                <h1 className="text-3xl md:text-4xl font-bold mb-4">
                  Generating Your Experience
                </h1>
                <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                  Please wait while we craft the perfect session for you...
                </p>
              </>
            )}

            {isComplete && (
              <>
                <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-green-900/50 to-[#1a1a1a] rounded-3xl flex items-center justify-center border-2 border-green-500/30">
                  <CheckCircle2 className="w-12 h-12 text-green-500" />
                </div>
                
                <h1 className="text-3xl md:text-4xl font-bold mb-4">
                  Experience Generated! 🎉
                </h1>
                <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                  Your personalized session is ready. Redirecting you to launch...
                </p>
              </>
            )}
          </div>

          {/* Generation Progress */}
          {isGenerating && (
            <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl p-8 mb-8">
              <div className="space-y-6">
                {generationSteps.map((step, index) => (
                  <div
                    key={index}
                    className={`flex items-center gap-4 transition-all ${
                      index <= currentStep ? "opacity-100" : "opacity-30"
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      index < currentStep 
                        ? "bg-green-500" 
                        : index === currentStep 
                        ? "bg-[#FF6B00]" 
                        : "bg-[#1a1a1a]"
                    }`}>
                      {index < currentStep ? (
                        <CheckCircle2 className="w-5 h-5 text-white" />
                      ) : index === currentStep ? (
                        <Loader2 className="w-5 h-5 text-white animate-spin" />
                      ) : (
                        <div className="w-3 h-3 rounded-full bg-gray-600" />
                      )}
                    </div>
                    <span className="text-white font-medium">{step.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Summary Card */}
          {!isGenerating && !isComplete && (
            <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl p-8 mb-8">
              <h3 className="text-lg font-semibold text-white mb-6">Your Selections</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-[#1a1a1a]">
                  <span className="text-gray-400">Session Name</span>
                  <span className="text-white font-medium">Tech Trivia 2026</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-[#1a1a1a]">
                  <span className="text-gray-400">Purpose</span>
                  <span className="text-white font-medium">Having Fun</span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-gray-400">Theme</span>
                  <span className="text-[#FF6B00] font-medium">Dance</span>
                </div>
              </div>
            </div>
          )}

          {!isGenerating && !isComplete && (
            <Button
              onClick={handleGenerate}
              className="w-full bg-[#FF6B00] hover:bg-[#e55f00] text-white h-12 rounded-xl"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Generate My Experience
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
