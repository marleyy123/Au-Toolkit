import React from 'react';
import { Search, User } from 'lucide-react';
import { WhatsAppChatListData } from '../../../../types';
import { ImageUploader } from '../../../../components/FormControls';
import { FormSectionCard, FORM_INPUT_CLS, FORM_LABEL_CLS } from '../../../../components/FormSectionUI';

interface Props {
  data: WhatsAppChatListData;
  isId: boolean;
  onUpdateField: <K extends keyof WhatsAppChatListData>(
    key: K,
    value: WhatsAppChatListData[K]
  ) => void;
}

export const WhatsAppChatListHeaderTab: React.FC<Props> = ({
  data,
  isId,
  onUpdateField,
}) => {
  const filterButtons = isId
    ? [
        { id: 'all' as const, label: 'Semua' },
        { id: 'unread' as const, label: 'Belum dibaca' },
        { id: 'favorites' as const, label: 'Favorit' },
        { id: 'groups' as const, label: 'Grup' },
      ]
    : [
        { id: 'all' as const, label: 'All' },
        { id: 'unread' as const, label: 'Unread' },
        { id: 'favorites' as const, label: 'Favorites' },
        { id: 'groups' as const, label: 'Groups' },
      ];

  const activeFilter = data.activeFilter || 'all';
  const titleVal = data.pageTitle ?? data.headerTitle ?? '';

  return (
    <div className="space-y-4">
      <FormSectionCard
        title={isId ? 'Header, Pencarian & Filter Chat' : 'Header, Search & Filters'}
        icon={<Search className="w-3.5 h-3.5 text-purple-600" />}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className={FORM_LABEL_CLS}>
              {isId ? 'Judul Halaman' : 'Page Title'}
            </label>
            <input
              type="text"
              value={titleVal}
              onChange={(e) => onUpdateField('pageTitle', e.target.value)}
              placeholder={isId ? 'Chat' : 'Chats'}
              className={FORM_INPUT_CLS}
            />
          </div>

          <div>
            <label className={FORM_LABEL_CLS}>
              {isId ? 'Placeholder Pencarian' : 'Search Placeholder'}
            </label>
            <input
              type="text"
              value={data.searchPlaceholder || ''}
              onChange={(e) => onUpdateField('searchPlaceholder', e.target.value)}
              placeholder={isId ? 'Tanya Meta AI atau cari' : 'Ask Meta AI or search'}
              className={FORM_INPUT_CLS}
            />
          </div>
        </div>

        <div>
          <label className={FORM_LABEL_CLS}>
            {isId ? 'Filter Aktif' : 'Active Filter'}
          </label>
          <div className="grid grid-cols-4 gap-1.5">
            {filterButtons.map((f) => {
              const active = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => onUpdateField('activeFilter', f.id)}
                  className={`py-1.5 px-2 rounded-lg border text-[11px] font-bold whitespace-nowrap truncate transition-all cursor-pointer ${
                    active
                      ? 'bg-purple-600 border-purple-500 text-white'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={FORM_LABEL_CLS}>
              {isId ? 'Angka Filter Belum Dibaca' : 'Unread Filter Count'}
            </label>
            <input
              type="text"
              value={data.unreadFilterOverride || ''}
              onChange={(e) => onUpdateField('unreadFilterOverride', e.target.value)}
              placeholder={isId ? 'Otomatis' : 'Auto'}
              className={FORM_INPUT_CLS}
            />
          </div>
          <div>
            <label className={FORM_LABEL_CLS}>
              {isId ? 'Angka Filter Grup' : 'Groups Filter Count'}
            </label>
            <input
              type="text"
              value={data.groupsFilterOverride || ''}
              onChange={(e) => onUpdateField('groupsFilterOverride', e.target.value)}
              placeholder={isId ? 'Otomatis' : 'Auto'}
              className={FORM_INPUT_CLS}
            />
          </div>
        </div>
      </FormSectionCard>

      <FormSectionCard
        title={isId ? 'Navigasi Bawah & Foto Profil' : 'Bottom Navigation & Your Avatar'}
        icon={<User className="w-3.5 h-3.5 text-purple-600" />}
      >
        <ImageUploader
          label={isId ? 'Foto Profil Tab "Anda"' : '"You" Tab Avatar'}
          value={data.userAvatar || ''}
          onChange={(val) => onUpdateField('userAvatar', val)}
          cropShape="round"
        />

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className={FORM_LABEL_CLS}>
              {isId ? 'Badge Tab Panggilan' : 'Calls Tab Badge'}
            </label>
            <input
              type="text"
              value={data.callsBadgeCount || ''}
              onChange={(e) => onUpdateField('callsBadgeCount', e.target.value)}
              placeholder="2"
              className={FORM_INPUT_CLS}
            />
          </div>
          <div>
            <label className={FORM_LABEL_CLS}>
              {isId ? 'Badge Tab Chat' : 'Chats Tab Badge'}
            </label>
            <input
              type="text"
              value={data.chatsBadgeCount || ''}
              onChange={(e) => onUpdateField('chatsBadgeCount', e.target.value)}
              placeholder={isId ? 'Otomatis' : 'Auto'}
              className={FORM_INPUT_CLS}
            />
          </div>
        </div>
      </FormSectionCard>
    </div>
  );
};
