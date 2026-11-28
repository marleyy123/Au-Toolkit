import React from 'react';
import { DEFAULT_AVATAR } from '../../../../data/defaultTemplates';
import { SpotifyPlaylistData } from './SpotifyPlaylistForm';
import { InlineEditableText } from '../../../../components/InlinePreviewControls';
import { ArrowLeft, Globe, PlusCircle, ArrowDownCircle, MoreVertical, Shuffle, Play, Disc } from 'lucide-react';

interface Props {
  data: SpotifyPlaylistData;
  previewRef?: React.RefObject<HTMLDivElement | null>;
  onChange?: (updated: SpotifyPlaylistData) => void;
}

export const SpotifyPlaylistPreview: React.FC<Props> = ({ data, previewRef, onChange }) => {
  const tracks = data?.tracks?.length
    ? data.tracks
    : [
        { id: '1', title: 'Midnight City', artist: 'M83', duration: '4:03' },
        { id: '2', title: 'After Hours', artist: 'The Weeknd', duration: '6:01' },
        { id: '3', title: 'Pink + White', artist: 'Frank Ocean', duration: '3:04' },
      ];

  return (
    <div
      ref={previewRef}
      id="export-spotify-playlist"
      className="w-[380px] min-w-[380px] max-w-[380px] mx-auto bg-gradient-to-b from-[#2f2340] via-[#121212] to-[#121212] text-white font-sans select-none overflow-hidden pb-5"
      style={{ borderRadius: 'var(--preview-corner-radius, 0px)' }}
    >
      {/* Top Back */}
      <div className="px-4 pt-4 pb-2 flex items-center justify-between">
        <ArrowLeft className="w-6 h-6" />
      </div>

      {/* Cover */}
      <div className="flex justify-center py-2">
        <div className="w-44 h-44 shadow-2xl rounded-md overflow-hidden bg-neutral-800 flex items-center justify-center">
          {data?.coverImage ? (
            <img src={data.coverImage} alt="Playlist cover" className="w-full h-full object-cover" />
          ) : (
            <Disc className="w-16 h-16 text-neutral-500" />
          )}
        </div>
      </div>

      {/* Playlist Meta */}
      <div className="px-4 pt-3 space-y-1.5">
        <h2 className="text-[22px] font-extrabold leading-tight">
          <InlineEditableText
            value={data?.title || 'Late Night Drive'}
            onChange={onChange ? (v) => onChange({ ...data, title: v }) : undefined}
          />
        </h2>
        <p className="text-xs text-neutral-300">
          <InlineEditableText
            value={data?.description || 'Songs for 2am thoughts...'}
            onChange={onChange ? (v) => onChange({ ...data, description: v }) : undefined}
          />
        </p>
        <div className="flex items-center gap-2 pt-1 text-xs font-bold">
          <img src={DEFAULT_AVATAR} alt="" className="w-5 h-5 rounded-full object-cover" />
          <span>
            <InlineEditableText
              value={data?.creatorName || 'alex_au'}
              onChange={onChange ? (v) => onChange({ ...data, creatorName: v }) : undefined}
            />
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] text-neutral-400">
          <Globe className="w-3.5 h-3.5" />
          <span>{data?.statsText || '14 saves • 1h 12m'}</span>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-4 text-neutral-300">
            <PlusCircle className="w-5 h-5" />
            <ArrowDownCircle className="w-5 h-5" />
            <MoreVertical className="w-5 h-5" />
          </div>
          <div className="flex items-center gap-4">
            <Shuffle className="w-5 h-5 text-[#1ed760]" />
            <div className="w-11 h-11 rounded-full bg-[#1ed760] text-black flex items-center justify-center shadow-lg">
              <Play className="w-5 h-5 fill-black ml-0.5" />
            </div>
          </div>
        </div>
      </div>

      {/* Track List */}
      <div className="px-4 pt-4 space-y-3">
        {tracks.map((tr, idx) => (
          <div key={tr.id || idx} className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded bg-neutral-800 flex items-center justify-center shrink-0 overflow-hidden">
                {tr.cover ? <img src={tr.cover} alt="" className="w-full h-full object-cover" /> : <Disc className="w-5 h-5 text-neutral-500" />}
              </div>
              <div className="min-w-0">
                <div className="text-[13.5px] font-semibold truncate">
                  <InlineEditableText
                    value={tr.title}
                    onChange={
                      onChange
                        ? (v) => {
                            const next = [...tracks];
                            next[idx] = { ...next[idx], title: v };
                            onChange({ ...data, tracks: next });
                          }
                        : undefined
                    }
                  />
                </div>
                <div className="text-[11.5px] text-neutral-400 truncate">{tr.artist}</div>
              </div>
            </div>
            <MoreVertical className="w-4 h-4 text-neutral-400 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
};
