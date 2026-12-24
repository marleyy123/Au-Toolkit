import React from 'react';
import { Layers } from 'lucide-react';
import { NotificationAppPlatform, NotificationItem, PushNotificationData } from '../../../../types';
import { FormSectionCard, FORM_INPUT_CLS, FORM_SELECT_CLS, FORM_SUBBOX_CLS } from '../../../../components/FormSectionUI';

interface PushNotificationStackTabProps {
  data: PushNotificationData;
  isId: boolean;
  stackCount: number;
  onChange: (updated: PushNotificationData) => void;
  updateField: <K extends keyof PushNotificationData>(key: K, value: PushNotificationData[K]) => void;
}

const makeEmptyItem = (id: string): NotificationItem => ({
  id,
  senderName: '',
  messageText: '',
  timestamp: '',
  avatarUrl: '',
  platform: 'whatsapp',
});

export const PushNotificationStackTab: React.FC<PushNotificationStackTabProps> = ({
  data,
  isId,
  stackCount,
  onChange,
  updateField,
}) => {
  const updateStackedItem = (slotIdx: 0 | 1, patch: Partial<NotificationItem>) => {
    const existing0 = data.additionalNotifications?.[0] || makeEmptyItem('notif-2');
    const existing1 = data.additionalNotifications?.[1] || makeEmptyItem('notif-3');
    const next: NotificationItem[] =
      slotIdx === 0
        ? [{ ...existing0, ...patch }, existing1]
        : [existing0, { ...existing1, ...patch }];
    updateField('additionalNotifications', next);
  };

  return (
    <FormSectionCard
      title={isId ? 'Tumpukan Notifikasi (Stacking)' : 'Stacked Notifications'}
      icon={<Layers className="w-3.5 h-3.5" />}
      rightSlot={
        <div className="flex items-center space-x-1 bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700">
          {[1, 2, 3].map((count) => (
            <button
              key={count}
              type="button"
              onClick={() => updateField('notificationStackCount', count as 1 | 2 | 3)}
              className={`w-7 h-7 rounded-md text-xs font-bold transition-all cursor-pointer tabular-nums ${
                stackCount === count
                  ? 'bg-purple-600 text-white'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {count}
            </button>
          ))}
        </div>
      }
    >
      <p className="text-[11px] text-slate-500 dark:text-slate-400">
        {isId
          ? 'Tampilkan 1, 2, atau 3 banner notifikasi bertumpuk sekaligus.'
          : 'Show 1, 2, or 3 stacked notification banners.'}
      </p>

      {stackCount > 1 && (
        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-3">
          <span className="text-xs font-bold text-slate-700 dark:text-slate-200 block">
            {isId ? 'Kombinasi & Urutan Platform Notifikasi' : 'Platform Combination & Order'}
          </span>

          <div className="flex flex-wrap gap-1.5">
            {[
              { label: 'WA + IG', plats: ['whatsapp', 'instagram'] },
              { label: 'IG + WA', plats: ['instagram', 'whatsapp'] },
              { label: 'WA + WA', plats: ['whatsapp', 'whatsapp'] },
              { label: 'IG + IG', plats: ['instagram', 'instagram'] },
              { label: 'WA + IG + TikTok', plats: ['whatsapp', 'instagram', 'tiktok'] },
              { label: 'IG + WA + X', plats: ['instagram', 'whatsapp', 'x'] },
            ].map((combo, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  const nextPlat = combo.plats[0] as NotificationAppPlatform;
                  const existing0 = data.additionalNotifications?.[0] || makeEmptyItem('notif-2');
                  const existing1 = data.additionalNotifications?.[1] || makeEmptyItem('notif-3');
                  const nextAdditionals: NotificationItem[] = [
                    {
                      ...existing0,
                      id: 'notif-2',
                      platform: (combo.plats[1] || 'whatsapp') as NotificationAppPlatform,
                      iconPlatform: (combo.plats[1] || 'whatsapp') as NotificationAppPlatform,
                    },
                    {
                      ...existing1,
                      id: 'notif-3',
                      platform: (combo.plats[2] || 'whatsapp') as NotificationAppPlatform,
                      iconPlatform: (combo.plats[2] || 'whatsapp') as NotificationAppPlatform,
                    },
                  ];
                  onChange({
                    ...data,
                    platform: nextPlat,
                    iconPlatform: nextPlat,
                    notificationStackCount: Math.min(3, Math.max(stackCount, combo.plats.length)) as 1 | 2 | 3,
                    additionalNotifications: nextAdditionals,
                  });
                }}
                className="px-2.5 py-1 text-[11px] font-semibold bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 hover:bg-purple-100 dark:hover:bg-purple-900/50 rounded-lg border border-purple-200 dark:border-purple-800 transition-colors cursor-pointer"
              >
                {combo.label}
              </button>
            ))}
          </div>

          <div className={FORM_SUBBOX_CLS}>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
              <span>Banner 2</span>
              <select
                value={data.additionalNotifications?.[0]?.platform || data.platform || 'whatsapp'}
                onChange={(e) => {
                  const plat = e.target.value as NotificationAppPlatform;
                  updateStackedItem(0, { platform: plat, iconPlatform: plat });
                }}
                className={`${FORM_SELECT_CLS} !w-auto`}
              >
                <option value="whatsapp">WhatsApp</option>
                <option value="instagram">Instagram</option>
                <option value="tiktok">TikTok</option>
                <option value="x">X (Twitter)</option>
                <option value="line">LINE</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="username"
                value={data.additionalNotifications?.[0]?.senderName || ''}
                onChange={(e) => updateStackedItem(0, { senderName: e.target.value })}
                className={FORM_INPUT_CLS}
              />
              <input
                type="text"
                placeholder={isId ? 'Waktu (cth. 2 mnt lalu)' : 'Timestamp (e.g. 2m ago)'}
                value={data.additionalNotifications?.[0]?.timestamp || ''}
                onChange={(e) => updateStackedItem(0, { timestamp: e.target.value })}
                className={FORM_INPUT_CLS}
              />
            </div>
            <input
              type="text"
              placeholder={isId ? 'Isi pesan' : 'Message text'}
              value={data.additionalNotifications?.[0]?.messageText || ''}
              onChange={(e) => updateStackedItem(0, { messageText: e.target.value })}
              className={FORM_INPUT_CLS}
            />
          </div>

          {stackCount >= 3 && (
            <div className={FORM_SUBBOX_CLS}>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
                <span>Banner 3</span>
                <select
                  value={data.additionalNotifications?.[1]?.platform || data.platform || 'whatsapp'}
                  onChange={(e) => {
                    const plat = e.target.value as NotificationAppPlatform;
                    updateStackedItem(1, { platform: plat, iconPlatform: plat });
                  }}
                  className={`${FORM_SELECT_CLS} !w-auto`}
                >
                  <option value="whatsapp">WhatsApp</option>
                  <option value="instagram">Instagram</option>
                  <option value="tiktok">TikTok</option>
                  <option value="x">X (Twitter)</option>
                  <option value="line">LINE</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="username"
                  value={data.additionalNotifications?.[1]?.senderName || ''}
                  onChange={(e) => updateStackedItem(1, { senderName: e.target.value })}
                  className={FORM_INPUT_CLS}
                />
                <input
                  type="text"
                  placeholder={isId ? 'Waktu (cth. 5 mnt lalu)' : 'Timestamp (e.g. 5m ago)'}
                  value={data.additionalNotifications?.[1]?.timestamp || ''}
                  onChange={(e) => updateStackedItem(1, { timestamp: e.target.value })}
                  className={FORM_INPUT_CLS}
                />
              </div>
              <input
                type="text"
                placeholder={isId ? 'Isi pesan' : 'Message text'}
                value={data.additionalNotifications?.[1]?.messageText || ''}
                onChange={(e) => updateStackedItem(1, { messageText: e.target.value })}
                className={FORM_INPUT_CLS}
              />
            </div>
          )}
        </div>
      )}
    </FormSectionCard>
  );
};
