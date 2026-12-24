import React from 'react';
import { Trash2, Upload, UserPlus, X } from 'lucide-react';
import { readImageFileAsDataUrl } from './spotifyPlaylistHelpers';

interface CollaboratorModalProps {
  isId: boolean;
  collaboratorNames: string[];
  newCollabInput: string;
  onChangeInput: (val: string) => void;
  onRemoveCollaborator: (index: number) => void;
  onSubmit: (e: React.FormEvent) => void;
  onClose: () => void;
}

export const SpotifyPlaylistCollaboratorModal: React.FC<CollaboratorModalProps> = ({
  isId,
  collaboratorNames,
  newCollabInput,
  onChangeInput,
  onRemoveCollaborator,
  onSubmit,
  onClose,
}) => (
  <div
    data-html2canvas-ignore="true"
    onClick={onClose}
    className="absolute inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
  >
    <div
      onClick={(e) => e.stopPropagation()}
      className="w-full max-w-[320px] rounded-2xl border p-4 space-y-3 shadow-2xl bg-[#242424] border-white/10 text-white"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold flex items-center gap-2">
          <UserPlus className="w-4 h-4 text-[#1ED760]" />
          <span>{isId ? 'Kolaborator Playlist' : 'Playlist Collaborators'}</span>
        </h3>
        <button
          type="button"
          onClick={onClose}
          className="p-1 cursor-pointer text-[#B3B3B3] hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-1.5 max-h-32 overflow-y-auto">
        {collaboratorNames.length === 0 ? (
          <p className="text-xs text-[#B3B3B3]">
            {isId ? 'Belum ada kolaborator.' : 'No collaborators yet.'}
          </p>
        ) : (
          collaboratorNames.map((name, i) => (
            <div
              key={`${name}-${i}`}
              className="flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs bg-white/5"
            >
              <span className="font-medium">@{name}</span>
              <button
                type="button"
                onClick={() => onRemoveCollaborator(i)}
                className="text-rose-500 hover:text-rose-400 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))
        )}
      </div>

      <form onSubmit={onSubmit} className="flex gap-2">
        <input
          type="text"
          value={newCollabInput}
          onChange={(e) => onChangeInput(e.target.value)}
          placeholder={isId ? 'Username kolaborator...' : 'Collaborator username...'}
          className="flex-1 text-xs rounded-lg border px-2.5 py-1.5 focus:outline-none focus:border-[#1ED760] bg-[#121212] border-white/15 text-white"
        />
        <button
          type="submit"
          className="px-3 py-1.5 rounded-lg bg-[#1ED760] text-black text-xs font-bold cursor-pointer shrink-0"
        >
          {isId ? 'Undang' : 'Invite'}
        </button>
      </form>
    </div>
  </div>
);

interface SongModalProps {
  mode: 'add' | 'edit';
  isId: boolean;
  draftSongTitle: string;
  draftSongArtist: string;
  draftSongDuration: string;
  draftSongCover: string;
  draftSongLyrics: boolean;
  draftSongExplicit: boolean;
  onChangeTitle: (val: string) => void;
  onChangeArtist: (val: string) => void;
  onChangeDuration: (val: string) => void;
  onChangeCover: (val: string) => void;
  onChangeLyrics: (val: boolean) => void;
  onChangeExplicit: (val: boolean) => void;
  onSubmit: (e: React.FormEvent) => void;
  onClose: () => void;
}

export const SpotifyPlaylistSongModal: React.FC<SongModalProps> = ({
  mode,
  isId,
  draftSongTitle,
  draftSongArtist,
  draftSongDuration,
  draftSongCover,
  draftSongLyrics,
  draftSongExplicit,
  onChangeTitle,
  onChangeArtist,
  onChangeDuration,
  onChangeCover,
  onChangeLyrics,
  onChangeExplicit,
  onSubmit,
  onClose,
}) => (
  <div
    data-html2canvas-ignore="true"
    onClick={onClose}
    className="absolute inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
  >
    <form
      onSubmit={onSubmit}
      onClick={(e) => e.stopPropagation()}
      className="w-full max-w-[330px] rounded-2xl border p-4 space-y-3 shadow-2xl bg-[#242424] border-white/10 text-white"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold">
          {mode === 'add'
            ? isId
              ? 'Tambahkan Lagu'
              : 'Add Song'
            : isId
            ? 'Edit Informasi Lagu'
            : 'Edit Song Info'}
        </h3>
        <button
          type="button"
          onClick={onClose}
          className="p-1 cursor-pointer text-[#B3B3B3] hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex items-center gap-3">
        <label className="w-14 h-14 rounded-none border overflow-hidden flex items-center justify-center cursor-pointer shrink-0 relative group bg-[#121212] border-white/15">
          {draftSongCover ? (
            <img src={draftSongCover} alt="" className="w-full h-full object-cover" />
          ) : (
            <Upload className="w-5 h-5 text-[#B3B3B3]" />
          )}
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              if (file) {
                const url = await readImageFileAsDataUrl(file);
                onChangeCover(url);
              }
            }}
          />
        </label>
        <div className="flex-1 min-w-0 space-y-1.5">
          <input
            type="text"
            value={draftSongTitle}
            onChange={(e) => onChangeTitle(e.target.value)}
            placeholder={isId ? 'Judul lagu...' : 'Song title...'}
            className="w-full text-xs rounded-lg border px-2.5 py-1.5 focus:outline-none focus:border-[#1ED760] bg-[#121212] border-white/15 text-white"
          />
          <input
            type="text"
            value={draftSongArtist}
            onChange={(e) => onChangeArtist(e.target.value)}
            placeholder={isId ? 'Nama artis...' : 'Artist name...'}
            className="w-full text-xs rounded-lg border px-2.5 py-1.5 focus:outline-none focus:border-[#1ED760] bg-[#121212] border-white/15 text-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 items-center">
        <div>
          <label className="text-[10px] block mb-0.5 text-[#B3B3B3]">
            {isId ? 'Durasi' : 'Duration'}
          </label>
          <input
            type="text"
            value={draftSongDuration}
            onChange={(e) => onChangeDuration(e.target.value)}
            placeholder="3:42"
            className="w-full text-xs rounded-lg border px-2.5 py-1.5 focus:outline-none focus:border-[#1ED760] bg-[#121212] border-white/15 text-white"
          />
        </div>
        <label className="flex items-center gap-1.5 text-xs pt-4 cursor-pointer">
          <input
            type="checkbox"
            checked={draftSongLyrics}
            onChange={(e) => onChangeLyrics(e.target.checked)}
            className="accent-[#1ED760]"
          />
          <span>LYRICS</span>
        </label>
        <label className="flex items-center gap-1.5 text-xs pt-4 cursor-pointer">
          <input
            type="checkbox"
            checked={draftSongExplicit}
            onChange={(e) => onChangeExplicit(e.target.checked)}
            className="accent-[#1ED760]"
          />
          <span>Explicit (E)</span>
        </label>
      </div>

      <div className="flex justify-end gap-2 pt-1">
        <button
          type="button"
          onClick={onClose}
          className="px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer text-[#B3B3B3] hover:text-white"
        >
          {isId ? 'Batal' : 'Cancel'}
        </button>
        <button
          type="submit"
          className="px-4 py-1.5 rounded-full bg-[#1ED760] text-black text-xs font-bold cursor-pointer"
        >
          {isId ? 'Simpan' : 'Save'}
        </button>
      </div>
    </form>
  </div>
);
