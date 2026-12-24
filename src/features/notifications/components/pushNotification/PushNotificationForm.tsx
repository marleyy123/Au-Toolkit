import React, { useState } from 'react';
import {
  PushNotificationData,
  NotificationAppPlatform,
  CharacterPreset,
} from '../../../../types';
import { CharacterSelector, SaveProfileButton } from '../../../../components/FormControls';
import { useLanguage } from '../../../../context/LanguageContext';
import { Bell, Layers, Palette } from 'lucide-react';
import { FormCategoryTabs } from '../../../../components/FormSectionUI';
import { PushNotificationContentTab } from './PushNotificationContentTab';
import { PushNotificationStackTab } from './PushNotificationStackTab';
import { PushNotificationDisplayTab } from './PushNotificationDisplayTab';

interface Props {
  data: PushNotificationData;
  onChange: (updated: PushNotificationData) => void;
  characters?: CharacterPreset[];
  activeCharacterId?: string;
  onSaveCharacter?: () => void;
  onSaveProfile?: () => void;
  onSelectCharacter?: (char: CharacterPreset) => void;
  onDeleteCharacter?: (charId: string) => void;
  onRenameCharacter?: (id: string, newName: string) => void;
}

type PushTab = 'content' | 'stack' | 'display';

export const PushNotificationForm: React.FC<Props> = ({
  data,
  onChange,
  characters,
  activeCharacterId,
  onSaveCharacter,
  onSaveProfile,
  onSelectCharacter,
  onDeleteCharacter,
  onRenameCharacter,
}) => {
  const { language } = useLanguage();
  const isId = language === 'id';
  const [activeTab, setActiveTab] = useState<PushTab>('content');

  const updateField = <K extends keyof PushNotificationData>(
    key: K,
    value: PushNotificationData[K]
  ) => {
    onChange({ ...data, [key]: value });
  };

  const handlePlatformSelect = (plat: NotificationAppPlatform) => {
    onChange({
      ...data,
      platform: plat,
      appName: '',
      iconPlatform: plat,
    });
  };

  const applyTemplate = (templateType: string) => {
    let text = '';

    switch (templateType) {
      case 'ig-follow':
        text = isId ? 'mulai mengikuti Anda.' : 'started following you.';
        break;
      case 'ig-like':
        text = isId ? 'menyukai postingan Anda.' : 'liked your post.';
        break;
      case 'ig-comment':
        text = isId ? 'berkomentar: "keren banget! 🔥"' : 'commented: "so cool! 🔥"';
        break;
      case 'ig-mention':
        text = isId ? 'menyebut Anda dalam cerita.' : 'mentioned you in a story.';
        break;
      case 'ig-dm':
        text = isId ? 'mengirim pesan kepada Anda.' : 'sent you a message.';
        break;
      case 'tt-follow':
        text = isId ? 'mulai mengikuti Anda.' : 'started following you.';
        break;
      case 'tt-like':
        text = isId ? 'menyukai video Anda.' : 'liked your video.';
        break;
      case 'tt-comment':
        text = isId ? 'berkomentar: "mantap abis! 🙌"' : 'commented: "amazing! 🙌"';
        break;
      case 'tt-dm':
        text = isId ? 'mengirim pesan kepada Anda.' : 'sent you a message.';
        break;
      case 'x-reply':
        text = isId ? 'membalas: "setuju banget sama ini!"' : 'replied: "totally agree with this!"';
        break;
      case 'x-like':
        text = isId ? 'menyukai postingan Anda' : 'liked your post';
        break;
      case 'x-repost':
        text = isId ? 'Memposting ulang postingan Anda' : 'Reposted your post';
        break;
      case 'x-dm':
        text = isId ? 'mengirim Pesan Langsung kepada Anda' : 'sent you a Direct Message';
        break;
      default:
        text = '';
    }

    if (text) {
      updateField('messageText', text);
    }
  };

  const stackCount = data.notificationStackCount || 1;

  return (
    <div className="space-y-4 text-slate-800 dark:text-slate-100">
      <CharacterSelector
        characters={characters || []}
        activeCharacterId={activeCharacterId}
        onSelectCharacter={onSelectCharacter}
        onSaveCharacter={onSaveCharacter}
        onDeleteCharacter={onDeleteCharacter}
        onRenameCharacter={onRenameCharacter}
        addLabel="+ Add Folder"
      />

      <FormCategoryTabs<PushTab>
        activeTab={activeTab}
        onChange={setActiveTab}
        tabs={[
          { id: 'content', label: 'Notification', icon: <Bell className="w-3.5 h-3.5" /> },
          { id: 'stack', label: 'Stacking', icon: <Layers className="w-3.5 h-3.5" />, count: stackCount },
          { id: 'display', label: 'Canvas & Theme', icon: <Palette className="w-3.5 h-3.5" /> },
        ]}
      />

      {activeTab === 'content' && (
        <PushNotificationContentTab
          data={data}
          isId={isId}
          onChange={onChange}
          updateField={updateField}
          onPlatformSelect={handlePlatformSelect}
          onApplyTemplate={applyTemplate}
        />
      )}

      {activeTab === 'stack' && (
        <PushNotificationStackTab
          data={data}
          isId={isId}
          stackCount={stackCount}
          onChange={onChange}
          updateField={updateField}
        />
      )}

      {activeTab === 'display' && (
        <PushNotificationDisplayTab
          data={data}
          isId={isId}
          onChange={onChange}
          updateField={updateField}
        />
      )}

      {onSaveProfile && <SaveProfileButton onSave={onSaveProfile} />}
    </div>
  );
};
