import React, { useEffect, useState } from 'react';
import { InstagramDMData, InstagramDMMessage } from '../../../../../types';
import { INSTAGRAM_DM_PRESETS, InstagramDMPreset } from '../../../../../data/instagramPresets';
import { auth } from '../../../../../firebase';
import {
  readPersistentUserAssets,
  subscribePersistentUserAssets,
  updatePersistentUserAsset,
} from '../../../../../utils/userAssets';

export function useInstagramDMForm(
  data: InstagramDMData,
  onChange: (data: InstagramDMData) => void
) {
  const [activeTab, setActiveTab] = useState<'messages' | 'header' | 'theme'>('messages');
  const [newThemeName, setNewThemeName] = useState('');
  const [saveSuccessMsg, setSaveSuccessMsg] = useState(false);

  const [savedCustomThemes, setSavedCustomThemes] = useState<InstagramDMPreset[]>(() => {
    try {
      return readPersistentUserAssets(auth.currentUser?.uid, auth.currentUser?.email).instagramDmCustomThemes;
    } catch {
      return [];
    }
  });

  useEffect(() => {
    return subscribePersistentUserAssets((assets) => {
      setSavedCustomThemes(assets.instagramDmCustomThemes);
    });
  }, []);

  const updateField = <K extends keyof InstagramDMData>(
    field: K,
    value: InstagramDMData[K]
  ) => {
    onChange({ ...data, [field]: value });
  };

  const handleSaveCustomTheme = () => {
    const trimmed = newThemeName.trim();
    if (!trimmed) return;

    const newPreset: InstagramDMPreset = {
      id: 'ig-custom-' + Date.now(),
      name: trimmed,
      description: 'Custom Saved Theme',
      bgGradient: data.customBgColor || (data.theme === 'light' ? '#fafafa' : '#000000'),
      outgoingBg: data.customOutgoingBg || '#a855f7',
      incomingBg: data.customIncomingBg || '#262626',
      headerBg: data.customHeaderBg || '#000000',
      pillBg: data.customPillBg || '#262626',
      iconColor: data.customIconColor || '#ffffff',
      textColor: data.customTextColor || '#ffffff',
      secondaryTextColor: data.customSecondaryTextColor || '#a3a3a3',
      cameraBg: data.customCameraBg || '#0095f6',
      cameraIconColor: data.customCameraIconColor || '#ffffff',
      themeMode: data.theme === 'light' ? 'light' : 'dark',
    };

    const updated = [newPreset, ...savedCustomThemes];
    setSavedCustomThemes(updated);
    try {
      updatePersistentUserAsset(auth.currentUser?.uid, auth.currentUser?.email, 'instagramDmCustomThemes', updated);
    } catch {}

    setNewThemeName('');
    setSaveSuccessMsg(true);
    setTimeout(() => setSaveSuccessMsg(false), 2500);
    updateField('activeThemePreset', newPreset.id);
    updateField('activeThemeName', newPreset.name);
  };

  const handleDeleteCustomTheme = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const filtered = savedCustomThemes.filter((item) => item.id !== id);
    setSavedCustomThemes(filtered);
    try {
      updatePersistentUserAsset(auth.currentUser?.uid, auth.currentUser?.email, 'instagramDmCustomThemes', filtered);
    } catch {}
  };

  const handleResetColors = () => {
    onChange({
      ...data,
      customBgColor: '',
      customOutgoingBg: '',
      customIncomingBg: '',
      customCameraBg: '',
      customCameraIconColor: '',
      customIconColor: '',
      customPillBg: '',
      customHeaderBg: '',
      customHeaderTextColor: '',
      customTextColor: '',
      customSecondaryTextColor: '',
    });
  };

  const handleApplyPresetTheme = (presetId: string, customPreset?: InstagramDMPreset) => {
    const preset = customPreset || INSTAGRAM_DM_PRESETS.find((p) => p.id === presetId) || INSTAGRAM_DM_PRESETS[0];

    onChange({
      ...data,
      activeThemePreset: preset.id,
      activeThemeName: preset.name,
      useCustomTheme: true,
      customBgColor: preset.bgGradient,
      customOutgoingBg: preset.outgoingBg,
      customIncomingBg: preset.incomingBg,
      customHeaderBg: preset.headerBg,
      customHeaderTextColor: preset.textColor,
      customIconColor: preset.iconColor,
      customCameraBg: preset.cameraBg || '#0095f6',
      customCameraIconColor: preset.cameraIconColor || '#ffffff',
      customTextColor: preset.textColor,
      customSecondaryTextColor: preset.secondaryTextColor,
      customPillBg: preset.pillBg,
      theme: preset.themeMode || 'dark',
    });
  };

  const handleToggleCustomTheme = (enabled: boolean) => {
    if (enabled) {
      handleApplyPresetTheme(data.activeThemePreset || 'toy-story');
    } else {
      updateField('useCustomTheme', false);
    }
  };

  const handleAddMessageWithSender = (
    sender: 'incoming' | 'outgoing',
    type: InstagramDMMessage['type'] = 'text'
  ) => {
    const newMessage: InstagramDMMessage = {
      id: `dm-${Date.now()}`,
      sender: type === 'system' ? 'system' : sender,
      type,
      senderName: data.isGroupChat ? (sender === 'incoming' ? '' : undefined) : undefined,
      text: '',
    };
    onChange({
      ...data,
      messages: [...(data.messages || []), newMessage],
    });
  };

  const handleUpdateMessage = (id: string, updated: Partial<InstagramDMMessage>) => {
    const updatedMessages = (data.messages || []).map((msg) =>
      msg.id === id ? { ...msg, ...updated } : msg
    );
    onChange({ ...data, messages: updatedMessages });
  };

  const handleDeleteMessage = (id: string) => {
    const filtered = (data.messages || []).filter((msg) => msg.id !== id);
    onChange({ ...data, messages: filtered });
  };

  return {
    activeTab,
    setActiveTab,
    savedCustomThemes,
    newThemeName,
    setNewThemeName,
    saveSuccessMsg,
    updateField,
    handleSaveCustomTheme,
    handleDeleteCustomTheme,
    handleResetColors,
    handleApplyPresetTheme,
    handleToggleCustomTheme,
    handleAddMessageWithSender,
    handleUpdateMessage,
    handleDeleteMessage,
  };
}
