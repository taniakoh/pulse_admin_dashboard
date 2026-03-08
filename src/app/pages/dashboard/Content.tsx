import { Music, Search, Plus, Edit, Trash2, Clock, PlayCircle, Camera, Palette } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { useState } from "react";
import { Badge } from "../../components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../components/ui/dialog";
import { Label } from "../../components/ui/label";

interface Activity {
  id: string;
  title: string;
  type: "Dance Battle" | "Sing Along" | "Draw" | "Selfie";
  song?: string;
  artist?: string;
  duration: string;
  difficulty: "easy" | "medium" | "hard";
  usageCount: number;
  prompt?: string;
}

export default function Content() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [editingActivity, setEditingActivity] = useState<Activity | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editSong, setEditSong] = useState("");
  const [editArtist, setEditArtist] = useState("");
  
  const [activities, setActivities] = useState<Activity[]>([
    { id: "1", title: "Dance Battle", type: "Dance Battle", song: "Shake It Off", artist: "Taylor Swift", duration: "3:45", difficulty: "easy", usageCount: 12 },
    { id: "2", title: "K-Pop Challenge", type: "Dance Battle", song: "Dynamite", artist: "BTS", duration: "3:20", difficulty: "medium", usageCount: 18 },
    { id: "3", title: "Sing-along Session", type: "Sing Along", song: "Bohemian Rhapsody", artist: "Queen", duration: "5:55", difficulty: "hard", usageCount: 9 },
    { id: "4", title: "Anime Theme Battle", type: "Sing Along", song: "Cruel Angel's Thesis", artist: "Yoko Takahashi", duration: "4:05", difficulty: "medium", usageCount: 15 },
    { id: "5", title: "Freestyle Dance", type: "Dance Battle", song: "Blinding Lights", artist: "The Weeknd", duration: "3:22", difficulty: "medium", usageCount: 21 },
    { id: "6", title: "Pop Karaoke", type: "Sing Along", song: "Anti-Hero", artist: "Taylor Swift", duration: "3:21", difficulty: "easy", usageCount: 14 },
    { id: "7", title: "Hip-Hop Moves", type: "Dance Battle", song: "Levitating", artist: "Dua Lipa", duration: "3:23", difficulty: "medium", usageCount: 11 },
    { id: "8", title: "Ballad Performance", type: "Sing Along", song: "Someone Like You", artist: "Adele", duration: "4:45", difficulty: "hard", usageCount: 7 },
  ]);

  const difficultyColors = {
    easy: "bg-green-500/10 text-green-500 border-green-500/30",
    medium: "bg-yellow-500/10 text-yellow-500 border-yellow-500/30",
    hard: "bg-red-500/10 text-red-500 border-red-500/30",
  };

  const typeColors: Record<string, string> = {
    "Dance Battle": "#EC4899",
    "Sing Along": "#8B5CF6",
    "Draw": "#FF6B00",
    "Selfie": "#FF6B00",
  };

  const filteredActivities = activities.filter(a => {
    const matchesSearch = a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         a.song?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         a.artist?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         a.type.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = !selectedType || a.type === selectedType;
    return matchesSearch && matchesType;
  });

  const totalActivities = activities.length;
  const typeCount = new Set(activities.map(a => a.type)).size;

  const handleEdit = (activity: Activity) => {
    setEditingActivity(activity);
    setEditSong(activity.song || "");
    setEditArtist(activity.artist || "");
    setIsEditDialogOpen(true);
  };

  const handleSaveEdit = () => {
    if (editingActivity) {
      setActivities(activities.map(a => 
        a.id === editingActivity.id 
          ? { ...a, song: editSong, artist: editArtist }
          : a
      ));
      setIsEditDialogOpen(false);
      setEditingActivity(null);
    }
  };

  return (
    <div className="min-h-screen bg-black">
      <header className="border-b border-[#1a1a1a] bg-[#0a0a0a]">
        <div className="px-4 md:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-white mb-1">Activities</h1>
              <p className="text-gray-400 text-sm">
                {totalActivities} activities across {typeCount} types
              </p>
            </div>
            <Button className="bg-[#FF6B00] hover:bg-[#e55f00] text-white">
              <Plus className="w-4 h-4 mr-2" />
              Add Activity
            </Button>
          </div>
        </div>
      </header>

      <div className="p-4 md:p-8">
        {/* Filters */}
        <div className="mb-6 flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search activities, songs, or artists..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-[#0a0a0a] border-[#1a1a1a] text-white placeholder:text-gray-500 h-12"
            />
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => setSelectedType(null)}
              className={`border-[#1a1a1a] ${
                !selectedType 
                  ? "bg-[#FF6B00] text-white border-[#FF6B00] hover:bg-[#e55f00]" 
                  : "text-white hover:bg-[#1a1a1a] hover:text-white"
              }`}
            >
              All
            </Button>
            {["Dance Battle", "Sing Along", "Draw", "Selfie"].map((type) => (
              <Button
                key={type}
                variant="outline"
                onClick={() => setSelectedType(type === selectedType ? null : type)}
                className={`border-[#1a1a1a] ${
                  selectedType === type 
                    ? "bg-[#FF6B00] text-white border-[#FF6B00] hover:bg-[#e55f00]" 
                    : "text-white hover:bg-[#1a1a1a] hover:text-white"
                }`}
              >
                {type}
              </Button>
            ))}
          </div>
        </div>

        {/* Activities List */}
        <div className="space-y-3">
          {filteredActivities.map((activity) => (
            <div
              key={activity.id}
              className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl p-5 hover:border-[#2a2a2a] transition-all"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-4">
                <div className="flex-1">
                  <div className="flex items-start gap-3 mb-3">
                    <div 
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${typeColors[activity.type]}20` }}
                    >
                      {activity.type === "Dance Battle" ? (
                        <Music className="w-5 h-5" style={{ color: typeColors[activity.type] }} />
                      ) : activity.type === "Sing Along" ? (
                        <PlayCircle className="w-5 h-5" style={{ color: typeColors[activity.type] }} />
                      ) : activity.type === "Draw" ? (
                        <Palette className="w-5 h-5" style={{ color: typeColors[activity.type] }} />
                      ) : (
                        <Camera className="w-5 h-5" style={{ color: typeColors[activity.type] }} />
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-white mb-2">
                        {activity.title}
                      </h3>
                      {activity.song && activity.artist && (
                        <div className="mb-2 text-sm text-gray-300">
                          <Music className="w-3 h-3 inline mr-1" />
                          {activity.song} - <span className="text-gray-400">{activity.artist}</span>
                        </div>
                      )}
                      <div className="flex flex-wrap gap-2">
                        <Badge 
                          variant="outline" 
                          className={`border ${difficultyColors[activity.difficulty]}`}
                        >
                          {activity.difficulty}
                        </Badge>
                        <Badge 
                          variant="outline" 
                          className="border"
                          style={{
                            backgroundColor: `${typeColors[activity.type]}20`,
                            borderColor: `${typeColors[activity.type]}40`,
                            color: typeColors[activity.type],
                          }}
                        >
                          {activity.type}
                        </Badge>
                        <Badge variant="outline" className="border-[#2a2a2a] text-gray-400">
                          <Clock className="w-3 h-3 mr-1" />
                          {activity.duration}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex md:flex-col items-center md:items-end gap-3">
                  <div className="text-center">
                    <div className="text-sm text-gray-400">Used</div>
                    <div className="font-bold text-white">{activity.usageCount}x</div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEdit(activity)}
                      className="border-[#2a2a2a] text-white hover:bg-[#1a1a1a] hover:text-white"
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-[#2a2a2a] text-red-500 hover:bg-red-500/10 hover:text-red-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredActivities.length === 0 && (
          <div className="text-center py-16">
            <Music className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-400 mb-2">
              No activities found
            </h3>
            <p className="text-gray-500">
              Try adjusting your search or filters
            </p>
          </div>
        )}
      </div>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="bg-[#0a0a0a] border-[#1a1a1a] text-white">
          <DialogHeader>
            <DialogTitle className="text-white">Edit Activity</DialogTitle>
            <DialogDescription className="text-gray-400">
              Change the song for this activity
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <div>
              <Label htmlFor="song" className="text-white mb-2 block">
                Song Name
              </Label>
              <Input
                id="song"
                type="text"
                value={editSong}
                onChange={(e) => setEditSong(e.target.value)}
                placeholder="e.g., Shake It Off"
                className="bg-[#1a1a1a] border-[#2a2a2a] text-white placeholder:text-gray-500"
              />
            </div>
            <div>
              <Label htmlFor="artist" className="text-white mb-2 block">
                Artist
              </Label>
              <Input
                id="artist"
                type="text"
                value={editArtist}
                onChange={(e) => setEditArtist(e.target.value)}
                placeholder="e.g., Taylor Swift"
                className="bg-[#1a1a1a] border-[#2a2a2a] text-white placeholder:text-gray-500"
              />
            </div>
            <div className="flex gap-3 pt-4">
              <Button
                variant="outline"
                onClick={() => setIsEditDialogOpen(false)}
                className="flex-1 border-[#2a2a2a] text-white hover:bg-[#1a1a1a] hover:text-white"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSaveEdit}
                className="flex-1 bg-[#FF6B00] hover:bg-[#e55f00] text-white"
              >
                Save Changes
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}