import React from 'react';
import { MessageSquare, Radio, Settings, ShoppingBag } from 'lucide-react';
import { TikTokLiveData, CharacterPreset } from '../../../../types';
import { CharacterSelector } from '../../../../components/FormControls';
import { FormCategoryTabs } from '../../../../components/FormSectionUI';
import { useLanguage } from '../../../../context/LanguageContext';
import { useTikTokLiveForm } from './hooks/useTikTokLiveForm';
import { TikTokLiveHostTab } from './form/TikTokLiveHostTab';
import { TikTokLiveCommentsTab } from './form/TikTokLiveCommentsTab';
import { TikTokLiveShopTab } from './form/TikTokLiveShopTab';
import { TikTokLiveControlsTab } from './form/TikTokLiveControlsTab';

interface Props {
  data: TikTokLiveData;
  onChange: (data: TikTokLiveData) => void;
  characters: CharacterPreset[];
  activeCharacterId?: string;
  onSaveCharacter?: () => void;
  onSaveProfile?: () => void;
  onSelectCharacter?: (char: CharacterPreset) => void;
  onDeleteCharacter?: (id: string) => void;
  onRenameCharacter?: (id: string, newName: string) => void;
}

export const TikTokLiveForm: React.FC<Props> = ({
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

  const {
    activeTab,
    setActiveTab,
    activeActivityType,
    setActiveActivityType,
    updateField,
    handleAddComment,
    handleUpdateComment,
    handleDeleteComment,
    products,
    activeProductId,
    activeProduct,
    handleUpdateProduct,
    handleAddProduct,
    handleDeleteProduct,
  } = useTikTokLiveForm(data, onChange);

  return (
    <div className="space-y-6 text-slate-800 dark:text-slate-200">
      <CharacterSelector
        characters={characters || []}
        activeCharacterId={activeCharacterId}
        onSelectCharacter={onSelectCharacter}
        onSaveCharacter={onSaveProfile || onSaveCharacter}
        onAddFolder={onSaveCharacter}
        onDeleteCharacter={onDeleteCharacter}
        onRenameCharacter={onRenameCharacter}
        addLabel={isId ? 'Tambah Folder' : 'Add Folder'}
      />

      <FormCategoryTabs
        activeTab={activeTab}
        onChange={setActiveTab}
        tabs={[
          { id: 'host', label: isId ? 'Host & Penonton' : 'Live & Viewers', icon: <Radio className="w-3.5 h-3.5" /> },
          { id: 'comments', label: isId ? 'Komentar' : 'Comments', icon: <MessageSquare className="w-3.5 h-3.5" />, count: (data.comments || []).length },
          { id: 'shop', label: isId ? 'Belanja' : 'Shop', icon: <ShoppingBag className="w-3.5 h-3.5" />, count: products.length },
          { id: 'controls', label: isId ? 'Kontrol' : 'Controls', icon: <Settings className="w-3.5 h-3.5" /> },
        ]}
      />

      {activeTab === 'host' && (
        <TikTokLiveHostTab data={data} onChange={onChange} updateField={updateField} />
      )}

      {activeTab === 'comments' && (
        <TikTokLiveCommentsTab
          data={data}
          activeActivityType={activeActivityType}
          setActiveActivityType={setActiveActivityType}
          handleAddComment={handleAddComment}
          handleUpdateComment={handleUpdateComment}
          handleDeleteComment={handleDeleteComment}
        />
      )}

      {activeTab === 'shop' && (
        <TikTokLiveShopTab
          data={data}
          updateField={updateField}
          products={products}
          activeProductId={activeProductId}
          activeProduct={activeProduct}
          handleUpdateProduct={handleUpdateProduct}
          handleAddProduct={handleAddProduct}
          handleDeleteProduct={handleDeleteProduct}
        />
      )}

      {activeTab === 'controls' && (
        <TikTokLiveControlsTab data={data} updateField={updateField} />
      )}
    </div>
  );
};
