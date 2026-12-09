import React, { useId, useRef } from 'react';
import type { WhatsAppVideoCallData, WhatsAppVideoCallPipPosition } from './WhatsAppVideoCallForm';
import { useLanguage } from '../../../../context/LanguageContext';
import { InlineEditableText, triggerImageFilePicker } from '../../../../components/InlinePreviewControls';
import { VideoCallPipBox } from './VideoCallPipBox';
import { VideoCallBottomDock } from './VideoCallBottomDock';

interface Props {
  data: WhatsAppVideoCallData;
  previewRef?: React.RefObject<HTMLDivElement | null>;
  onChange?: (updated: WhatsAppVideoCallData) => void;
}

const stopCanvasPan = (e: React.SyntheticEvent) => {
  e.stopPropagation();
};

export const WhatsAppVideoCallPreview: React.FC<Props> = ({
  data,
  previewRef,
  onChange,
}) => {
  const { language } = useLanguage();
  const isId = language === 'id';

  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const flipMaskId = `wa-vc-flip-${uid}`;
  const camMaskId = `wa-vc-cam-${uid}`;
  const micMaskId = `wa-vc-mic-${uid}`;

  const safeData = (data || {}) as WhatsAppVideoCallData;
  const mainVideoUrl = safeData.mainVideoUrl || safeData.remoteVideoImage || '';
  const {
    callerName = '',
    durationOrStatus = '',
    pipPosition = 'bottom-right',
    pipCustomX,
    pipCustomY,
    aspectRatio = '9:16',
    showWatermark = false,
    watermarkText = '',
    theme = 'dark',
  } = safeData;
  const isDark = theme !== 'light';

  const frameRef = useRef<HTMLDivElement | null>(null);
  const pipRef = useRef<HTMLDivElement | null>(null);
  const dragStateRef = useRef<{
    active: boolean;
    offsetX: number;
    offsetY: number;
    startX: number;
    startY: number;
    moved: boolean;
  }>({ active: false, offsetX: 0, offsetY: 0, startX: 0, startY: 0, moved: false });

  const setMergedFrameRef = (el: HTMLDivElement | null) => {
    frameRef.current = el;
    if (previewRef) {
      (previewRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
    }
  };

  const getAspectClass = () => {
    switch (aspectRatio) {
      case '1:1':
        return 'aspect-square';
      case '4:5':
        return 'aspect-[4/5]';
      case '9:16':
      default:
        return 'aspect-[9/16]';
    }
  };

  const handlePipPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    if (!onChange || !frameRef.current || !pipRef.current) return;
    const pipRect = pipRef.current.getBoundingClientRect();
    dragStateRef.current = {
      active: true,
      offsetX: e.clientX - pipRect.left,
      offsetY: e.clientY - pipRect.top,
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
    };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}
  };

  const handlePipPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active || !onChange || !frameRef.current || !pipRef.current) return;
    e.stopPropagation();

    const dist = Math.hypot(
      e.clientX - dragStateRef.current.startX,
      e.clientY - dragStateRef.current.startY
    );
    if (!dragStateRef.current.moved && dist < 4) {
      return;
    }
    dragStateRef.current.moved = true;

    const frameRect = frameRef.current.getBoundingClientRect();
    if (!frameRect.width || !frameRect.height) return;

    const scaleX = frameRect.width / frameRef.current.offsetWidth || 1;
    const scaleY = frameRect.height / frameRef.current.offsetHeight || 1;

    const frameW = frameRef.current.offsetWidth;
    const frameH = frameRef.current.offsetHeight;
    const pipW = pipRef.current.offsetWidth;
    const pipH = pipRef.current.offsetHeight;
    const dockReservedBottom = 98;

    const rawLeftPx = (e.clientX - frameRect.left - dragStateRef.current.offsetX) / scaleX;
    const rawTopPx = (e.clientY - frameRect.top - dragStateRef.current.offsetY) / scaleY;

    const maxLeftPx = Math.max(0, frameW - pipW);
    const maxTopPx = Math.max(0, frameH - dockReservedBottom - pipH);

    const clampedLeftPx = Math.min(maxLeftPx, Math.max(0, rawLeftPx));
    const clampedTopPx = Math.min(maxTopPx, Math.max(0, rawTopPx));

    const pctX = Math.round((clampedLeftPx / frameW) * 1000) / 10;
    const pctY = Math.round((clampedTopPx / frameH) * 1000) / 10;

    onChange({
      ...safeData,
      pipPosition: 'custom',
      pipCustomX: pctX,
      pipCustomY: pctY,
    });
  };

  const handlePipPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    e.stopPropagation();
    const wasMoved = dragStateRef.current.moved;
    dragStateRef.current.active = false;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {}
    if (!wasMoved && onChange) {
      triggerImageFilePicker((url) => onChange({ ...safeData, selfVideoUrl: url, selfVideoImage: url }));
    }
  };

  const resolvedPos: WhatsAppVideoCallPipPosition = pipPosition || 'bottom-right';

  const getPipLayout = (): {
    style: React.CSSProperties;
    roundedClass: string;
    buttonsOnLeft: boolean;
  } => {
    if (resolvedPos === 'custom' && typeof pipCustomX === 'number' && typeof pipCustomY === 'number') {
      const nearLeft = pipCustomX <= 2;
      const nearRight = pipCustomX >= 48;
      return {
        style: {
          left: `${pipCustomX}%`,
          top: `${pipCustomY}%`,
        },
        roundedClass: nearLeft
          ? 'rounded-r-[18px]'
          : nearRight
            ? 'rounded-l-[18px]'
            : 'rounded-[18px]',
        buttonsOnLeft: nearLeft,
      };
    }

    switch (resolvedPos) {
      case 'bottom-left':
        return {
          style: { left: '0px', bottom: '98px' },
          roundedClass: 'rounded-r-[18px]',
          buttonsOnLeft: true,
        };
      case 'top-left':
        return {
          style: { left: '0px', top: '14px' },
          roundedClass: 'rounded-r-[18px]',
          buttonsOnLeft: true,
        };
      case 'top-center':
        return {
          style: { left: '50%', top: '14px', transform: 'translateX(-50%)' },
          roundedClass: 'rounded-[18px]',
          buttonsOnLeft: false,
        };
      case 'top-right':
        return {
          style: { right: '0px', top: '14px' },
          roundedClass: 'rounded-l-[18px]',
          buttonsOnLeft: false,
        };
      case 'bottom-right':
      default:
        return {
          style: { right: '0px', bottom: '98px' },
          roundedClass: 'rounded-l-[18px]',
          buttonsOnLeft: false,
        };
    }
  };

  const pipLayout = getPipLayout();

  return (
    <div
      ref={setMergedFrameRef}
      id="export-wa-video-call"
      data-no-swipe="true"
      style={{
        borderRadius: 'var(--preview-corner-radius, 0px)',
      }}
      className={`relative w-[390px] min-w-[390px] max-w-[390px] mx-auto overflow-hidden border-0 outline-none shadow-2xl select-none font-sans shrink-0 ${
        isDark ? 'bg-[#1D1D1F] text-white' : 'bg-[#F0F2F5] text-slate-900'
      } ${getAspectClass()}`}
    >
      {/* 1. FULLSCREEN MAIN VIDEO LAYER */}
      <div
        onPointerDown={onChange ? stopCanvasPan : undefined}
        onMouseDown={onChange ? stopCanvasPan : undefined}
        onClick={(e) => {
          if (!onChange) return;
          e.stopPropagation();
          triggerImageFilePicker((url) => onChange({ ...safeData, mainVideoUrl: url, remoteVideoImage: url }));
        }}
        title={onChange ? (isId ? 'Klik untuk upload video/foto utama' : 'Click to upload main video photo') : undefined}
        className={`no-drag absolute inset-0 w-full h-full flex items-center justify-center ${
          isDark
            ? 'bg-gradient-to-b from-[#232326] to-[#171719]'
            : 'bg-gradient-to-b from-[#F5F7F9] to-[#E9EDF0]'
        } ${onChange ? 'cursor-pointer' : ''}`}
      >
        {mainVideoUrl && mainVideoUrl.trim() !== '' ? (
          <img
            src={mainVideoUrl.trim()}
            alt={isId ? 'Video Lawan Bicara' : 'Main Video'}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover pointer-events-none"
          />
        ) : (
          <div className={`flex flex-col items-center justify-center gap-2 px-6 text-center pb-16 pointer-events-none ${isDark ? 'text-white/25' : 'text-slate-400'}`}>
            <svg className="w-10 h-10 opacity-70" viewBox="0 0 24 24" fill="currentColor">
              <rect x="2.5" y="6.2" width="13.5" height="11.6" rx="2.8" />
              <path d="M16.9 9.5L20.6 7.1C21.3 6.6 22.2 7.1 22.2 8V16C22.2 16.9 21.3 17.4 20.6 16.9L16.9 14.5V9.5Z" />
            </svg>
            <span className="text-xs font-medium tracking-wide">
              {isId ? 'Video Utama (Lawan Bicara)' : 'Main Video Feed'}
            </span>
          </div>
        )}
      </div>

      {/* Optional Caller Name / Duration Header when typed */}
      {(callerName.trim() !== '' || durationOrStatus.trim() !== '') && (
        <div className="relative z-20 px-4 pt-4 text-center pointer-events-auto">
          {callerName.trim() !== '' && (
            <div className="text-[18px] font-bold drop-shadow-md">
              <InlineEditableText
                value={callerName}
                placeholder="Contact name"
                onChange={onChange ? (v) => onChange({ ...safeData, callerName: v }) : undefined}
              />
            </div>
          )}
          {durationOrStatus.trim() !== '' && (
            <div className="text-xs opacity-85 drop-shadow-md">
              <InlineEditableText
                value={durationOrStatus}
                placeholder="04:21"
                onChange={onChange ? (v) => onChange({ ...safeData, durationOrStatus: v }) : undefined}
              />
            </div>
          )}
        </div>
      )}

      {/* 2. FLOATING SMALL SELF-VIEW BOX */}
      <VideoCallPipBox
        data={safeData}
        isDark={isDark}
        isId={isId}
        pipRef={pipRef}
        pipLayout={pipLayout}
        camMaskId={camMaskId}
        flipMaskId={flipMaskId}
        handlePipPointerDown={handlePipPointerDown}
        handlePipPointerMove={handlePipPointerMove}
        handlePipPointerUp={handlePipPointerUp}
        stopCanvasPan={stopCanvasPan}
        onChange={onChange}
      />

      {/* 3. BOTTOM CONTROL DOCK BAR */}
      <VideoCallBottomDock
        data={safeData}
        isDark={isDark}
        isId={isId}
        camMaskId={camMaskId}
        micMaskId={micMaskId}
        stopCanvasPan={stopCanvasPan}
        onChange={onChange}
      />

      {/* Optional Watermark */}
      {showWatermark && watermarkText && (
        <div className="absolute top-3 left-0 right-0 text-center pointer-events-none z-30">
          <span className={`text-[11px] font-medium tracking-wider ${isDark ? 'text-white/40' : 'text-slate-900/40'}`}>
            {watermarkText}
          </span>
        </div>
      )}
    </div>
  );
};
