import React, { useEffect, useRef, useState } from 'react';
import { DEFAULT_AVATAR } from '../../../../data/defaultTemplates';
import { InstagramReelsData } from './InstagramReelsForm';
import { InlineEditableText, stopCanvasDrag } from '../../../../components/InlinePreviewControls';
import { Camera, Heart, MessageCircle, Send, MoreVertical, Disc, Volume2, VolumeX } from 'lucide-react';

interface Props {
  data: InstagramReelsData;
  previewRef?: React.RefObject<HTMLDivElement | null>;
  onChange?: (updated: InstagramReelsData) => void;
}

export const InstagramReelsPreview: React.FC<Props> = ({ data, previewRef, onChange }) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlayingLocal, setIsPlayingLocal] = useState(false);

  const updateField = <K extends keyof InstagramReelsData>(key: K, value: InstagramReelsData[K]) => {
    if (onChange) onChange({ ...data, [key]: value });
  };

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    if (!data?.audioUrl) {
      el.pause();
      setIsPlayingLocal(false);
      return;
    }
    if (data.isAudioPlaying) {
      el.play()
        .then(() => setIsPlayingLocal(true))
        .catch(() => setIsPlayingLocal(false));
    } else {
      el.pause();
      setIsPlayingLocal(false);
    }
  }, [data?.audioUrl, data?.isAudioPlaying]);

  const handleToggleAudio = (e: React.MouseEvent) => {
    e.stopPropagation();
    const el = audioRef.current;
    if (data?.audioUrl && el) {
      if (isPlayingLocal) {
        el.pause();
        setIsPlayingLocal(false);
        if (onChange) updateField('isAudioPlaying', false);
      } else {
        el.play()
          .then(() => {
            setIsPlayingLocal(true);
            if (onChange) updateField('isAudioPlaying', true);
          })
          .catch(() => {});
      }
    } else {
      const next = !isPlayingLocal;
      setIsPlayingLocal(next);
      if (onChange) updateField('isAudioPlaying', next);
    }
  };

  const isLightEmpty = data?.theme === 'light' && !data?.videoImage;
  const hasLikes = Boolean(data?.likesCount && data.likesCount.trim() !== '');
  const hasComments = Boolean(data?.commentsCount && data.commentsCount.trim() !== '');
  const hasShares = Boolean(data?.sharesCount && data.sharesCount.trim() !== '');
  const discActive = Boolean(isPlayingLocal || data?.isAudioPlaying);
  const discCover = data?.audioCover || data?.avatar;

  return (
    <div
      ref={previewRef}
      id="export-ig-reels"
      className={`relative w-[360px] min-w-[360px] max-w-[360px] h-[640px] mx-auto font-sans select-none overflow-hidden flex flex-col justify-between ${
        isLightEmpty ? 'bg-slate-100 text-slate-900' : 'bg-black text-white'
      }`}
      style={{ borderRadius: 'var(--preview-corner-radius, 0px)' }}
    >
      {data?.audioUrl && <audio ref={audioRef} src={data.audioUrl} loop preload="auto" />}

      {data?.videoImage && (
        <img src={data.videoImage} alt="Reel" className="absolute inset-0 w-full h-full object-cover" />
      )}
      <div
        className={`absolute inset-0 pointer-events-none ${
          isLightEmpty
            ? 'bg-gradient-to-b from-white/30 via-transparent to-black/10'
            : 'bg-gradient-to-b from-black/35 via-transparent to-black/75'
        }`}
      />

      {/* Top Bar */}
      <div className="relative z-10 px-4 pt-4 flex items-center justify-between">
        <span className="text-[19px] font-bold">Reels</span>
        <div className="flex items-center gap-3">
          {data?.audioUrl && (
            <button
              type="button"
              onPointerDown={stopCanvasDrag}
              onClick={handleToggleAudio}
              className="no-drag p-1.5 rounded-full bg-black/35 text-white backdrop-blur-xs cursor-pointer hover:bg-black/50 transition-colors"
              title={discActive ? 'Pause audio' : 'Play audio'}
            >
              {discActive ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          )}
          <Camera className="w-6 h-6" />
        </div>
      </div>

      {/* Bottom Overlay */}
      <div className="relative z-10 px-4 pb-5 flex items-end justify-between gap-3">
        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex items-center gap-2">
            <img
              src={data?.avatar || DEFAULT_AVATAR}
              alt=""
              className={`w-8 h-8 rounded-full object-cover border ${
                isLightEmpty ? 'border-slate-300' : 'border-white/40'
              }`}
            />
            <span className="text-[13.5px] font-bold truncate">
              <InlineEditableText
                value={data?.username || ''}
                placeholder="username"
                onChange={onChange ? (v) => updateField('username', v) : undefined}
              />
            </span>
            <button
              type="button"
              onClick={() => onChange && updateField('isFollowing', !data?.isFollowing)}
              className={`px-2.5 py-0.5 rounded-md border text-[11px] font-bold cursor-pointer ${
                isLightEmpty ? 'border-slate-400' : 'border-white/60'
              }`}
            >
              {data?.isFollowing ? 'Following' : 'Follow'}
            </button>
          </div>
          <div className="text-[13px] leading-snug">
            <InlineEditableText
              value={data?.caption || ''}
              placeholder="Write a reel caption..."
              multiline
              onChange={onChange ? (v) => updateField('caption', v) : undefined}
            />
          </div>
        </div>

        {/* Right Action Rail — numbers only shown when manually filled, audio disc player remains active without "Original Audio" text */}
        <div className="flex flex-col items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={() => onChange && updateField('isLiked', !data?.isLiked)}
            className="flex flex-col items-center gap-1 cursor-pointer"
          >
            <Heart className={`w-7 h-7 ${data?.isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
            {hasLikes && <span className="text-[11px] font-semibold">{data.likesCount}</span>}
          </button>
          <div className="flex flex-col items-center gap-1">
            <MessageCircle className="w-7 h-7" />
            {hasComments && <span className="text-[11px] font-semibold">{data.commentsCount}</span>}
          </div>
          <div className="flex flex-col items-center gap-1">
            <Send className="w-7 h-7" />
            {hasShares && <span className="text-[11px] font-semibold">{data.sharesCount}</span>}
          </div>
          <MoreVertical className="w-6 h-6" />
          <button
            type="button"
            onPointerDown={stopCanvasDrag}
            onClick={handleToggleAudio}
            title={discActive ? 'Pause audio' : 'Play audio'}
            className={`no-drag relative w-8 h-8 rounded-lg border-2 overflow-hidden bg-neutral-800 flex items-center justify-center cursor-pointer transition-transform active:scale-95 ${
              isLightEmpty ? 'border-slate-800 text-white' : 'border-white text-white'
            }`}
          >
            {discCover ? (
              <img
                src={discCover}
                alt="Audio player"
                className={`w-full h-full object-cover ${discActive ? 'animate-spin' : ''}`}
                style={discActive ? { animationDuration: '6s' } : undefined}
              />
            ) : (
              <Disc
                className={`w-4 h-4 ${discActive ? 'animate-spin' : ''}`}
                style={discActive ? { animationDuration: '4s' } : undefined}
              />
            )}
            {discActive && (
              <span className="absolute bottom-0.5 right-0.5 w-2 h-2 rounded-full bg-emerald-400 ring-1 ring-black/60" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
