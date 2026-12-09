import React from 'react';
import {
  IOSLockscreenData,
  LockscreenNotificationMessage,
} from '../../../../types';
import { X, ChevronUp } from 'lucide-react';
import { renderEmojiText } from '../../../../utils/emojiUtils';
import {
  CustomFlashlightIcon,
  CustomCameraIcon,
  renderNotificationLeftIcon,
} from './preview/LockscreenIcons';

// ============================================================
// PROPS
// ============================================================
interface Props {
  data: IOSLockscreenData;
  previewRef?: React.RefObject<HTMLDivElement | null>;
  onChange?: (updated: IOSLockscreenData) => void;
}


// ============================================================
// LOCKSCREEN PREVIEW
// ============================================================
export const IOSLockscreenPreview: React.FC<Props> = ({
  data,
  previewRef
}) => {

  const {
    appType = 'whatsapp',
    lockscreenTime = '09:41',
    lockscreenDate = 'Sunday, December 8',
    wallpaperImage = '',
    showWallpaper = false,
    theme = 'light',
    groupHeaderTitle = 'Notification Center',
    senderName = 'username',
    messageText = "Are you free tonight? Let's catch up!",
    timeAgo = '2m ago',
    avatarUrl = '',
    secondaryMessageText = '',
    showSecondaryMessage = false,
    aspectRatio = '9:16',
    notificationList,
  } = (data || {}) as any;


  const isDark = theme === 'dark';


  // ==========================================================
  // ASPECT RATIO
  // ==========================================================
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


  // ==========================================================
  // BUILD NOTIFICATION ARRAY
  // ==========================================================
  let notifications: LockscreenNotificationMessage[] = [];

  if (notificationList && notificationList.length > 0) {

    notifications = notificationList;

  } else {

    notifications.push({
      id: '1',
      appType: appType,
      senderName: senderName || 'Name',
      messageText:
        messageText ||
        "Read a message",
      timeAgo: timeAgo || 'now',
      avatarUrl: avatarUrl,
    });


    if (showSecondaryMessage && secondaryMessageText) {

      notifications.push({
        id: '2',
        appType: appType,
        senderName: senderName || 'Name',
        messageText: secondaryMessageText,
        timeAgo: '5m ago',
        avatarUrl: avatarUrl,
      });
    }
  }


  // ==========================================================
  // RENDER
  // ==========================================================
  return (
    <div
      ref={previewRef}
      id="preview-target"
      style={{
        borderRadius: 'var(--preview-corner-radius, 32px)',
      }}
      className={`
        relative
        w-[380px]
        min-w-[380px]
        max-w-[380px]
        shrink-0
        mx-auto
        ${isDark
          ? 'bg-[#1C1C1E] text-white'
          : 'bg-[#F2F2F7] text-slate-900'
        }
        flex
        flex-col
        justify-between
        overflow-hidden
        border
        ${isDark
          ? 'border-white/10'
          : 'border-black/10'
        }
        shadow-2xl
        select-none
        font-sans
        ${getAspectClass()}
      `}
    >

      {/* ======================================================
          1. WALLPAPER
      ====================================================== */}

      {showWallpaper !== false && wallpaperImage && wallpaperImage.trim() !== '' ? (

        <div className="absolute inset-0 z-0 overflow-hidden">

          <img
            src={wallpaperImage.trim()}
            alt="Lockscreen Wallpaper"
            className={`
              w-full
              h-full
              object-cover
              filter
              ${isDark
                ? 'brightness-[0.75]'
                : 'brightness-[0.95]'
              }
            `}
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />

          <div
            className={`
              absolute inset-0
              ${isDark
                ? 'bg-black/20'
                : 'bg-white/10'
              }
            `}
          />

        </div>

      ) : (

        <div
          className={`
            absolute
            inset-0
            z-0
            ${isDark
              ? 'bg-[#1C1C1E]'
              : 'bg-[#F2F2F7]'
            }
          `}
        />

      )}


      {/* ======================================================
          2. LOCKSCREEN DATE + TIME
      ====================================================== */}

      <div className="relative z-10 pt-10 px-6 text-center flex flex-col items-center">

        <div
          className={`
            text-sm
            font-medium
            ${isDark
              ? 'text-white/90 drop-shadow-sm'
              : 'text-slate-800'
            }
            tracking-wide
            mb-1
          `}
        >
          {lockscreenDate || 'Sunday, December 8'}
        </div>


        <h1
          className={`
            text-7xl
            font-extralight
            tracking-tight
            ${isDark
              ? 'text-white drop-shadow-md'
              : 'text-slate-900'
            }
            my-0
            leading-none
          `}
        >
          {lockscreenTime || '09:41'}
        </h1>

      </div>


      {/* ======================================================
          3. NOTIFICATION CENTER
      ====================================================== */}

      <div
        className="
          relative
          z-10
          mt-auto
          px-4
          w-full
          max-w-sm
          mx-auto
          pb-3
          space-y-1.5
        "
      >

        {/* Notification Header */}

        <div
          className="
            flex
            items-center
            justify-between
            pt-2
            px-1
            mb-1
          "
        >

          <h2
            className={`
              text-lg
              sm:text-xl
              font-bold
              tracking-wide
              ${isDark
                ? 'text-white'
                : 'text-slate-900'
              }
            `}
          >
            {renderEmojiText(groupHeaderTitle || 'Notification Center')}
          </h2>


          <div className="flex items-center space-x-1.5">

            {/* SHOW LESS */}

            <button
              type="button"
              className={`
                text-xs
                px-2.5
                py-1
                rounded-full
                flex
                items-center
                space-x-1
                font-medium
                transition-colors
                ${isDark
                  ? 'bg-zinc-800/80 backdrop-blur-2xl border border-white/10 text-white/90 hover:bg-zinc-700'
                  : 'bg-white/80 backdrop-blur-2xl border border-black/10 text-slate-800 hover:bg-white shadow-xs'
                }
              `}
            >
              <ChevronUp className="w-3.5 h-3.5" />
              <span>Show less</span>
            </button>


            {/* CLOSE */}

            <button
              type="button"
              className={`
                w-6
                h-6
                rounded-full
                flex
                items-center
                justify-center
                transition-colors
                ${isDark
                  ? 'bg-zinc-800/80 hover:bg-zinc-700 text-white/80'
                  : 'bg-slate-200/80 hover:bg-slate-300 text-slate-700'
                }
              `}
            >
              <X className="w-3.5 h-3.5" />
            </button>

          </div>

        </div>


        {/* ====================================================
            STACKED NOTIFICATIONS
        ==================================================== */}

        <div
          className="
            space-y-1.5
            max-h-[320px]
            overflow-y-auto
            pr-0.5
            scrollbar-none
          "
        >

          {notifications.map((item) => {

            const itemApp =
              item.appType ||
              appType ||
              'whatsapp';

            return (

              <div
                key={item.id}
                className={`
                  flex
                  flex-row
                  items-center
                  space-x-3
                  rounded-none
                  p-2.5
                  sm:p-3
                  shadow-lg
                  transition-all
                  ${isDark
                    ? 'bg-black/40 backdrop-blur-2xl text-white'
                    : 'bg-white/65 backdrop-blur-2xl text-slate-900 shadow-sm'
                  }
                `}
              >

                {/* Avatar / App */}

                {renderNotificationLeftIcon(
                  itemApp,
                  item.avatarUrl || avatarUrl,
                  item.senderName,
                  isDark
                )}


                {/* Sender + Message */}

                <div
                  className="
                    flex-1
                    min-w-0
                    flex
                    flex-col
                    justify-center
                  "
                >

                  <span
                    className={`
                      text-sm
                      font-bold
                      truncate
                      leading-tight
                      ${isDark
                        ? 'text-white'
                        : 'text-slate-900'
                      }
                    `}
                  >
                    {renderEmojiText(item.senderName || 'username')}
                  </span>


                  <span
                    className={`
                      text-xs
                      font-normal
                      truncate
                      mt-0.5
                      leading-tight
                      ${isDark
                        ? 'text-white/85'
                        : 'text-slate-700'
                      }
                    `}
                  >
                    {renderEmojiText(item.messageText || 'Message...')}
                  </span>

                </div>


                {/* Timestamp */}

                <span
                  className={`
                    text-[11px]
                    font-normal
                    shrink-0
                    self-start
                    pt-0.5
                    ${isDark
                      ? 'text-white/60'
                      : 'text-slate-500'
                    }
                  `}
                >
                  {renderEmojiText(item.timeAgo || '2m ago')}
                </span>

              </div>
            );
          })}

        </div>

      </div>


      {/* ======================================================
          4. BOTTOM iOS CONTROLS
      ====================================================== */}

      <div
        className="
          relative
          z-10
          px-8
          pb-3
          pt-1
          flex
          flex-col
          items-center
        "
      >

        <div
          className="
            flex
            items-center
            justify-between
            w-full
            mb-3
          "
        >

          {/* ==================================================
              FLASHLIGHT
          ================================================== */}

          <button
            type="button"
            className={`
              w-12
              h-12
              rounded-full
              flex
              items-center
              justify-center
              shadow-lg
              active:scale-95
              transition-all
              ${isDark
                ? 'bg-black/35 backdrop-blur-2xl border border-white/15 text-white hover:bg-black/50'
                : 'bg-white/65 backdrop-blur-2xl border border-black/10 text-slate-800 hover:bg-white/85 shadow-sm'
              }
            `}
            title="Flashlight"
          >
            <CustomFlashlightIcon
              className="w-8 h-8"
              isDark={isDark}
            />
          </button>


          {/* ==================================================
              CAMERA
          ================================================== */}

          <button
            type="button"
            className={`
              w-12
              h-12
              rounded-full
              flex
              items-center
              justify-center
              shadow-lg
              active:scale-95
              transition-all
              ${isDark
                ? 'bg-black/35 backdrop-blur-2xl border border-white/15 text-white hover:bg-black/50'
                : 'bg-white/65 backdrop-blur-2xl border border-black/10 text-slate-800 hover:bg-white/85 shadow-sm'
              }
            `}
            title="Camera"
          >
            <CustomCameraIcon
              className="w-8 h-8"
              isDark={isDark}
            />
          </button>

        </div>


        {/* ====================================================
            iOS HOME INDICATOR
        ==================================================== */}

        <div
          className={`
            w-32
            h-1.5
            rounded-full
            mx-auto
            ${isDark
              ? 'bg-white'
              : 'bg-slate-800'
            }
          `}
        />

      </div>

    </div>
  );
};
