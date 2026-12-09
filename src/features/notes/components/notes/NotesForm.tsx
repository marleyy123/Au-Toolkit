import React from 'react';
import { FileText, Image as ImageIcon, Palette } from 'lucide-react';
import { NotesData, CharacterPreset } from '../../../../types';
import { useLanguage } from '../../../../context/LanguageContext';
import { CharacterSelector } from '../../../../components/FormControls';
import { FormCategoryTabs } from '../../../../components/FormSectionUI';
import { ImageCropperModal } from '../../../../components/ImageCropperModal';
import { useNotesForm } from './hooks/useNotesForm';
import { NotesContentTab } from './form/NotesContentTab';
import { NotesImagesTab } from './form/NotesImagesTab';
import { NotesStyleTab } from './form/NotesStyleTab';

interface Props {
  data: NotesData;
  onChange: (updated: NotesData) => void;
  characters?: CharacterPreset[];
  activeCharacterId?: string;
  onSaveCharacter?: () => void;
  onSaveProfile?: () => void;
  onSelectCharacter?: (char: CharacterPreset) => void;
  onDeleteCharacter?: (id: string) => void;
  onRenameCharacter?: (id: string, newName: string) => void;
}

export const NotesForm: React.FC<Props> = ({
  data,
  onChange,
  characters,
  activeCharacterId,
  onSaveCharacter,
  onSelectCharacter,
  onDeleteCharacter,
  onRenameCharacter,
}) => {
  const { language } = useLanguage();
  const {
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
  } = useNotesForm(data, onChange, language);

  return (
    <div className="space-y-4 text-slate-800">
      <CharacterSelector
        characters={characters || []}
        activeCharacterId={activeCharacterId}
        onSelect={onSelectCharacter}
        onSaveCurrent={onSaveCharacter}
        onDeleteCharacter={onDeleteCharacter}
        onRenameCharacter={onRenameCharacter}
        addLabel="+ Add Folder"
      />

      <FormCategoryTabs
        activeTab={activeTab}
        onChange={setActiveTab}
        tabs={[
          { id: 'content', label: language === 'id' ? 'Isi Catatan' : 'Note Content', icon: <FileText className="w-3.5 h-3.5" /> },
          { id: 'images', label: language === 'id' ? 'Gambar' : 'Images', icon: <ImageIcon className="w-3.5 h-3.5" />, count: images.length },
          { id: 'style', label: language === 'id' ? 'Teks & Tema' : 'Style & Theme', icon: <Palette className="w-3.5 h-3.5" /> },
        ]}
      />

      {activeTab === 'content' && (
        <NotesContentTab
          data={data}
          textareaRef={textareaRef}
          updateField={updateField}
          handleFormatText={handleFormatText}
        />
      )}

      {activeTab === 'images' && (
        <NotesImagesTab
          data={data}
          images={images}
          activeImage={activeImage}
          setSelectedImageId={setSelectedImageId}
          fileInputRef={fileInputRef}
          replaceFileInputRef={replaceFileInputRef}
          imageError={imageError}
          isDraggingFile={isDraggingFile}
          setIsDraggingFile={setIsDraggingFile}
          updateField={updateField}
          processAndAddImage={processAndAddImage}
          handleImageFileSelect={handleImageFileSelect}
          handleReplaceImageSelect={handleReplaceImageSelect}
          updateActiveImage={updateActiveImage}
          handleDeleteActiveImage={handleDeleteActiveImage}
          handleStartCropActiveImage={handleStartCropActiveImage}
        />
      )}

      {activeTab === 'style' && <NotesStyleTab data={data} updateField={updateField} />}

      {cropperSession && (
        <ImageCropperModal
          isOpen={!!cropperSession}
          imageSrc={cropperSession.src}
          sessionId={cropperSession.id}
          onClose={() => {
            activeCropSessionRef.current = null;
            setCropperSession(null);
          }}
          onCropComplete={handleCropComplete}
          cropShape="rect"
          allow916={true}
        />
      )}
    </div>
  );
};
