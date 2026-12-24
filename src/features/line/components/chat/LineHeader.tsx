import React from 'react';
import { LineChatData } from '../../../../types';
import { renderIosEmojis } from '../../../../utils/emojiUtils';
import { InlineEditableText, triggerImageFilePicker, stopCanvasDrag } from '../../../../components/InlinePreviewControls';

interface LineHeaderProps {
  data: LineChatData;
  isId: boolean;
  headerStyle: React.CSSProperties;
  effectiveHeaderTextColor: string;
  effectiveHeaderActionColor: string;
  onChange?: (updated: LineChatData) => void;
}

export const LineHeader: React.FC<LineHeaderProps> = ({
  data,
  isId,
  headerStyle,
  effectiveHeaderTextColor,
  effectiveHeaderActionColor,
  onChange,
}) => {
  const {
    contactName = '',
    contactAvatar = '',
    showPhoneIcon = false,
    isGroupChat = false,
    groupParticipants,
    groupAvatarLayout = 'double',
    groupAvatars,
    groupMemberCount,
    showGroupParticipantsSubtitle = false,
  } = data;

  return (
    <div
      style={headerStyle}
      className="px-3.5 py-3 flex items-center justify-between shrink-0 z-20 border-b border-black/5 shadow-2xs"
    >
      <div className="flex items-center space-x-1.5 min-w-0">
        <button
          type="button"
          className="hover:opacity-80 transition-opacity p-1 -ml-0.5 mr-0.5 flex items-center justify-center cursor-pointer shrink-0"
          style={{ color: effectiveHeaderActionColor }}
        >
          <svg className="w-6 h-6 stroke-current fill-none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        {isGroupChat && (() => {
          const gAv1 = (groupAvatars?.[0] || contactAvatar || '').trim();
          const gAv2 = (groupAvatars?.[1] || '').trim();
          const isSingleLayout = groupAvatarLayout === 'single';
          if (isSingleLayout) {
            return (
              <div
                onPointerDown={onChange ? stopCanvasDrag : undefined}
                onMouseDown={onChange ? stopCanvasDrag : undefined}
                onClick={(e) => {
                  if (!onChange) return;
                  e.stopPropagation();
                  triggerImageFilePicker((url) =>
                    onChange({ ...data, contactAvatar: url, groupAvatars: [url, gAv2] })
                  );
                }}
                title={onChange ? (isId ? 'Klik untuk ganti foto profil grup' : 'Click to change group photo') : undefined}
                className={`w-8 h-8 rounded-full overflow-hidden shrink-0 flex items-center justify-center bg-slate-200 dark:bg-neutral-700 mr-1 ${
                  onChange ? 'no-drag cursor-pointer hover:opacity-85 transition-opacity' : ''
                }`}
              >
                {gAv1 ? (
                  <img src={gAv1} alt={contactName || 'Group'} className="w-full h-full object-cover" />
                ) : (
                  <svg className="w-4 h-4 fill-current text-slate-500 dark:text-neutral-300" viewBox="0 0 24 24">
                    <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
                  </svg>
                )}
              </div>
            );
          }
          return (
            <div className="relative w-9 h-9 shrink-0 mr-1 select-none">
              <div
                onPointerDown={onChange ? stopCanvasDrag : undefined}
                onMouseDown={onChange ? stopCanvasDrag : undefined}
                onClick={(e) => {
                  if (!onChange) return;
                  e.stopPropagation();
                  triggerImageFilePicker((url) =>
                    onChange({ ...data, groupAvatars: [url, gAv2], contactAvatar: url })
                  );
                }}
                title={onChange ? (isId ? 'Klik untuk ganti foto grup 1' : 'Click to change group photo 1') : undefined}
                style={{
                  maskImage: 'radial-gradient(circle at 24.5px 24.5px, transparent 13.5px, black 14.5px)',
                  WebkitMaskImage: 'radial-gradient(circle at 24.5px 24.5px, transparent 13.5px, black 14.5px)',
                }}
                className={`absolute top-0 left-0 w-[23px] h-[23px] rounded-full overflow-hidden flex items-center justify-center bg-slate-200 dark:bg-neutral-700 ${
                  onChange ? 'no-drag cursor-pointer hover:opacity-85 transition-opacity' : ''
                }`}
              >
                {gAv1 ? (
                  <img src={gAv1} alt="" className="w-full h-full object-cover" />
                ) : (
                  <svg className="w-3 h-3 fill-current text-slate-500 dark:text-neutral-300" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                )}
              </div>
              <div
                onPointerDown={onChange ? stopCanvasDrag : undefined}
                onMouseDown={onChange ? stopCanvasDrag : undefined}
                onClick={(e) => {
                  if (!onChange) return;
                  e.stopPropagation();
                  triggerImageFilePicker((url) =>
                    onChange({ ...data, groupAvatars: [gAv1, url] })
                  );
                }}
                title={onChange ? (isId ? 'Klik untuk ganti foto grup 2' : 'Click to change group photo 2') : undefined}
                className={`absolute bottom-0 right-0 z-10 w-[23px] h-[23px] rounded-full overflow-hidden flex items-center justify-center bg-slate-300 dark:bg-neutral-600 ${
                  onChange ? 'no-drag cursor-pointer hover:opacity-85 transition-opacity' : ''
                }`}
              >
                {gAv2 ? (
                  <img src={gAv2} alt="" className="w-full h-full object-cover" />
                ) : (
                  <svg className="w-3 h-3 fill-current text-slate-600 dark:text-neutral-200" viewBox="0 0 24 24">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                  </svg>
                )}
              </div>
            </div>
          );
        })()}

        <div className="flex flex-col min-w-0 pl-1">
          <h2 className="text-[17px] font-bold tracking-tight leading-tight truncate flex items-center gap-1" style={{ color: effectiveHeaderTextColor }}>
            <InlineEditableText
              value={contactName}
              emptyDisplay={isGroupChat ? (isId ? 'Nama Grup' : 'Group Name') : (isId ? 'Nama' : 'Name')}
              placeholder={isGroupChat ? (isId ? 'Nama Grup' : 'Group Name') : (isId ? 'Nama' : 'Name')}
              onSave={onChange ? (val) => onChange({ ...data, contactName: val }) : undefined}
              renderDisplay={(txt) => renderIosEmojis(txt)}
              className="inline-block truncate max-w-full"
              inputClassName="text-[17px] font-bold max-w-[170px]"
            />
            {isGroupChat && groupMemberCount && groupMemberCount.trim() !== '' && (
              <span className="text-[15px] font-semibold opacity-80 shrink-0">
                ({groupMemberCount.trim()})
              </span>
            )}
          </h2>
          {isGroupChat && showGroupParticipantsSubtitle && groupParticipants && groupParticipants.trim() !== '' && (
            <span className="text-[11px] leading-tight truncate opacity-75" style={{ color: effectiveHeaderTextColor }}>
              {renderIosEmojis(groupParticipants)}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center space-x-4 pr-1.5 shrink-0" style={{ color: effectiveHeaderActionColor }}>
        <button type="button" className="hover:opacity-75 transition-opacity cursor-pointer p-0.5" title={isId ? 'Cari' : 'Search'}>
          <svg className="w-5 h-5 stroke-current fill-none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </button>

        {showPhoneIcon !== false && (
          <button type="button" className="hover:opacity-75 transition-opacity cursor-pointer p-0.5" title={isId ? 'Panggilan' : 'Call'}>
            <svg className="w-5 h-5 stroke-current fill-none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </button>
        )}

        <button type="button" className="hover:opacity-75 transition-opacity cursor-pointer p-0.5" title="Menu">
          <svg className="w-5.5 h-5.5 stroke-current fill-none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <line x1="3.5" y1="5.5" x2="20.5" y2="5.5" />
            <line x1="3.5" y1="12" x2="20.5" y2="12" />
            <line x1="3.5" y1="18.5" x2="20.5" y2="18.5" />
          </svg>
        </button>
      </div>
    </div>
  );
};
