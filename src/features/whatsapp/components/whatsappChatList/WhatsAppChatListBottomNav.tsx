import React from 'react';
import { Phone, User } from 'lucide-react';
import { WhatsAppChatListData } from '../../../../types';
import { triggerImageFilePicker, stopCanvasDrag } from '../../../../components/InlinePreviewControls';
import { ChatListPalette } from './chatListHelpers';
import {
  WhatsAppCommunitiesIcon,
  WhatsAppUpdatesIcon,
} from './WhatsAppChatListIcons';

interface Props {
  activeBottomTab?: WhatsAppChatListData['activeBottomTab'];
  userAvatar?: string;
  callsNavBadge: string;
  chatsNavBadge: string;
  isId: boolean;
  isPip: boolean;
  canEdit: boolean;
  palette: ChatListPalette;
  onSelectTab: (tab: NonNullable<WhatsAppChatListData['activeBottomTab']>) => void;
  onUpdateUserAvatar: (url: string) => void;
}

export const WhatsAppChatListBottomNav: React.FC<Props> = ({
  activeBottomTab = 'chats',
  userAvatar,
  callsNavBadge,
  chatsNavBadge,
  isId,
  isPip,
  canEdit,
  palette,
  onSelectTab,
  onUpdateUserAvatar,
}) => {
  const bottomNavLabels = isId
    ? {
        updates: 'Pembaruan',
        calls: 'Panggilan',
        communities: 'Komunitas',
        chats: 'Chat',
        you: 'Anda',
      }
    : {
        updates: 'Updates',
        calls: 'Calls',
        communities: 'Communities',
        chats: 'Chats',
        you: 'You',
      };

  return (
    <div
      style={{
        backgroundColor: palette.bottomNavBg,
        borderColor: palette.dividerColor,
      }}
      className="w-full shrink-0 border-t px-1.5 pt-2 pb-2.5 grid grid-cols-5 items-center z-20 transition-colors"
    >
      <button
        type="button"
        onClick={() => onSelectTab('updates')}
        className="flex flex-col items-center justify-center gap-1 cursor-pointer group"
      >
        <div
          style={{
            backgroundColor:
              activeBottomTab === 'updates' ? palette.activeFilterBg : 'transparent',
          }}
          className="px-4 py-[3px] rounded-full transition-colors"
        >
          <WhatsAppUpdatesIcon
            className="w-[21px] h-[21px]"
            isActive={activeBottomTab === 'updates'}
            style={{
              color:
                activeBottomTab === 'updates'
                  ? palette.activeFilterText
                  : palette.primaryText,
            }}
          />
        </div>
        <span
          style={{
            color:
              activeBottomTab === 'updates'
                ? palette.primaryText
                : palette.secondaryText,
            fontWeight: activeBottomTab === 'updates' ? 600 : 500,
          }}
          className="text-[10.5px] leading-none whitespace-nowrap shrink-0"
        >
          {bottomNavLabels.updates}
        </span>
      </button>

      <button
        type="button"
        onClick={() => onSelectTab('calls')}
        className="flex flex-col items-center justify-center gap-1 cursor-pointer group"
      >
        <div
          style={{
            backgroundColor:
              activeBottomTab === 'calls' ? palette.activeFilterBg : 'transparent',
          }}
          className="relative px-4 py-[3px] rounded-full transition-colors"
        >
          <Phone
            className="w-[20px] h-[20px]"
            style={{
              color:
                activeBottomTab === 'calls'
                  ? palette.activeFilterText
                  : palette.primaryText,
            }}
          />
          {callsNavBadge && (
            <span
              style={{
                backgroundColor: palette.accentColor,
                color: palette.badgeText,
              }}
              className="absolute -top-1 right-1.5 min-w-[16px] h-[16px] px-1 rounded-full text-[10px] font-bold flex items-center justify-center leading-none tabular-nums"
            >
              {callsNavBadge}
            </span>
          )}
        </div>
        <span
          style={{
            color:
              activeBottomTab === 'calls'
                ? palette.primaryText
                : palette.secondaryText,
            fontWeight: activeBottomTab === 'calls' ? 600 : 500,
          }}
          className="text-[10.5px] leading-none whitespace-nowrap shrink-0"
        >
          {bottomNavLabels.calls}
        </span>
      </button>

      <button
        type="button"
        onClick={() => onSelectTab('communities')}
        className="flex flex-col items-center justify-center gap-1 cursor-pointer group"
      >
        <div
          style={{
            backgroundColor:
              activeBottomTab === 'communities'
                ? palette.activeFilterBg
                : 'transparent',
          }}
          className="px-4 py-[3px] rounded-full transition-colors"
        >
          <WhatsAppCommunitiesIcon
            className="w-[22px] h-[22px]"
            isActive={activeBottomTab === 'communities'}
            style={{
              color:
                activeBottomTab === 'communities'
                  ? palette.activeFilterText
                  : palette.primaryText,
            }}
          />
        </div>
        <span
          style={{
            color:
              activeBottomTab === 'communities'
                ? palette.primaryText
                : palette.secondaryText,
            fontWeight: activeBottomTab === 'communities' ? 600 : 500,
          }}
          className="text-[10.5px] leading-none whitespace-nowrap shrink-0"
        >
          {bottomNavLabels.communities}
        </span>
      </button>

      <button
        type="button"
        onClick={() => onSelectTab('chats')}
        className="flex flex-col items-center justify-center gap-1 cursor-pointer group"
      >
        <div
          style={{
            backgroundColor:
              activeBottomTab === 'chats' ? palette.activeFilterBg : 'transparent',
          }}
          className="relative px-4 py-[3px] rounded-full transition-colors"
        >
          <svg
            viewBox="0 0 24 24"
            className="w-[20px] h-[20px]"
            style={{
              fill:
                activeBottomTab === 'chats'
                  ? palette.activeFilterText
                  : palette.primaryText,
            }}
          >
            <path d="M12 3C6.48 3 2 6.92 2 11.75c0 2.13.88 4.08 2.34 5.58L3 21l4.15-1.45A10.7 10.7 0 0 0 12 20.5c5.52 0 10-3.92 10-8.75S17.52 3 12 3z" />
          </svg>
          {chatsNavBadge && (
            <span
              style={{
                backgroundColor: palette.accentColor,
                color: palette.badgeText,
              }}
              className="absolute -top-1 right-1.5 min-w-[16px] h-[16px] px-1 rounded-full text-[10px] font-bold flex items-center justify-center leading-none tabular-nums"
            >
              {chatsNavBadge}
            </span>
          )}
        </div>
        <span
          style={{
            color:
              activeBottomTab === 'chats'
                ? palette.primaryText
                : palette.secondaryText,
            fontWeight: activeBottomTab === 'chats' ? 600 : 500,
          }}
          className="text-[10.5px] leading-none whitespace-nowrap shrink-0"
        >
          {bottomNavLabels.chats}
        </span>
      </button>

      <button
        type="button"
        onClick={() => onSelectTab('you')}
        className="flex flex-col items-center justify-center gap-1 cursor-pointer group"
      >
        <div
          style={{
            backgroundColor:
              activeBottomTab === 'you' ? palette.activeFilterBg : 'transparent',
          }}
          className="px-4 py-[3px] rounded-full transition-colors"
        >
          <div
            onPointerDown={canEdit && activeBottomTab === 'you' ? stopCanvasDrag : undefined}
            onMouseDown={canEdit && activeBottomTab === 'you' ? stopCanvasDrag : undefined}
            onClick={(e) => {
              if (canEdit && !isPip && activeBottomTab === 'you') {
                e.stopPropagation();
                triggerImageFilePicker((url) => onUpdateUserAvatar(url));
              }
            }}
            title={
              canEdit && activeBottomTab === 'you'
                ? isId
                  ? 'Klik untuk ganti foto Anda'
                  : 'Click to upload your avatar'
                : undefined
            }
            className="w-[21px] h-[21px] rounded-full overflow-hidden flex items-center justify-center"
            style={{
              backgroundColor: palette.isLight ? '#DFE5E7' : '#364147',
            }}
          >
            {userAvatar ? (
              <img
                src={userAvatar}
                alt={bottomNavLabels.you}
                className="w-full h-full object-cover pointer-events-none"
                referrerPolicy="no-referrer"
                crossOrigin="anonymous"
              />
            ) : (
              <User
                className="w-3.5 h-3.5"
                style={{
                  color: palette.isLight ? '#FFFFFF' : '#CFD8DC',
                }}
              />
            )}
          </div>
        </div>
        <span
          style={{
            color:
              activeBottomTab === 'you'
                ? palette.primaryText
                : palette.secondaryText,
            fontWeight: activeBottomTab === 'you' ? 600 : 500,
          }}
          className="text-[10.5px] leading-none whitespace-nowrap shrink-0"
        >
          {bottomNavLabels.you}
        </span>
      </button>
    </div>
  );
};
