import React from 'react';
import {
  Image as ImageIcon,
  Camera,
  Mic,
  Video,
  FileText,
  MapPin,
  UserRound,
  Smile,
  Sticker,
  BarChart2,
  Calendar,
  Music,
  X,
} from 'lucide-react';

export interface ChatAddAction {
  id: string;
  label: string;
  icon: React.ReactNode;
  colorClass: string;
}

export interface ChatAddPayload {
  type: string;
  sender?: 'me' | 'them' | 'incoming' | 'outgoing';
  [key: string]: any;
}

interface Props {
  open?: boolean;
  isOpen?: boolean;
  onClose: () => void;
  onSelectAction?: (actionId: string) => void;
  onAdd?: (payload: ChatAddPayload) => void;
  onPickPhotoDirectly?: () => void;
  leftLabel?: string;
  rightLabel?: string;
  theme?: 'dark' | 'light';
}

const ACTIONS: ChatAddAction[] = [
  { id: 'photo', label: 'Gallery', icon: <ImageIcon className="w-5 h-5" />, colorClass: 'bg-purple-500/20 text-purple-400' },
  { id: 'camera', label: 'Camera', icon: <Camera className="w-5 h-5" />, colorClass: 'bg-pink-500/20 text-pink-400' },
  { id: 'voice', label: 'Voice', icon: <Mic className="w-5 h-5" />, colorClass: 'bg-emerald-500/20 text-emerald-400' },
  { id: 'video', label: 'Video', icon: <Video className="w-5 h-5" />, colorClass: 'bg-sky-500/20 text-sky-400' },
  { id: 'document', label: 'Document', icon: <FileText className="w-5 h-5" />, colorClass: 'bg-indigo-500/20 text-indigo-400' },
  { id: 'location', label: 'Location', icon: <MapPin className="w-5 h-5" />, colorClass: 'bg-rose-500/20 text-rose-400' },
  { id: 'contact', label: 'Contact', icon: <UserRound className="w-5 h-5" />, colorClass: 'bg-amber-500/20 text-amber-400' },
  { id: 'emoji', label: 'Emoji', icon: <Smile className="w-5 h-5" />, colorClass: 'bg-yellow-500/20 text-yellow-400' },
  { id: 'sticker', label: 'Sticker', icon: <Sticker className="w-5 h-5" />, colorClass: 'bg-fuchsia-500/20 text-fuchsia-400' },
  { id: 'poll', label: 'Poll', icon: <BarChart2 className="w-5 h-5" />, colorClass: 'bg-teal-500/20 text-teal-400' },
  { id: 'event', label: 'Event', icon: <Calendar className="w-5 h-5" />, colorClass: 'bg-orange-500/20 text-orange-400' },
  { id: 'audio', label: 'Audio', icon: <Music className="w-5 h-5" />, colorClass: 'bg-cyan-500/20 text-cyan-400' },
];

export const ChatAddBottomSheet: React.FC<Props> = ({ open, isOpen, onClose, onSelectAction, onAdd, onPickPhotoDirectly, theme = 'dark' }) => {
  const visible = open ?? isOpen ?? false;
  if (!visible) return null;
  const isDark = theme === 'dark';

  return (
    <div
      data-html2canvas-ignore="true"
      className={`border-t px-3 py-3 transition-all ${
        isDark ? 'bg-neutral-900 border-neutral-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
      }`}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-center justify-between mb-2.5">
        <span className="text-[11px] font-bold uppercase tracking-wider opacity-70">Add Attachment / Action</span>
        <button
          type="button"
          onClick={onClose}
          className="p-1 rounded-full hover:bg-neutral-500/20 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {ACTIONS.map((act) => (
          <button
            key={act.id}
            type="button"
            onClick={() => {
              if (act.id === 'photo' && onPickPhotoDirectly) {
                onPickPhotoDirectly();
              } else if (onAdd) {
                onAdd({ type: act.id });
              } else {
                onSelectAction?.(act.id);
              }
              onClose();
            }}
            className={`flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-xl transition-transform active:scale-95 cursor-pointer ${
              isDark ? 'hover:bg-neutral-800' : 'hover:bg-white'
            }`}
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${act.colorClass}`}>
              {act.icon}
            </div>
            <span className="text-[10px] font-semibold">{act.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
