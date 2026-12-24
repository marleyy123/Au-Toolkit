import React from 'react';

interface Props {
  isDarkKb: boolean;
  isShift: boolean;
  setIsShift: React.Dispatch<React.SetStateAction<boolean>>;
  is123: boolean;
  setIs123: React.Dispatch<React.SetStateAction<boolean>>;
  onKeyPress: (char: string) => void;
  onBackspace: () => void;
  onSpace: () => void;
}

export const InstagramStoryKeyboard: React.FC<Props> = ({
  isDarkKb,
  isShift,
  setIsShift,
  is123,
  setIs123,
  onKeyPress,
  onBackspace,
  onSpace,
}) => {
  const keyboardBg = isDarkKb ? 'bg-[#1c1c1e]' : 'bg-[#d2d5db]';
  const keyBg = isDarkKb
    ? 'bg-[#505052] text-white rounded-[5px] shadow-[0_1px_0_rgba(0,0,0,0.4)]'
    : 'bg-white text-black rounded-[5px] shadow-[0_1px_0_rgba(0,0,0,0.35)]';
  const specialKeyBg = isDarkKb
    ? 'bg-[#363638] text-white rounded-[5px] shadow-[0_1px_0_rgba(0,0,0,0.4)]'
    : 'bg-[#adb5bd] text-black rounded-[5px] shadow-[0_1px_0_rgba(0,0,0,0.25)]';
  const spacebarBg = isDarkKb
    ? 'bg-[#505052] text-white/60 rounded-[5px] shadow-[0_1px_0_rgba(0,0,0,0.4)]'
    : 'bg-white text-black/50 rounded-[5px] shadow-[0_1px_0_rgba(0,0,0,0.35)]';

  return (
    <div
      data-no-text-scale="true"
      className={`w-full ${keyboardBg} pt-2 pb-4 px-1 flex flex-col gap-2 z-30 select-none border-none outline-none ring-0 shadow-none shrink-0 -mb-[1px]`}
    >
      <div className="flex justify-center gap-1.5 w-full px-0.5">
        {(is123 ? ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'] : ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p']).map((k) => (
          <button
            type="button"
            key={k}
            onClick={() => onKeyPress(k)}
            className={`flex-1 h-[44px] ${keyBg} flex items-center justify-center text-[22px] font-normal cursor-pointer active:scale-95 transition-transform hover:brightness-110`}
          >
            {isShift ? k.toUpperCase() : k}
          </button>
        ))}
      </div>

      <div className="flex justify-center gap-1.5 px-4 w-full">
        {(is123 ? ['-', '/', ':', ';', '(', ')', '$', '&', '@', '"'] : ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l']).map((k) => (
          <button
            type="button"
            key={k}
            onClick={() => onKeyPress(k)}
            className={`flex-1 h-[44px] ${keyBg} flex items-center justify-center text-[22px] font-normal cursor-pointer active:scale-95 transition-transform hover:brightness-110`}
          >
            {isShift ? k.toUpperCase() : k}
          </button>
        ))}
      </div>

      <div className="flex justify-center gap-1.5 w-full px-0.5">
        <button
          type="button"
          onClick={() => setIsShift((prev) => !prev)}
          className={`w-11 h-[44px] ${isShift ? 'bg-white text-black shadow-sm' : specialKeyBg} flex items-center justify-center cursor-pointer active:scale-95 transition-transform rounded-[5px] shrink-0`}
          title={isShift ? 'Shift Active (Uppercase)' : 'Shift Inactive (Lowercase)'}
        >
          <svg
            className={`w-5 h-5 transition-colors ${isShift ? 'fill-black stroke-black' : 'fill-transparent stroke-current'}`}
            strokeWidth={isShift ? '1' : '1.8'}
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
          >
            <path d="M12 4.5L19.5 12H15V19.5H9V12H4.5L12 4.5Z" />
          </svg>
        </button>
        {(is123 ? ['.', ',', '?', '!', "'"] : ['z', 'x', 'c', 'v', 'b', 'n', 'm']).map((k) => (
          <button
            type="button"
            key={k}
            onClick={() => onKeyPress(k)}
            className={`flex-1 h-[44px] ${keyBg} flex items-center justify-center text-[22px] font-normal cursor-pointer active:scale-95 transition-transform hover:brightness-110`}
          >
            {isShift ? k.toUpperCase() : k}
          </button>
        ))}
        <button
          type="button"
          onClick={onBackspace}
          className={`w-11 h-[44px] ${specialKeyBg} flex items-center justify-center cursor-pointer active:scale-95 transition-transform hover:brightness-110 shrink-0`}
        >
          <svg className="w-5 h-5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z" />
            <line x1="18" y1="9" x2="12" y2="15" />
            <line x1="12" y1="9" x2="18" y2="15" />
          </svg>
        </button>
      </div>

      <div className="flex justify-center gap-1.5 w-full px-0.5 mt-0.5">
        <button
          type="button"
          onClick={() => setIs123((prev) => !prev)}
          className={`w-11 h-[44px] ${specialKeyBg} flex items-center justify-center text-[12px] font-semibold cursor-pointer active:scale-95 transition-transform shrink-0`}
        >
          {is123 ? 'ABC' : '123'}
        </button>
        <div className={`w-11 h-[44px] ${specialKeyBg} flex items-center justify-center shrink-0`}>
          <svg className="w-5 h-5 fill-none stroke-current" strokeWidth="1.8" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" />
            <path d="M8 14s1.5 2 4 2 4-2 4-2" />
            <line x1="9" y1="9" x2="9.01" y2="9" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="15" y1="9" x2="15.01" y2="9" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </div>
        <button
          type="button"
          onClick={onSpace}
          className={`flex-1 h-[44px] ${spacebarBg} flex items-center justify-end px-3 text-[11px] font-light text-white/50 tracking-wide cursor-pointer active:scale-95 transition-transform hover:brightness-110`}
        >
          EN ID
        </button>
        <button
          type="button"
          className={`w-[76px] h-[44px] ${specialKeyBg} flex items-center justify-center text-[14px] font-normal ${isDarkKb ? 'text-white' : 'text-black'} cursor-pointer active:scale-95 transition-transform shrink-0`}
        >
          return
        </button>
      </div>

      <div className="flex items-center justify-between px-6 pt-2 pb-2">
        <svg className={`w-5 h-5 ${isDarkKb ? 'text-white/80' : 'text-black/80'}`} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" />
          <path d="M3.6 9h16.8M3.6 15h16.8" />
          <path d="M11.5 3a17 17 0 0 0 0 18M12.5 3a17 17 0 0 1 0 18" />
        </svg>

        <div className={`w-[140px] h-[5px] ${isDarkKb ? 'bg-white' : 'bg-black'} rounded-full my-0.5`} />

        <svg className={`w-5 h-5 ${isDarkKb ? 'text-white/80' : 'text-black/80'}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z" />
          <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
          <line x1="12" y1="19" x2="12" y2="22" />
        </svg>
      </div>
    </div>
  );
};
