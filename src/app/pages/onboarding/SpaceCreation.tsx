import { useNavigate } from "react-router";
import { useState } from "react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Zap } from "lucide-react";
import { ProgressSteps } from "../../components/admin/ProgressSteps";

export default function SpaceCreation() {
  const navigate = useNavigate();
  const [sessionName, setSessionName] = useState("");
  const [sessionType, setSessionType] = useState<"customized" | "non-customized">("non-customized");

  const handleNext = () => {
    if (sessionName.trim()) {
      navigate("/identity");
    }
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
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="w-full max-w-2xl mx-auto">
          <ProgressSteps currentStep={1} totalSteps={5} />

          <div className="mt-12 text-center mb-8">
            <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-[#3d2817] to-[#1a1a1a] rounded-3xl flex items-center justify-center border-2 border-[#4d3420]">
              <Zap className="w-12 h-12 text-[#FF6B00]" />
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Create Your Session
            </h1>
            <p className="text-gray-400 max-w-xl mx-auto">
              Let's get started! Give your gaming session a memorable name. 
              This is what your players will see when they join.
            </p>
          </div>

          <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl p-6 md:p-8">
            <div className="space-y-6">
              <div>
                <Label htmlFor="sessionName" className="text-white mb-2 block">
                  Session Name
                </Label>
                <Input
                  id="sessionName"
                  type="text"
                  placeholder="e.g., Tech Trivia 2026"
                  value={sessionName}
                  onChange={(e) => setSessionName(e.target.value)}
                  className="bg-[#1a1a1a] border-[#2a2a2a] text-white placeholder:text-gray-600 h-12"
                />
              </div>

              <div>
                <Label className="text-white mb-3 block">Session Type</Label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setSessionType("non-customized")}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      sessionType === "non-customized"
                        ? "border-[#FF6B00] bg-[#FF6B00]/10"
                        : "border-[#2a2a2a] bg-[#1a1a1a] hover:border-[#3a3a3a]"
                    }`}
                  >
                    <div className="font-semibold text-white">Non-Customized</div>
                    <div className="text-sm text-gray-400 mt-1">Quick setup</div>
                  </button>
                  <button
                    onClick={() => setSessionType("customized")}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      sessionType === "customized"
                        ? "border-[#FF6B00] bg-[#FF6B00]/10"
                        : "border-[#2a2a2a] bg-[#1a1a1a] hover:border-[#3a3a3a]"
                    }`}
                  >
                    <div className="font-semibold text-white">Customized</div>
                    <div className="text-sm text-gray-400 mt-1">Full control</div>
                  </button>
                </div>
              </div>
            </div>

            <Button
              onClick={handleNext}
              disabled={!sessionName.trim()}
              className="w-full mt-8 bg-[#FF6B00] hover:bg-[#e55f00] text-white h-12 rounded-xl"
            >
              Next: Choose Purpose
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}