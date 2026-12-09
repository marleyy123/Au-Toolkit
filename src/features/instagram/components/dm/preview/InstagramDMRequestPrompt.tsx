import React from 'react';
import { InstagramDMData } from '../../../../../types';
import { IOSEmojiText } from '../../../../../utils/iosEmoji';
import { useLanguage } from '../../../../../context/LanguageContext';

export const InstagramDMRequestPrompt: React.FC<{
  data: InstagramDMData;
  isDark: boolean;
}> = ({ data, isDark }) => {
  const { language } = useLanguage();
  const displayName = data.name || data.username || (language === 'id' ? 'Pengguna' : 'User');
  const rawUser = data.username || '';
  const cleanUser = rawUser ? (rawUser.startsWith('@') ? rawUser : `@${rawUser}`) : '';

  return (
    <div
      className={`shrink-0 p-3.5 select-none w-full border-t ${
        isDark ? 'border-neutral-800 bg-black text-white' : 'border-slate-200 bg-white text-slate-900'
      } z-10 text-center flex flex-col justify-center items-center`}
    >
      <p className="text-[13px] font-bold tracking-tight">
        <IOSEmojiText
          text={
            language === 'id'
              ? `Terima permintaan pesan dari ${displayName}${cleanUser ? ` (${cleanUser})` : ''}?`
              : `Accept message request from ${displayName}${cleanUser ? ` (${cleanUser})` : ''}?`
          }
        />
      </p>
      <p
        className={`text-[11px] font-normal leading-snug max-w-[320px] mt-1 ${
          isDark ? 'text-neutral-400' : 'text-slate-500'
        }`}
      >
        {language === 'id'
          ? 'Jika Anda menerima, mereka juga dapat menelepon Anda dan melihat info seperti status aktivitas dan kapan Anda telah membaca pesan.'
          : "If you accept, they will also be able to call you and see info such as your activity status and when you've read messages."}
      </p>

      <div className="flex items-center justify-between space-x-2 mt-3 w-full max-w-[340px]">
        <button
          type="button"
          className={`${
            isDark ? 'bg-[#262626] hover:bg-[#333333]' : 'bg-gray-200 hover:bg-gray-300'
          } px-3 py-2.5 rounded-xl flex-1 font-semibold text-center text-[13px] text-red-500 shadow-xs cursor-pointer transition-colors`}
        >
          {language === 'id' ? 'Blokir' : 'Block'}
        </button>
        <button
          type="button"
          className={`${
            isDark ? 'bg-[#262626] hover:bg-[#333333]' : 'bg-gray-200 hover:bg-gray-300'
          } px-3 py-2.5 rounded-xl flex-1 font-semibold text-center text-[13px] text-red-500 shadow-xs cursor-pointer transition-colors`}
        >
          {language === 'id' ? 'Hapus' : 'Delete'}
        </button>
        <button
          type="button"
          className={`${
            isDark
              ? 'bg-[#262626] hover:bg-[#333333] text-white'
              : 'bg-gray-200 hover:bg-gray-300 text-slate-900'
          } px-3 py-2.5 rounded-xl flex-1 font-semibold text-center text-[13px] shadow-xs cursor-pointer transition-colors`}
        >
          {language === 'id' ? 'Terima' : 'Accept'}
        </button>
      </div>
    </div>
  );
};
