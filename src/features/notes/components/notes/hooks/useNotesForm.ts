import React, { useEffect, useRef, useState } from 'react';
import { NotesData, NotesImageItem } from '../../../../../types';
import { toHexForPicker } from '../../../../../utils/colorUtils';
import {
  createSafeObjectURL,
  revokeSafeObjectURL,
  isBlobUrl,
  persistLocalImageBlob,
  getLocalMediaOwnerUid,
  bindPersistentImageObjectUrl,
  registerTransientImageUrl,
  resolveLocalImageReference,
} from '../../../../../utils/imageManager';

export function useNotesForm(
  data: NotesData,
  onChange: (updated: NotesData) => void,
  language: string
) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const replaceFileInputRef = useRef<HTMLInputElement>(null);

  const latest = useRef({ data, onChange });
  latest.current = { data, onChange };
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const [imageError, setImageError] = useState('');
  const [isDraggingFile, setIsDraggingFile] = useState(false);
  const [activeTab, setActiveTab] = useState<'content' | 'images' | 'style'>('content');
  const [selectedImageId, setSelectedImageId] = useState<string | null>(null);
  const [cropperSession, setCropperSession] = useState<{ id: string; src: string } | null>(null);
  const activeCropSessionRef = useRef<{ id: string; targetImageId: string } | null>(null);

  const updateField = <K extends keyof NotesData>(key: K, value: NotesData[K]) => {
    if (key === 'customBgColor' || key === 'customTextColor') {
      const normalized =
        typeof value === 'string'
          ? toHexForPicker(value, key === 'customBgColor' ? '#FFFFFF' : '#18181B')
          : value;
      onChange({ ...data, [key]: normalized });
      return;
    }
    onChange({ ...data, [key]: value });
  };

  const getNormalizedImages = (): NotesImageItem[] => {
    const { data: curr } = latest.current;
    if (curr.images && curr.images.length > 0) {
      return curr.images.map((img) => ({
        ...img,
        layout: img.layout || curr.imageLayout || 'wrap-right',
      }));
    }
    if (curr.imageUrl && curr.imageUrl.trim() !== '') {
      return [
        {
          id: 'img-1',
          url: curr.imageUrl,
          x: curr.imageX ?? 90,
          y: curr.imageY ?? 200,
          width: curr.imageWidth ?? 150,
          height: curr.imageHeight,
          hasOutline: curr.imageHasOutline ?? false,
          outlineWidth: curr.imageOutlineWidth ?? 0,
          outlineColor: curr.imageOutlineColor ?? '#FFFFFF',
          borderRadius: curr.imageBorderRadius ?? 8,
          rotation: curr.imageRotation ?? 0,
          shadow: false,
          layout: curr.imageLayout || 'wrap-right',
        },
      ];
    }
    return [];
  };

  const images = getNormalizedImages();
  const activeImage = images.find((img) => img.id === selectedImageId) || images[0] || null;

  const commitImagesUpdate = (newImages: NotesImageItem[]) => {
    const primary = newImages[0];
    const { data: curr, onChange: emit } = latest.current;
    const next: NotesData = {
      ...curr,
      images: newImages,
      imageUrl: primary?.url || '',
      imageX: primary?.x,
      imageY: primary?.y,
      imageWidth: primary?.width,
      imageHeight: primary?.height,
      imageHasOutline: primary?.hasOutline,
      imageOutlineWidth: primary?.outlineWidth,
      imageOutlineColor: primary?.outlineColor,
      imageBorderRadius: primary?.borderRadius,
      imageRotation: primary?.rotation,
      imageLayout: primary?.layout ?? curr.imageLayout,
    };
    latest.current = { data: next, onChange: emit };
    emit(next);
  };

  const persistImage = async (id: string, sourceUrl: string, blob: Blob) => {
    const uid = getLocalMediaOwnerUid();
    const tab = localStorage.getItem('au_last_active_tab') || 'notes';
    const folder = localStorage.getItem(`au_active_folder_${uid}_${tab}`) || 'folder-1';
    try {
      const ref = await persistLocalImageBlob(uid, blob, `${tab}:${folder}:notes`);
      if (
        !mounted.current ||
        getLocalMediaOwnerUid() !== uid ||
        (localStorage.getItem('au_last_active_tab') || 'notes') !== tab ||
        (localStorage.getItem(`au_active_folder_${uid}_${tab}`) || 'folder-1') !== folder
      ) {
        return;
      }
      const current = getNormalizedImages();
      if (!current.some((img) => img.id === id && img.url === sourceUrl)) return;
      if (ref.startsWith('au-local-media://') || ref.startsWith('au-cloud-media://')) {
        bindPersistentImageObjectUrl(ref, sourceUrl);
      }
      registerTransientImageUrl(sourceUrl, ref);
      commitImagesUpdate(current.map((img) => (img.id === id ? { ...img, url: ref } : img)));
    } catch (error) {
      console.error('Notes image persistence failed:', error);
      if (mounted.current) {
        setImageError(
          language === 'id'
            ? 'Foto belum tersimpan. Coba unggah ulang sebelum menutup halaman.'
            : 'The photo could not be saved. Upload it again before closing this page.'
        );
      }
    }
  };

  const processAndAddImage = (file: File) => {
    if (!file || !file.type.startsWith('image/')) return;
    setImageError('');
    try {
      const instantUrl = createSafeObjectURL(file);
      const currentList = getNormalizedImages();
      const newImage: NotesImageItem = {
        id: `img-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
        url: instantUrl,
        x: Math.round((380 - 150) / 2),
        y: Math.min(180 + currentList.length * 24, 380),
        width: 150,
        height: undefined,
        hasOutline: false,
        outlineWidth: 0,
        outlineColor: '#FFFFFF',
        borderRadius: 8,
        rotation: 0,
        shadow: false,
        layout: latest.current.data.imageLayout || 'wrap-right',
      };
      commitImagesUpdate([...currentList, newImage]);
      setSelectedImageId(newImage.id);
      void persistImage(newImage.id, instantUrl, file);
    } catch (err) {
      console.error('Failed to add image:', err);
    }
  };

  const handleImageFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    processAndAddImage(file);
    e.target.value = '';
  };

  const updateActiveImage = (patch: Partial<NotesImageItem>) => {
    if (!activeImage) return;
    const updated = getNormalizedImages().map((img) =>
      img.id === activeImage.id ? { ...img, ...patch } : img
    );
    commitImagesUpdate(updated);
  };

  const handleReplaceImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !activeImage) return;
    try {
      const instantUrl = createSafeObjectURL(file);
      const oldUrl = activeImage.url;
      if (isBlobUrl(oldUrl)) revokeSafeObjectURL(oldUrl);
      updateActiveImage({ url: instantUrl });
      setImageError('');
      void persistImage(activeImage.id, instantUrl, file);
    } catch (err) {
      console.error('Failed to replace image:', err);
    }
    e.target.value = '';
  };

  const handleDeleteActiveImage = () => {
    if (!activeImage) return;
    if (isBlobUrl(activeImage.url)) revokeSafeObjectURL(activeImage.url);
    const updated = images.filter((img) => img.id !== activeImage.id);
    commitImagesUpdate(updated);
    setSelectedImageId(updated[0]?.id || null);
  };

  const handleStartCropActiveImage = async () => {
    if (!activeImage) return;
    const newSessionId = 'notes_crop_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
    activeCropSessionRef.current = { id: newSessionId, targetImageId: activeImage.id };
    const src = (await resolveLocalImageReference(activeImage.url)) || activeImage.url;
    if (activeCropSessionRef.current?.id === newSessionId && mounted.current) {
      setCropperSession({ id: newSessionId, src });
    }
  };

  const handleCropComplete = async (croppedDataUrl: string, sessionId?: string) => {
    const session = activeCropSessionRef.current;
    if (!session || (sessionId && session.id !== sessionId)) return;
    const targetId = session.targetImageId;
    activeCropSessionRef.current = null;
    setCropperSession(null);

    const originalUrl = getNormalizedImages().find((img) => img.id === targetId)?.url;
    try {
      const response = await fetch(croppedDataUrl);
      if (!response.ok) throw new Error('The cropped image could not be prepared.');
      const blob = await response.blob();
      if (!mounted.current || !getNormalizedImages().some((img) => img.id === targetId && img.url === originalUrl)) return;
      const instantUrl = createSafeObjectURL(blob);
      const updated = getNormalizedImages().map((img) => {
        if (img.id === targetId) {
          if (isBlobUrl(img.url)) revokeSafeObjectURL(img.url);
          return { ...img, url: instantUrl };
        }
        return img;
      });
      commitImagesUpdate(updated);
      setImageError('');
      void persistImage(targetId, instantUrl, blob);
    } catch (error) {
      console.error('Notes crop failed:', error);
      if (mounted.current) {
        setImageError(language === 'id' ? 'Foto gagal dipangkas. Coba lagi.' : 'The photo could not be cropped. Try again.');
      }
    }
  };

  const handleFormatText = (prefix: string, suffix: string, defaultPlaceholder: string) => {
    const textarea = textareaRef.current;
    const currentText = data.bodyText || '';
    if (!textarea) {
      updateField(
        'bodyText',
        currentText ? `${currentText} ${prefix}${defaultPlaceholder}${suffix}` : `${prefix}${defaultPlaceholder}${suffix}`
      );
      return;
    }

    const start = textarea.selectionStart ?? 0;
    const end = textarea.selectionEnd ?? 0;

    if (start !== end) {
      const selected = currentText.substring(start, end);
      const newText = currentText.substring(0, start) + prefix + selected + suffix + currentText.substring(end);
      updateField('bodyText', newText);
      setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(start + prefix.length, end + prefix.length);
      }, 0);
    } else {
      const newText = currentText.substring(0, start) + prefix + defaultPlaceholder + suffix + currentText.substring(end);
      updateField('bodyText', newText);
      setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(start + prefix.length, start + prefix.length + defaultPlaceholder.length);
      }, 0);
    }
  };

  return {
    textareaRef,
    fileInputRef,
    replaceFileInputRef,
    imageError,
    isDraggingFile,
    setIsDraggingFile,
    activeTab,
    setActiveTab,
    images,
    activeImage,
    setSelectedImageId,
    cropperSession,
    setCropperSession,
    activeCropSessionRef,
    updateField,
    processAndAddImage,
    handleImageFileSelect,
    handleReplaceImageSelect,
    updateActiveImage,
    handleDeleteActiveImage,
    handleStartCropActiveImage,
    handleCropComplete,
    handleFormatText,
  };
}
