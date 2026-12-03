import React from 'react';
import { Check, Globe, Lock, Plus, Trash2, Users, X } from 'lucide-react';
import { BeRealAudience, BeRealData, BeRealMusicIconType } from '../../types';

interface BeRealPopoversProps {
  activePopover: null | 'timer' | 'add-friend' | 'audience' | 'music';
  isPip: boolean;
  isId: boolean;
  friendDraft: string;
  setFriendDraft: (val: string) => void;
  addedFriends: string[];
  audience: BeRealAudience;
  musicSong: string;
  musicArtist: string;
  rawMusicSong?: string;
  rawMusicArtist?: string;
  musicIconType: BeRealMusicIconType;
  onClose: () => void;
  onEmitChange: (patch: Partial<BeRealData>) => void;
  onShowToast: (msg: string) => void;
}

export const BeRealPopovers: React.FC<BeRealPopoversProps> = ({
  activePopover,
  isPip,
  isId,
  friendDraft,
  setFriendDraft,
  addedFriends,
  audience,
  musicSong,
  musicArtist,
  rawMusicSong,
  rawMusicArtist,
  musicIconType,
  onClose,
  onEmitChange,
  onShowToast,
}) => {
  if (isPip) return null;

  return (
    <>
      {activePopover === 'add-friend' && (
        <div
          data-html2canvas-ignore="true"
          onClick={(e) => e.stopPropagation()}
          className="absolute bottom-14 left-3 right-3 z-30 rounded-2xl bg-[#18181A]/95 backdrop-blur-md border border-white/15 p-3 shadow-2xl space-y-2.5"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11.5px] font-bold text-white">
              {isId ? 'Tambahkan Teman ke BeReal' : 'Add Friends'}
            </span>
            <button
              type="button"
              onClick={onClose}
              className="text-neutral-400 hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex items-center gap-1.5">
            <input
              type="text"
              value={friendDraft}
              onChange={(e) => setFriendDraft(e.target.value)}
              placeholder={isId ? '@username teman...' : '@friend_handle...'}
              className="flex-1 px-2.5 py-1.5 rounded-lg bg-black border border-white/15 text-xs text-white focus:outline-none focus:border-white/40"
            />
            <button
              type="button"
              onClick={() => {
                const clean = friendDraft.trim();
                if (!clean) return;
                onEmitChange({ addedFriends: [...addedFriends, clean] });
                setFriendDraft('');
              }}
              className="px-2.5 py-1.5 rounded-lg bg-white text-black text-xs font-bold flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{isId ? 'Tambah' : 'Add'}</span>
            </button>
          </div>
          {addedFriends.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {addedFriends.map((f, i) => (
                <span
                  key={`${f}-${i}`}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 text-[11px] text-white"
                >
                  <span>{f}</span>
                  <button
                    type="button"
                    onClick={() =>
                      onEmitChange({
                        addedFriends: addedFriends.filter((_, idx) => idx !== i),
                      })
                    }
                    className="text-neutral-400 hover:text-rose-400 cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      {activePopover === 'audience' && (
        <div
          data-html2canvas-ignore="true"
          onClick={(e) => e.stopPropagation()}
          className="absolute bottom-14 left-1/2 -translate-x-1/2 z-30 w-[225px] rounded-2xl bg-[#18181A]/95 backdrop-blur-md border border-white/15 p-2 shadow-2xl space-y-1"
        >
          {(
            [
              { id: 'my-friends', label: isId ? 'Teman Saya' : 'My Friends', icon: Lock },
              {
                id: 'friends-of-friends',
                label: isId ? 'Teman dari Teman' : 'Friends of Friends',
                icon: Users,
              },
              { id: 'everyone', label: isId ? 'Semua Orang' : 'Everyone', icon: Globe },
            ] as const
          ).map((opt) => {
            const Icon = opt.icon;
            const active = audience === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  onEmitChange({
                    audience: opt.id,
                    audienceLabel: '',
                  });
                  onClose();
                }}
                className={`w-full px-3 py-2 rounded-xl text-left text-xs font-semibold flex items-center justify-between cursor-pointer transition-colors ${
                  active
                    ? 'bg-white text-black'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                <span className="flex items-center gap-2">
                  <Icon className="w-3.5 h-3.5" />
                  <span>{opt.label}</span>
                </span>
                {active && <Check className="w-3.5 h-3.5" />}
              </button>
            );
          })}
        </div>
      )}

      {activePopover === 'music' && (
        <div
          data-html2canvas-ignore="true"
          onClick={(e) => e.stopPropagation()}
          className="absolute bottom-14 left-3 right-3 z-30 rounded-2xl bg-[#18181A]/95 backdrop-blur-md border border-white/15 p-3 shadow-2xl space-y-2.5"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11.5px] font-bold text-white">
              {isId ? 'Musik BeReal' : 'Attach Music'}
            </span>
            <button
              type="button"
              onClick={onClose}
              className="text-neutral-400 hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            <input
              type="text"
              value={rawMusicSong || ''}
              onChange={(e) => onEmitChange({ musicSong: e.target.value })}
              placeholder={isId ? 'Judul Lagu' : 'Song Title'}
              className="px-2.5 py-1.5 rounded-lg bg-black border border-white/15 text-xs text-white focus:outline-none focus:border-white/40"
            />
            <input
              type="text"
              value={rawMusicArtist || ''}
              onChange={(e) => onEmitChange({ musicArtist: e.target.value })}
              placeholder={isId ? 'Nama Artis' : 'Artist Name'}
              className="px-2.5 py-1.5 rounded-lg bg-black border border-white/15 text-xs text-white focus:outline-none focus:border-white/40"
            />
          </div>

          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1">
              {(['notes', 'disc', 'spotify', 'apple'] as const).map(
                (iconOpt) => (
                  <button
                    key={iconOpt}
                    type="button"
                    onClick={() => onEmitChange({ musicIconType: iconOpt })}
                    className={`px-2 py-1 rounded-lg text-[10.5px] font-semibold capitalize cursor-pointer ${
                      musicIconType === iconOpt
                        ? 'bg-white text-black'
                        : 'bg-white/10 text-neutral-300 hover:bg-white/20'
                    }`}
                  >
                    {iconOpt}
                  </button>
                )
              )}
            </div>

            {(musicSong || musicArtist) && (
              <button
                type="button"
                onClick={() => {
                  onEmitChange({ musicSong: '', musicArtist: '' });
                  onShowToast(isId ? 'Musik dihapus' : 'Music removed');
                }}
                className="px-2 py-1 rounded-lg bg-rose-500/20 text-rose-300 hover:bg-rose-500/30 text-[10.5px] font-semibold flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3 h-3" />
                <span>{isId ? 'Hapus' : 'Remove'}</span>
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
};
