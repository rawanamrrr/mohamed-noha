import { Volume2, VolumeX } from "lucide-react";

export const MusicButton = ({ muted, onToggle }: { muted: boolean; onToggle: () => void }) => {
  return (
    <button
      onClick={onToggle}
      aria-label={muted ? "Unmute music" : "Mute music"}
      className="fixed text-[#F5EFE6] backdrop-blur-sm border border-[#C5A267]/40 bg-[#5B1523]/95 shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.1)_0px_10px_15px_-3px,rgba(0,0,0,0.1)_0px_4px_6px_-4px] caret-transparent flex items-center justify-center outline-[3px] text-center z-50 p-3 rounded-full right-6 bottom-6 hover:bg-[#4A101D] transition-colors"
    >
      {muted ? <VolumeX size={20} strokeWidth={1.75} /> : <Volume2 size={20} strokeWidth={1.75} />}
    </button>
  );
};
