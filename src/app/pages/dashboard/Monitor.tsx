import { Users, Clock, Trophy, AlertCircle, Play, Pause, MessageSquare, Award, StopCircle } from "lucide-react";
import { Button } from "../../components/ui/button";
import { useState, useEffect } from "react";
import { Progress } from "../../components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../../components/ui/dialog";

interface Team {
  id: string;
  name: string;
  score: number;
  progress: number;
  status: "active" | "idle" | "disconnected";
  lastActivity: string;
  activity: "Dance Battle" | "Sing Along" | "Draw" | "Selfie";
  location: string;
}

export default function Monitor() {
  const [isLive, setIsLive] = useState(true);
  const [activePlayersCount, setActivePlayersCount] = useState(24);
  const [sessionTime, setSessionTime] = useState(0); // in seconds
  const [showConcludeDialog, setShowConcludeDialog] = useState(false);
  
  const [teams] = useState<Team[]>([
    { id: "1", name: "Thunder Squad", score: 850, progress: 75, status: "active", lastActivity: "Just now", activity: "Dance Battle", location: "B1: Car" },
    { id: "2", name: "Code Ninjas", score: 820, progress: 75, status: "active", lastActivity: "Just now", activity: "Sing Along", location: "L2: Butterfly" },
    { id: "3", name: "Brain Trust", score: 780, progress: 70, status: "active", lastActivity: "30s ago", activity: "Draw", location: "A3: Mountain" },
    { id: "4", name: "Quiz Masters", score: 750, progress: 65, status: "idle", lastActivity: "2m ago", activity: "Selfie", location: "C4: Beach" },
    { id: "5", name: "Fast Thinkers", score: 720, progress: 65, status: "active", lastActivity: "Just now", activity: "Dance Battle", location: "D5: Forest" },
    { id: "6", name: "Smart Cookies", score: 690, progress: 60, status: "active", lastActivity: "10s ago", activity: "Sing Along", location: "E6: Castle" },
    { id: "7", name: "Trivia Titans", score: 650, progress: 55, status: "idle", lastActivity: "3m ago", activity: "Draw", location: "F7: Ocean" },
    { id: "8", name: "Answer Kings", score: 620, progress: 50, status: "active", lastActivity: "Just now", activity: "Selfie", location: "G8: Desert" },
    { id: "9", name: "The Geniuses", score: 580, progress: 50, status: "disconnected", lastActivity: "5m ago", activity: "Dance Battle", location: "H9: City" },
    { id: "10", name: "Quick Wits", score: 550, progress: 45, status: "active", lastActivity: "20s ago", activity: "Sing Along", location: "I10: Space" },
  ]);

  const topicPills = [
    { name: "Python", color: "#3776AB" },
    { name: "General Knowledge", color: "#10B981" },
    { name: "Pop Culture", color: "#EC4899" },
  ];

  const stats = [
    { label: "Average Score", value: "695", icon: Trophy, color: "text-yellow-500" },
    { label: "Overall Progress", value: "68%", icon: Clock, color: "text-blue-500" },
    { label: "Est. Completion", value: "12m", subtext: "First team finish", icon: Clock, color: "text-purple-500" },
  ];

  const statusColors = {
    active: "bg-green-500",
    idle: "bg-yellow-500",
    disconnected: "bg-red-500",
  };

  // Format time as MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Session timer
  useEffect(() => {
    if (isLive) {
      const timer = setInterval(() => {
        setSessionTime(prev => prev + 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [isLive]);

  // Simulate live player count changes
  useEffect(() => {
    if (isLive) {
      const interval = setInterval(() => {
        setActivePlayersCount(prev => prev + Math.floor(Math.random() * 3) - 1);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isLive]);

  const handleConcludeSession = () => {
    setShowConcludeDialog(false);
    setIsLive(false);
    // Additional logic to conclude session would go here
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="border-b border-[#1a1a1a] bg-[#0a0a0a]">
        <div className="px-4 md:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-2xl font-bold text-white">Live Monitor</h1>
                {isLive && (
                  <div className="flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/30 rounded-lg">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-green-500 text-sm font-semibold">GAME LIVE</span>
                  </div>
                )}
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-gray-400">
                  <Users className="w-4 h-4" />
                  <span className="text-sm">{activePlayersCount} active players</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm font-mono">{formatTime(sessionTime)}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Button
                onClick={() => setIsLive(!isLive)}
                variant="outline"
                className="border-[#2a2a2a] text-white hover:bg-[#1a1a1a] hover:text-white"
              >
                {isLive ? (
                  <>
                    <Pause className="w-4 h-4 mr-2" />
                    Pause All
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 mr-2" />
                    Resume
                  </>
                )}
              </Button>
              <Button
                variant="outline"
                className="border-[#2a2a2a] text-white hover:bg-[#1a1a1a] hover:text-white"
              >
                <MessageSquare className="w-4 h-4 mr-2" />
                Broadcast
              </Button>
              <Button className="bg-[#FF6B00] hover:bg-[#e55f00] text-white">
                <Award className="w-4 h-4 mr-2" />
                Award Points
              </Button>
              <Button 
                onClick={() => setShowConcludeDialog(true)}
                variant="outline"
                className="border-red-500/30 text-red-500 hover:bg-red-500/10 hover:text-red-500"
              >
                <StopCircle className="w-4 h-4 mr-2" />
                Conclude Session
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="p-4 md:p-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl p-6"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="text-sm text-gray-400">{stat.label}</div>
                  <Icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                {stat.subtext && (
                  <div className="text-xs text-gray-500">{stat.subtext}</div>
                )}
              </div>
            );
          })}
        </div>

        {/* Active Topics */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-white mb-3">Active Topics</h2>
          <div className="flex flex-wrap gap-2">
            {topicPills.map((topic) => (
              <div
                key={topic.name}
                className="px-4 py-2 rounded-lg border"
                style={{
                  backgroundColor: `${topic.color}20`,
                  borderColor: `${topic.color}40`,
                  color: topic.color,
                }}
              >
                #{topic.name}
              </div>
            ))}
          </div>
        </div>

        {/* Teams Grid */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-3">Team Status</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {teams.map((team, index) => (
              <div
                key={team.id}
                className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl p-5 hover:border-[#2a2a2a] transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#1a1a1a] rounded-lg flex items-center justify-center font-bold text-[#FF6B00] text-sm">
                      S{index + 1}
                    </div>
                    <div>
                      <div className="font-semibold text-white">{team.name}</div>
                      <div className="text-sm text-gray-400">{team.location}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="text-lg font-bold text-white">{team.score}</div>
                      <div className="text-xs text-gray-400">points</div>
                    </div>
                    <div
                      className={`w-3 h-3 rounded-full ${statusColors[team.status]}`}
                      title={team.status}
                    />
                  </div>
                </div>
                <div className="mb-3">
                  <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#FF6B00]/10 text-[#FF6B00] border border-[#FF6B00]/30">
                    {team.activity}
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-sm text-gray-400 mb-2">
                    <span>Progress</span>
                    <span>{team.progress}%</span>
                  </div>
                  <Progress 
                    value={team.progress} 
                    className="h-2 bg-[#1a1a1a]" 
                    indicatorClassName="bg-gradient-to-r from-[#FF6B00] to-[#ff8c00]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="mt-8 flex flex-wrap gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-gray-400">Active: Currently answering</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <span className="text-gray-400">Idle: No activity for 2+ minutes</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <span className="text-gray-400">Disconnected: Connection lost</span>
          </div>
        </div>
      </div>

      {/* Conclude Session Dialog */}
      <Dialog open={showConcludeDialog} onOpenChange={setShowConcludeDialog}>
        <DialogContent className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl p-6">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-white">Conclude Session</DialogTitle>
            <DialogDescription className="text-sm text-gray-400">
              Are you sure you want to conclude the current session? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-4 mt-4">
            <Button
              onClick={() => setShowConcludeDialog(false)}
              variant="outline"
              className="border-[#2a2a2a] text-white hover:bg-[#1a1a1a] hover:text-white"
            >
              Cancel
            </Button>
            <Button
              onClick={handleConcludeSession}
              className="bg-red-500 hover:bg-red-600 text-white"
            >
              Conclude
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}