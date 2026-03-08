import { useNavigate } from "react-router";
import { Button } from "../../components/ui/button";
import { Zap, Copy, Check, Rocket, Users, Calendar, Clock } from "lucide-react";
import { ProgressSteps } from "../../components/admin/ProgressSteps";
import { useState } from "react";

export default function Launchpad() {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const joinCode = "PULSE1";

  const copyJoinCode = () => {
    navigator.clipboard.writeText(joinCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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
      </header>

      {/* Content */}
      <div className="flex-1 px-4 py-12">
        <div className="w-full max-w-4xl mx-auto">
          <ProgressSteps currentStep={5} totalSteps={5} />

          <div className="mt-12 text-center mb-8">
            <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-[#3d2817] to-[#1a1a1a] rounded-3xl flex items-center justify-center border-2 border-[#4d3420]">
              <Rocket className="w-12 h-12 text-[#FF6B00]" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              🎉 You're All Set!
            </h1>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Your game is ready to launch. Share the join code with your players and head to the dashboard to monitor the action live!
            </p>
          </div>

          {/* Session Summary */}
          <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl p-6 md:p-8 mb-6">
            <h2 className="text-xl font-bold text-white mb-6">Session Summary</h2>
            
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#1a1a1a] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-6 h-6 text-[#FF6B00]" />
                </div>
                <div>
                  <div className="text-sm text-gray-400 mb-1">Session Name</div>
                  <div className="font-semibold text-white">Tech Trivia 2026</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#1a1a1a] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-[#FF6B00]" />
                </div>
                <div>
                  <div className="text-sm text-gray-400 mb-1">Purpose</div>
                  <div className="font-semibold text-white">Having Fun</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#1a1a1a] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Zap className="w-6 h-6 text-[#FF6B00]" />
                </div>
                <div>
                  <div className="text-sm text-gray-400 mb-1">Theme</div>
                  <div className="font-semibold text-white">Dance</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#1a1a1a] rounded-xl flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-[#FF6B00]" />
                </div>
                <div>
                  <div className="text-sm text-gray-400 mb-1">Generated Content</div>
                  <div className="font-semibold text-white">50 Activities Ready</div>
                </div>
              </div>
            </div>

            {/* Join Code */}
            <div className="border-t border-[#1a1a1a] pt-6">
              <div className="text-sm text-gray-400 mb-3">Player Join Code</div>
              <div className="flex items-center gap-3">
                <div className="flex-1 bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl px-6 py-4">
                  <div className="text-3xl font-bold text-white tracking-wider">
                    {joinCode}
                  </div>
                </div>
                <Button
                  onClick={copyJoinCode}
                  className="h-14 px-6 bg-[#1a1a1a] hover:bg-[#2a2a2a] border border-[#2a2a2a]"
                >
                  {copied ? (
                    <Check className="w-5 h-5 text-green-500" />
                  ) : (
                    <Copy className="w-5 h-5 text-white" />
                  )}
                </Button>
              </div>
              <p className="text-sm text-gray-500 mt-2">
                Players can enter this code at the join screen
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="grid md:grid-cols-2 gap-4">
            <Button
              onClick={() => navigate("/dashboard")}
              className="h-14 bg-[#FF6B00] hover:bg-[#e55f00] text-white rounded-xl text-lg"
            >
              <Rocket className="w-5 h-5 mr-2" />
              Go to Live Dashboard
            </Button>
            <Button
              variant="outline"
              className="h-14 border-[#2a2a2a] text-white hover:bg-[#1a1a1a] rounded-xl text-lg"
            >
              Preview Player Experience
            </Button>
          </div>

          <div className="mt-6 text-center">
            <button
              onClick={() => navigate("/")}
              className="text-gray-400 hover:text-white transition-colors"
            >
              Create Another Session
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}