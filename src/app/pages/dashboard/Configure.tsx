import { Palette, Clock, Zap, Image as ImageIcon, Save } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Slider } from "../../components/ui/slider";
import { Switch } from "../../components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../components/ui/tabs";
import { useState } from "react";

export default function Configure() {
  const [timerDuration, setTimerDuration] = useState([30]);
  const [doublePoints, setDoublePoints] = useState(true);
  const [freezeTime, setFreezeTime] = useState(false);
  const [themeColor, setThemeColor] = useState("#FF6B00");
  const [fontFamily, setFontFamily] = useState("Inter");
  const [backgroundImage, setBackgroundImage] = useState<string | null>(null);

  const presetColors = [
    "#FF6B00", "#FF3B3B", "#06B6D4", "#10B981", 
    "#8B5CF6", "#F59E0B", "#EC4899", "#6366F1"
  ];

  const fonts = ["Inter", "Roboto", "Poppins", "Montserrat", "Open Sans"];

  const handleBackgroundUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setBackgroundImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="min-h-screen bg-black">
      <header className="border-b border-[#1a1a1a] bg-[#0a0a0a]">
        <div className="px-4 md:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-white mb-1">Game Configuration</h1>
              <p className="text-gray-400 text-sm">Customize your game settings and appearance</p>
            </div>
            <Button className="bg-[#FF6B00] hover:bg-[#e55f00] text-white">
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </div>
      </header>

      <div className="p-4 md:p-8">
        <Tabs defaultValue="visual" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-[#0a0a0a] border border-[#1a1a1a] h-12 mb-8">
            <TabsTrigger 
              value="visual"
              className="data-[state=active]:bg-[#FF6B00] data-[state=active]:text-white"
            >
              <Palette className="w-4 h-4 mr-2" />
              Visual Theming
            </TabsTrigger>
            <TabsTrigger 
              value="logic"
              className="data-[state=active]:bg-[#FF6B00] data-[state=active]:text-white"
            >
              <Zap className="w-4 h-4 mr-2" />
              Game Logic
            </TabsTrigger>
          </TabsList>

          <TabsContent value="visual">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Configuration Panel */}
              <div className="space-y-6">
                {/* Primary Color */}
                <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl p-6">
                  <Label className="text-white mb-4 block">Primary Theme Color</Label>
                  <div className="grid grid-cols-4 gap-3 mb-4">
                    {presetColors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setThemeColor(color)}
                        className={`h-12 rounded-xl transition-all ${
                          themeColor === color
                            ? "ring-2 ring-white ring-offset-2 ring-offset-[#0a0a0a] scale-110"
                            : "hover:scale-105"
                        }`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={themeColor}
                      onChange={(e) => setThemeColor(e.target.value)}
                      className="w-12 h-12 rounded-xl cursor-pointer"
                    />
                    <Input
                      type="text"
                      value={themeColor}
                      onChange={(e) => setThemeColor(e.target.value)}
                      className="flex-1 bg-[#1a1a1a] border-[#2a2a2a] text-white"
                    />
                  </div>
                </div>

                {/* Typography */}
                <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl p-6">
                  <Label className="text-white mb-4 block">Font Family</Label>
                  <div className="grid grid-cols-2 gap-3">
                    {fonts.map((font) => (
                      <button
                        key={font}
                        onClick={() => setFontFamily(font)}
                        className={`p-4 rounded-xl border-2 transition-all ${
                          fontFamily === font
                            ? "border-[#FF6B00] bg-[#FF6B00]/10"
                            : "border-[#1a1a1a] bg-[#0a0a0a] hover:border-[#2a2a2a]"
                        }`}
                        style={{ fontFamily: font }}
                      >
                        {font}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Background Image */}
                <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl p-6">
                  <Label className="text-white mb-4 block">Background Image (Optional)</Label>
                  <div className="flex items-center gap-4">
                    <div className="w-24 h-24 rounded-xl bg-[#1a1a1a] border-2 border-dashed border-[#2a2a2a] flex items-center justify-center overflow-hidden">
                      {backgroundImage ? (
                        <img src={backgroundImage} alt="Background" className="w-full h-full object-cover" />
                      ) : (
                        <ImageIcon className="w-8 h-8 text-gray-600" />
                      )}
                    </div>
                    <div className="flex-1">
                      <label className="cursor-pointer">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleBackgroundUpload}
                          className="hidden"
                        />
                        <div className="px-4 py-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg text-white hover:bg-[#2a2a2a] transition-colors inline-block">
                          Choose File
                        </div>
                      </label>
                      {backgroundImage && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setBackgroundImage(null)}
                          className="ml-2 text-red-500 hover:text-red-400"
                        >
                          Remove
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Live Preview */}
              <div className="sticky top-8">
                <Label className="text-white mb-4 block">Live Preview</Label>
                <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl p-6">
                  <div 
                    className="aspect-[9/16] max-w-sm mx-auto rounded-2xl overflow-hidden relative"
                    style={{ 
                      backgroundColor: '#000',
                      backgroundImage: backgroundImage ? `url(${backgroundImage})` : 'none',
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                  >
                    <div className="absolute inset-0 bg-black/50" />
                    <div className="relative h-full flex flex-col p-6" style={{ fontFamily }}>
                      <div className="text-center mb-8">
                        <div 
                          className="w-16 h-16 mx-auto rounded-xl mb-4 flex items-center justify-center"
                          style={{ backgroundColor: themeColor }}
                        >
                          <Zap className="w-8 h-8 text-white" />
                        </div>
                        <div className="text-white font-bold text-xl">Question 5</div>
                      </div>

                      <div className="flex-1 flex items-center">
                        <div className="bg-[#0a0a0a]/90 rounded-xl p-4 w-full">
                          <p className="text-white text-center mb-4">
                            What is the capital of France?
                          </p>
                          <div className="space-y-2">
                            {["Paris", "London", "Berlin", "Rome"].map((option, i) => (
                              <button
                                key={i}
                                className="w-full p-3 rounded-lg bg-[#1a1a1a] text-white hover:bg-[#2a2a2a] transition-colors"
                                style={i === 0 ? { borderLeft: `4px solid ${themeColor}` } : {}}
                              >
                                {option}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      <button
                        className="w-full h-12 rounded-xl text-white font-semibold"
                        style={{ backgroundColor: themeColor }}
                      >
                        Submit Answer
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="logic">
            <div className="max-w-3xl">
              <div className="space-y-6">
                {/* Timer Control */}
                <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Clock className="w-5 h-5 text-[#FF6B00]" />
                    <Label className="text-white">Timer Duration per Question</Label>
                  </div>
                  <div className="space-y-4">
                    <Slider
                      value={timerDuration}
                      onValueChange={setTimerDuration}
                      max={120}
                      min={10}
                      step={5}
                      className="w-full"
                    />
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">10s</span>
                      <span className="text-white font-bold text-xl">{timerDuration[0]}s</span>
                      <span className="text-gray-400">120s</span>
                    </div>
                  </div>
                </div>

                {/* Power-ups */}
                <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <Zap className="w-5 h-5 text-[#FF6B00]" />
                    <Label className="text-white">Power-ups</Label>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-white mb-1">Double Points</div>
                        <div className="text-sm text-gray-400">
                          Players can activate to earn 2x points on next question
                        </div>
                      </div>
                      <Switch
                        checked={doublePoints}
                        onCheckedChange={setDoublePoints}
                        className="data-[state=checked]:bg-[#FF6B00]"
                      />
                    </div>

                    <div className="h-px bg-[#1a1a1a]" />

                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-white mb-1">Freeze Time</div>
                        <div className="text-sm text-gray-400">
                          Players can pause the timer for 5 seconds
                        </div>
                      </div>
                      <Switch
                        checked={freezeTime}
                        onCheckedChange={setFreezeTime}
                        className="data-[state=checked]:bg-[#FF6B00]"
                      />
                    </div>
                  </div>
                </div>

                {/* Scoring Rules */}
                <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl p-6">
                  <Label className="text-white mb-4 block">Scoring Rules</Label>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Correct Answer</span>
                      <span className="text-white font-semibold">+100 points</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Speed Bonus (&lt; 5s)</span>
                      <span className="text-white font-semibold">+50 points</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Streak Bonus (3+)</span>
                      <span className="text-white font-semibold">+25 points</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">Wrong Answer</span>
                      <span className="text-red-500 font-semibold">-20 points</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}