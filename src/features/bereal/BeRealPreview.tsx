import React from 'react';
import { DEFAULT_AVATAR } from '../../data/defaultTemplates';
import { BeRealData } from './BeRealForm';
import { InlineEditableText } from '../../components/InlinePreviewControls';
import { MoreHorizontal, SmilePlus, MessageCircle } from 'lucide-react';

interface Props {
  data: BeRealData;
  previewRef?: React.RefObject<HTMLDivElement | null>;
  onChange?: (updated: BeRealData) => void;
}

export const BeRealPreview: React.FC<Props> = ({ data, previewRef, onChange }) => {
  return (
    <div
      ref={previewRef}
      id="export-bereal"
      className="w-[380px] min-w-[380px] max-w-[380px] mx-auto bg-black text-white font-sans select-none overflow-hidden pb-4"
      style={{ borderRadius: 'var(--preview-corner-radius, 0px)' }}
    >
      {/* Top BeReal Header */}
      <div className="px-4 py-3 text-center font-extrabold text-[18px] tracking-tight">BeReal.</div>

      {/* Author Row */}
      <div className="px-4 pb-2.5 flex items-center justify-between">
        <div className="flex items-center gap-2.5 min-w-0">
          <img src={data?.avatar || DEFAULT_AVATAR} alt="" className="w-8 h-8 rounded-full object-cover shrink-0" />
          <div className="min-w-0 leading-tight">
            <div className="text-[13px] font-bold truncate">
              <InlineEditableText
                value={data?.username || 'alex_au'}
                onChange={onChange ? (v) => onChange({ ...data, username: v }) : undefined}
              />
            </div>
            <div className="text-[11px] text-neutral-400 truncate">
              <InlineEditableText
                value={data?.location || 'Jakarta'}
                onChange={onChange ? (v) => onChange({ ...data, location: v }) : undefined}
              />{' '}
              •{' '}
              <InlineEditableText
                value={data?.timeAgo || '2m late'}
                onChange={onChange ? (v) => onChange({ ...data, timeAgo: v }) : undefined}
              />
            </div>
          </div>
        </div>
        <MoreHorizontal className="w-5 h-5 text-neutral-400" />
      </div>

      {/* Dual Camera Card */}
      <div className="relative mx-2 rounded-2xl overflow-hidden aspect-[3/4] bg-neutral-900">
        {data?.backCameraImage ? (
          <img src={data.backCameraImage} alt="Back camera" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xs text-neutral-500">Upload Back Camera</div>
        )}

        {/* Front Camera PiP */}
        <div className="absolute top-3 left-3 w-28 h-36 rounded-2xl overflow-hidden border-2 border-black shadow-2xl bg-neutral-800">
          {data?.frontCameraImage ? (
            <img src={data.frontCameraImage} alt="Front camera" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[10px] text-neutral-400 text-center px-1">Front Camera</div>
          )}
        </div>

        {/* Bottom-right actions */}
        <div className="absolute bottom-3 right-3 flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center">
            <MessageCircle className="w-5 h-5" />
          </div>
          <div className="w-9 h-9 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center">
            <SmilePlus className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Caption */}
      <div className="px-4 pt-2.5 text-[13px] text-neutral-200">
        <InlineEditableText
          value={data?.caption || ''}
          placeholder="Add a caption..."
          onChange={onChange ? (v) => onChange({ ...data, caption: v }) : undefined}
        />
      </div>
    </div>
  );
};
