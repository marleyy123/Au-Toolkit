import React from 'react';
import { Check, MapPin, Upload } from 'lucide-react';
import { ChatAddPayload, extractExtensionFromName } from './ChatAddSheetTypes';

interface DocumentSubViewProps {
  isId: boolean;
  isDark: boolean;
  sender: 'incoming' | 'outgoing';
  inputSurfaceClass: string;
  docFileInputId: string;
  docName: string;
  setDocName: (val: string) => void;
  docSize: string;
  setDocSize: (val: string) => void;
  docPages: string;
  setDocPages: (val: string) => void;
  docCaption: string;
  setDocCaption: (val: string) => void;
  onAdd: (payload: ChatAddPayload) => void;
  onClose: () => void;
}

export const DocumentSubView: React.FC<DocumentSubViewProps> = ({
  isId,
  isDark,
  sender,
  inputSurfaceClass,
  docFileInputId,
  docName,
  setDocName,
  docSize,
  setDocSize,
  docPages,
  setDocPages,
  docCaption,
  setDocCaption,
  onAdd,
  onClose,
}) => (
  <div className="px-3.5 pb-3.5 pt-1 flex flex-col gap-2">
    <input
      type="text"
      autoFocus
      value={docName}
      onChange={(e) => setDocName(e.target.value)}
      placeholder={isId ? 'Nama file (mis. Proposal.pdf)' : 'File name (e.g. Proposal.pdf)'}
      className={`w-full rounded-xl px-3 py-1.5 text-[12px] border outline-none ${inputSurfaceClass}`}
    />
    <div className="grid grid-cols-2 gap-2">
      <input
        type="text"
        value={docSize}
        onChange={(e) => setDocSize(e.target.value)}
        placeholder={isId ? 'Ukuran (mis. 2.4 MB)' : 'Size (e.g. 2.4 MB)'}
        className={`w-full rounded-xl px-3 py-1.5 text-[12px] border outline-none ${inputSurfaceClass}`}
      />
      <input
        type="text"
        value={docPages}
        onChange={(e) => setDocPages(e.target.value)}
        placeholder={isId ? 'Halaman (ops, mis. 12 hal)' : 'Pages (opt, e.g. 12 pages)'}
        className={`w-full rounded-xl px-3 py-1.5 text-[12px] border outline-none ${inputSurfaceClass}`}
      />
    </div>
    <input
      type="text"
      value={docCaption}
      onChange={(e) => setDocCaption(e.target.value)}
      placeholder={isId ? 'Keterangan opsional...' : 'Optional caption...'}
      className={`w-full rounded-xl px-3 py-1.5 text-[12px] border outline-none ${inputSurfaceClass}`}
    />
    <div className="flex gap-2">
      <label
        htmlFor={docFileInputId}
        className={`px-3 py-2 rounded-xl text-[11.5px] font-semibold flex items-center gap-1.5 cursor-pointer ${
          isDark ? 'bg-white/12 hover:bg-white/20 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
        }`}
        title={isId ? 'Pilih file dari perangkat' : 'Pick file from device'}
      >
        <Upload className="w-3.5 h-3.5" />
        <span>{isId ? 'Pilih File' : 'Pick File'}</span>
      </label>
      <button
        type="button"
        onClick={() => {
          const cleanName = docName.trim() || 'Document.pdf';
          onAdd({
            type: 'document',
            sender,
            fileName: cleanName,
            fileSize: docSize.trim() || '1.2 MB',
            filePageCount: docPages.trim() || undefined,
            fileExtension: extractExtensionFromName(cleanName),
            text: docCaption.trim() || undefined,
          });
          onClose();
        }}
        className="flex-1 py-2 rounded-xl bg-[#6366F1] hover:brightness-110 text-white text-[12px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
      >
        <Check className="w-3.5 h-3.5" />
        <span>{isId ? 'Kirim Dokumen' : 'Send Document'}</span>
      </button>
    </div>
  </div>
);

interface LocationSubViewProps {
  isId: boolean;
  isDark: boolean;
  sender: 'incoming' | 'outgoing';
  enableWhatsAppExtras: boolean;
  inputSurfaceClass: string;
  locationAvatarInputId: string;
  locationMode: 'pinned' | 'live';
  setLocationMode: (val: 'pinned' | 'live') => void;
  locationText: string;
  setLocationText: (val: string) => void;
  locationAddress: string;
  setLocationAddress: (val: string) => void;
  locationUntil: string;
  setLocationUntil: (val: string) => void;
  locationAvatar: string;
  onAdd: (payload: ChatAddPayload) => void;
  onClose: () => void;
}

export const LocationSubView: React.FC<LocationSubViewProps> = ({
  isId,
  isDark,
  sender,
  enableWhatsAppExtras,
  inputSurfaceClass,
  locationAvatarInputId,
  locationMode,
  setLocationMode,
  locationText,
  setLocationText,
  locationAddress,
  setLocationAddress,
  locationUntil,
  setLocationUntil,
  locationAvatar,
  onAdd,
  onClose,
}) => (
  <div className="px-3.5 pb-3.5 pt-1 flex flex-col gap-2">
    <div className={`flex items-center p-0.5 rounded-lg text-[11px] font-semibold ${isDark ? 'bg-white/10' : 'bg-slate-100'}`}>
      <button
        type="button"
        onClick={() => setLocationMode('pinned')}
        className={`flex-1 py-1 rounded-md cursor-pointer transition-all ${
          locationMode === 'pinned'
            ? isDark ? 'bg-white text-black' : 'bg-white text-slate-900 shadow-xs'
            : isDark ? 'text-white/65' : 'text-slate-500'
        }`}
      >
        {isId ? 'Bagikan Lokasi' : 'Share Location'}
      </button>
      <button
        type="button"
        onClick={() => setLocationMode('live')}
        className={`flex-1 py-1 rounded-md cursor-pointer transition-all ${
          locationMode === 'live'
            ? isDark ? 'bg-white text-black' : 'bg-white text-slate-900 shadow-xs'
            : isDark ? 'text-white/65' : 'text-slate-500'
        }`}
      >
        {isId ? 'Lokasi Terkini' : 'Live Location'}
      </button>
    </div>

    {locationMode === 'live' ? (
      <>
        <div className="flex items-center gap-2.5">
          <label
            htmlFor={locationAvatarInputId}
            className={`w-11 h-11 rounded-full border border-dashed flex items-center justify-center shrink-0 overflow-hidden cursor-pointer ${
              isDark
                ? 'border-white/25 bg-white/8 hover:bg-white/14 text-white/75'
                : 'border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-600'
            }`}
            title={isId ? 'Unggah foto profil untuk lokasi terkini' : 'Upload profile photo for live location'}
          >
            {locationAvatar ? (
              <img src={locationAvatar} alt="Live location avatar" className="w-full h-full object-cover" />
            ) : (
              <Upload className="w-4 h-4" />
            )}
          </label>
          <div className="flex-1 min-w-0 flex flex-col gap-1.5">
            <input
              type="text"
              autoFocus
              value={locationText}
              onChange={(e) => setLocationText(e.target.value)}
              placeholder={isId ? 'Nama pembagi atau label (opsional)' : 'Sharer name or label (optional)'}
              className={`w-full rounded-xl px-3 py-1.5 text-[12px] border outline-none ${inputSurfaceClass}`}
            />
            <input
              type="text"
              value={locationUntil}
              onChange={(e) => setLocationUntil(e.target.value)}
              placeholder={
                enableWhatsAppExtras
                  ? (isId ? 'Berbagi hingga (mis. 12.15)' : 'Sharing until (e.g. 12.15)')
                  : (isId ? 'Durasi / hingga (opsional)' : 'Duration / until (optional)')
              }
              className={`w-full rounded-xl px-3 py-1.5 text-[11.5px] border outline-none ${inputSurfaceClass}`}
            />
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            onAdd({
              type: 'location',
              sender,
              locationType: 'live',
              locationName: locationText.trim() || (isId ? 'Lokasi terkini' : 'Live location'),
              locationUntil: locationUntil.trim() || (enableWhatsAppExtras ? '12.15' : undefined),
              locationAvatar: locationAvatar || undefined,
            });
            onClose();
          }}
          className="w-full py-2 rounded-xl bg-[#34C759] hover:brightness-105 text-white text-[12px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <MapPin className="w-3.5 h-3.5" />
          <span>{isId ? 'Kirim Lokasi Terkini' : 'Send Live Location'}</span>
        </button>
      </>
    ) : (
      <>
        <input
          type="text"
          autoFocus
          value={locationText}
          onChange={(e) => setLocationText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && locationText.trim()) {
              onAdd({
                type: 'location',
                sender,
                locationType: 'pinned',
                locationName: locationText.trim(),
                locationAddress: locationAddress.trim() || undefined,
              });
              onClose();
            }
          }}
          placeholder={isId ? 'Nama lokasi (mis. Jakarta, Indonesia)' : 'Location name (e.g. Jakarta, Indonesia)'}
          className={`w-full rounded-xl px-3 py-1.5 text-[12px] border outline-none ${inputSurfaceClass}`}
        />
        <input
          type="text"
          value={locationAddress}
          onChange={(e) => setLocationAddress(e.target.value)}
          placeholder={isId ? 'Lokasi disematkan' : 'Pinned location'}
          className={`w-full rounded-xl px-3 py-1.5 text-[11.5px] border outline-none ${inputSurfaceClass}`}
        />
        <button
          type="button"
          onClick={() => {
            onAdd({
              type: 'location',
              sender,
              locationType: 'pinned',
              locationName: locationText.trim() || (isId ? 'Lokasi Dibagikan' : 'Shared Location'),
              locationAddress: locationAddress.trim() || undefined,
            });
            onClose();
          }}
          className="w-full py-2 rounded-xl bg-[#34C759] hover:brightness-105 text-white text-[12px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <MapPin className="w-3.5 h-3.5" />
          <span>{isId ? 'Kirim Lokasi' : 'Send Location'}</span>
        </button>
      </>
    )}
  </div>
);
