import React, { useEffect, useId, useRef, useState } from 'react';
import { ArrowLeft, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  ChatAddBottomSheetProps as BaseChatAddBottomSheetProps,
  ChatAddItemType,
  ChatAddPayload,
  ChatAddPollOptionPayload,
  ChatAddSubMode,
  extractExtensionFromName,
  formatReadableFileSize,
} from './chat-add-sheet/ChatAddSheetTypes';
import { ChatAddTileGrid } from './chat-add-sheet/ChatAddTileGrid';
import {
  StickerSubView,
  SystemSubView,
  ViewOnceSubView,
} from './chat-add-sheet/StickerAndViewOnceSubViews';
import { ContactSubView, PollSubView } from './chat-add-sheet/PollAndContactSubViews';
import {
  DocumentSubView,
  LocationSubView,
} from './chat-add-sheet/DocumentAndLocationSubViews';

export type ChatAddBottomSheetProps = Omit<BaseChatAddBottomSheetProps, 'isOpen' | 'onAdd'> & {
  open?: boolean;
  isOpen?: boolean;
  onAdd?: (payload: ChatAddPayload) => void;
  onSelectAction?: (actionId: string) => void;
};

export type {
  ChatAddItemType,
  ChatAddPollOptionPayload,
  ChatAddPayload,
};

export const ChatAddBottomSheet: React.FC<ChatAddBottomSheetProps> = ({
  open,
  isOpen,
  onClose,
  onAdd: onAddProp,
  onSelectAction,
  onPickPhotoDirectly,
  theme = 'light',
  defaultSender = 'outgoing',
  leftLabel,
  rightLabel,
  enableWhatsAppExtras = false,
}) => {
  const effectiveOpen = isOpen ?? open ?? false;
  const onAdd = (payload: ChatAddPayload) => {
    if (onAddProp) {
      onAddProp(payload);
    } else if (onSelectAction) {
      onSelectAction(payload.type);
    }
  };

  const { isId } = useLanguage();
  const resolvedLeftLabel = leftLabel ?? (isId ? 'Kamu' : 'You');
  const resolvedRightLabel = rightLabel ?? (isId ? 'Aku' : 'Me');
  const uid = useId();
  const photoInputId = `${uid}-photo`;
  const stickerInputId = `${uid}-sticker`;
  const docFileInputId = `${uid}-doc`;
  const contactAvatarInputId = `${uid}-contact-avatar`;
  const locationAvatarInputId = `${uid}-location-avatar`;

  const [sender, setSender] = useState<'incoming' | 'outgoing'>(defaultSender);
  const [subMode, setSubMode] = useState<ChatAddSubMode>('grid');
  const [locationMode, setLocationMode] = useState<'pinned' | 'live'>('pinned');
  const [locationText, setLocationText] = useState('');
  const [locationAddress, setLocationAddress] = useState('');
  const [locationUntil, setLocationUntil] = useState('');
  const [locationAvatar, setLocationAvatar] = useState('');
  const [systemText, setSystemText] = useState(isId ? 'Hari ini' : 'Today');
  const [viewOnceMedia, setViewOnceMedia] = useState<'photo' | 'video'>('photo');
  const [docName, setDocName] = useState('Document.pdf');
  const [docSize, setDocSize] = useState('2.4 MB');
  const [docPages, setDocPages] = useState('');
  const [docCaption, setDocCaption] = useState('');

  const [pollQuestion, setPollQuestion] = useState('');
  const [pollAllowMultiple, setPollAllowMultiple] = useState(true);
  const [pollOptions, setPollOptions] = useState<ChatAddPollOptionPayload[]>([
    { id: 'opt-1', text: '', votes: 0, isVoted: false },
    { id: 'opt-2', text: '', votes: 0, isVoted: false },
  ]);

  const [contactNameInput, setContactNameInput] = useState('');
  const [contactPhoneInput, setContactPhoneInput] = useState('');
  const [contactAvatarInput, setContactAvatarInput] = useState('');
  const [contactTypeInput, setContactTypeInput] = useState<'registered' | 'unregistered'>('registered');

  const photoInputRef = useRef<HTMLInputElement>(null);
  const stickerInputRef = useRef<HTMLInputElement>(null);
  const docFileInputRef = useRef<HTMLInputElement>(null);
  const contactAvatarInputRef = useRef<HTMLInputElement>(null);
  const locationAvatarInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (effectiveOpen) {
      setSubMode('grid');
      setSender(defaultSender);
      setLocationMode('pinned');
      setLocationText('');
      setLocationAddress('');
      setLocationUntil('');
      setLocationAvatar('');
      setViewOnceMedia('photo');
      setDocCaption('');
      setPollQuestion('');
      setPollAllowMultiple(true);
      setPollOptions([
        { id: `opt-${Date.now()}-1`, text: '', votes: 0, isVoted: false },
        { id: `opt-${Date.now()}-2`, text: '', votes: 0, isVoted: false },
      ]);
      setContactNameInput('');
      setContactPhoneInput('');
      setContactAvatarInput('');
      setContactTypeInput('registered');
      setSystemText(isId ? 'Hari ini' : 'Today');
    }
  }, [effectiveOpen, defaultSender, isId]);

  useEffect(() => {
    if (!effectiveOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [effectiveOpen, onClose]);

  if (!effectiveOpen) return null;

  const isDark = theme === 'dark';

  const readFileAsDataUrl = (file: File, cb: (url: string) => void) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        cb(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const readFilesAsDataUrls = async (files: FileList | File[]): Promise<string[]> => {
    const list = Array.from(files);
    const results = await Promise.all(
      list.map(
        (file) =>
          new Promise<string>((resolve) => {
            const reader = new FileReader();
            reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '');
            reader.onerror = () => resolve('');
            reader.readAsDataURL(file);
          })
      )
    );
    return results.filter((u) => Boolean(u && u.trim() !== ''));
  };

  const handleTileClick = (id: ChatAddItemType) => {
    switch (id) {
      case 'photo':
        if (onPickPhotoDirectly) {
          onPickPhotoDirectly(sender);
          onClose();
        } else {
          photoInputRef.current?.click();
        }
        break;
      case 'sticker':
        setSubMode('sticker');
        break;
      case 'poll':
        setSubMode('poll');
        break;
      case 'contact':
        setSubMode('contact');
        break;
      case 'voice_note':
        onAdd({ type: 'voice_note', sender, voiceDuration: '0:12' });
        onClose();
        break;
      case 'call':
        onAdd({ type: 'call', sender, text: isId ? 'Panggilan suara' : 'Voice call' });
        onClose();
        break;
      case 'video_call':
        onAdd({ type: 'video_call', sender, text: isId ? 'Panggilan video' : 'Video call' });
        onClose();
        break;
      case 'missed_call':
        onAdd({ type: 'missed_call', sender, text: isId ? 'Panggilan suara tak terjawab' : 'Missed voice call' });
        onClose();
        break;
      case 'missed_video_call':
        onAdd({ type: 'missed_video_call', sender, text: isId ? 'Panggilan video tak terjawab' : 'Missed video call' });
        onClose();
        break;
      case 'deleted':
        onAdd({ type: 'deleted', sender, text: isId ? 'Pesan ini telah dihapus' : 'This message was deleted' });
        onClose();
        break;
      case 'view_once':
        setSubMode('view_once');
        break;
      case 'document':
        setSubMode('document');
        break;
      case 'location':
        setSubMode('location');
        break;
      case 'typing':
        onAdd({ type: 'typing', sender: 'incoming' });
        onClose();
        break;
      case 'system':
        setSubMode('system');
        break;
    }
  };

  const inputSurfaceClass = isDark
    ? 'bg-white/8 border-white/15 text-white placeholder:text-white/40'
    : 'bg-slate-50 border-slate-200 text-slate-900 placeholder:text-slate-400';

  const headerTitle =
    subMode === 'grid'
      ? (isId ? 'Tambah' : 'Add')
      : subMode === 'sticker'
        ? (isId ? 'Tambah Stiker' : 'Add Sticker')
        : subMode === 'poll'
          ? (isId ? 'Buat Polling' : 'Create Poll')
          : subMode === 'contact'
            ? (isId ? 'Bagikan Kontak' : 'Share Contact')
            : subMode === 'location'
              ? (isId ? 'Tambah Lokasi' : 'Add Location')
              : subMode === 'system'
                ? (isId ? 'Sistem / Tanggal' : 'System / Date')
                : subMode === 'document'
                  ? (isId ? 'Kirim Dokumen' : 'Send Document')
                  : (isId ? 'Sekali Lihat' : 'View Once');

  return (
    <>
      <input
        id={photoInputId}
        ref={photoInputRef}
        type="file"
        accept="image/*"
        multiple
        className="sr-only"
        onClick={(e) => e.stopPropagation()}
        onChange={async (e) => {
          const files = e.target.files;
          if (!files || files.length === 0) return;
          const urls = await readFilesAsDataUrls(files);
          e.target.value = '';
          if (urls.length === 0) return;
          onAdd({
            type: 'photo',
            sender,
            imageUrl: urls[0],
            imageUrls: urls,
          });
          onClose();
        }}
      />
      <input
        id={stickerInputId}
        ref={stickerInputRef}
        type="file"
        accept="image/*"
        className="sr-only"
        onClick={(e) => e.stopPropagation()}
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = '';
          if (!file) return;
          readFileAsDataUrl(file, (url) => {
            onAdd({ type: 'sticker', sender, stickerUrl: url });
            onClose();
          });
        }}
      />
      <input
        id={contactAvatarInputId}
        ref={contactAvatarInputRef}
        type="file"
        accept="image/*"
        className="sr-only"
        onClick={(e) => e.stopPropagation()}
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = '';
          if (!file) return;
          readFileAsDataUrl(file, (url) => {
            setContactAvatarInput(url);
          });
        }}
      />
      <input
        id={locationAvatarInputId}
        ref={locationAvatarInputRef}
        type="file"
        accept="image/*"
        className="sr-only"
        onClick={(e) => e.stopPropagation()}
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = '';
          if (!file) return;
          readFileAsDataUrl(file, (url) => {
            setLocationAvatar(url);
          });
        }}
      />
      <input
        id={docFileInputId}
        ref={docFileInputRef}
        type="file"
        className="sr-only"
        onClick={(e) => e.stopPropagation()}
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = '';
          if (!file) return;
          const cleanName = file.name || 'Document.pdf';
          const cleanSize = formatReadableFileSize(file.size);
          const cleanExt = extractExtensionFromName(cleanName);
          onAdd({
            type: 'document',
            sender,
            fileName: cleanName,
            fileSize: cleanSize,
            filePageCount: docPages.trim() || undefined,
            fileExtension: cleanExt,
            text: docCaption.trim() || undefined,
          });
          onClose();
        }}
      />

      <div
        data-html2canvas-ignore="true"
        data-export-ignore="true"
        onPointerDown={(e) => e.stopPropagation()}
        onMouseDown={(e) => e.stopPropagation()}
        onClick={(e) => {
          e.stopPropagation();
          if (e.target === e.currentTarget) {
            onClose();
          }
        }}
        className="no-drag absolute inset-0 z-55 flex flex-col justify-end bg-black/25 backdrop-blur-[1px] select-none print:hidden"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className={`mx-1.5 mb-1.5 rounded-[22px] shadow-2xl border overflow-hidden transition-all ${
            isDark
              ? 'bg-[#1c1c1e] border-white/12 text-white'
              : 'bg-white border-black/8 text-slate-900'
          }`}
        >
          <div className="flex justify-center pt-2 pb-1">
            <div className={`w-9 h-1 rounded-full ${isDark ? 'bg-white/25' : 'bg-slate-300'}`} />
          </div>

          <div className="px-3.5 pb-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {subMode !== 'grid' && (
                <button
                  type="button"
                  onClick={() => setSubMode('grid')}
                  className={`w-6 h-6 rounded-full flex items-center justify-center cursor-pointer ${
                    isDark ? 'hover:bg-white/10 text-white' : 'hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
              )}
              <span className="text-[14.5px] font-bold tracking-tight">{headerTitle}</span>
            </div>

            <div
              className={`flex items-center p-0.5 rounded-full text-[10px] font-semibold ${
                isDark ? 'bg-white/10' : 'bg-slate-100'
              }`}
            >
              <button
                type="button"
                onClick={() => setSender('incoming')}
                className={`px-2.5 py-0.5 rounded-full cursor-pointer transition-all ${
                  sender === 'incoming'
                    ? 'bg-purple-600 text-white shadow-xs'
                    : isDark
                      ? 'text-white/65 hover:text-white'
                      : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {resolvedLeftLabel}
              </button>
              <button
                type="button"
                onClick={() => setSender('outgoing')}
                className={`px-2.5 py-0.5 rounded-full cursor-pointer transition-all ${
                  sender === 'outgoing'
                    ? 'bg-purple-600 text-white shadow-xs'
                    : isDark
                      ? 'text-white/65 hover:text-white'
                      : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {resolvedRightLabel}
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className={`w-7 h-7 rounded-full flex items-center justify-center cursor-pointer transition-colors ${
                isDark
                  ? 'bg-white/10 hover:bg-white/20 text-white/80'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
              }`}
              title={isId ? 'Tutup' : 'Close'}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {subMode === 'grid' && (
            <ChatAddTileGrid
              isId={isId}
              isDark={isDark}
              enableWhatsAppExtras={enableWhatsAppExtras}
              hasDirectPhotoPicker={Boolean(onPickPhotoDirectly)}
              photoInputId={photoInputId}
              onTileClick={handleTileClick}
            />
          )}

          {subMode === 'sticker' && (
            <StickerSubView
              isId={isId}
              isDark={isDark}
              sender={sender}
              stickerInputId={stickerInputId}
              onAdd={onAdd}
              onClose={onClose}
            />
          )}

          {subMode === 'view_once' && (
            <ViewOnceSubView
              isId={isId}
              isDark={isDark}
              sender={sender}
              viewOnceMedia={viewOnceMedia}
              setViewOnceMedia={setViewOnceMedia}
              onAdd={onAdd}
              onClose={onClose}
            />
          )}

          {subMode === 'poll' && (
            <PollSubView
              isId={isId}
              isDark={isDark}
              sender={sender}
              inputSurfaceClass={inputSurfaceClass}
              pollQuestion={pollQuestion}
              setPollQuestion={setPollQuestion}
              pollAllowMultiple={pollAllowMultiple}
              setPollAllowMultiple={setPollAllowMultiple}
              pollOptions={pollOptions}
              setPollOptions={setPollOptions}
              onAdd={onAdd}
              onClose={onClose}
            />
          )}

          {subMode === 'contact' && (
            <ContactSubView
              isId={isId}
              isDark={isDark}
              sender={sender}
              inputSurfaceClass={inputSurfaceClass}
              contactAvatarInputId={contactAvatarInputId}
              contactNameInput={contactNameInput}
              setContactNameInput={setContactNameInput}
              contactPhoneInput={contactPhoneInput}
              setContactPhoneInput={setContactPhoneInput}
              contactAvatarInput={contactAvatarInput}
              setContactAvatarInput={setContactAvatarInput}
              contactTypeInput={contactTypeInput}
              setContactTypeInput={setContactTypeInput}
              onAdd={onAdd}
              onClose={onClose}
            />
          )}

          {subMode === 'document' && (
            <DocumentSubView
              isId={isId}
              isDark={isDark}
              sender={sender}
              inputSurfaceClass={inputSurfaceClass}
              docFileInputId={docFileInputId}
              docName={docName}
              setDocName={setDocName}
              docSize={docSize}
              setDocSize={setDocSize}
              docPages={docPages}
              setDocPages={setDocPages}
              docCaption={docCaption}
              setDocCaption={setDocCaption}
              onAdd={onAdd}
              onClose={onClose}
            />
          )}

          {subMode === 'location' && (
            <LocationSubView
              isId={isId}
              isDark={isDark}
              sender={sender}
              enableWhatsAppExtras={enableWhatsAppExtras}
              inputSurfaceClass={inputSurfaceClass}
              locationAvatarInputId={locationAvatarInputId}
              locationMode={locationMode}
              setLocationMode={setLocationMode}
              locationText={locationText}
              setLocationText={setLocationText}
              locationAddress={locationAddress}
              setLocationAddress={setLocationAddress}
              locationUntil={locationUntil}
              setLocationUntil={setLocationUntil}
              locationAvatar={locationAvatar}
              onAdd={onAdd}
              onClose={onClose}
            />
          )}

          {subMode === 'system' && (
            <SystemSubView
              isId={isId}
              isDark={isDark}
              inputSurfaceClass={inputSurfaceClass}
              systemText={systemText}
              setSystemText={setSystemText}
              onAdd={onAdd}
              onClose={onClose}
            />
          )}
        </div>
      </div>
    </>
  );
};
