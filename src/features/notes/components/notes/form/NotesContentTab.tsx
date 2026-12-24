import React from 'react';
import { Bold, FileText, Italic } from 'lucide-react';
import { NotesData } from '../../../../../types';
import { useLanguage } from '../../../../../context/LanguageContext';

interface Props {
  data: NotesData;
  textareaRef: React.RefObject<HTMLTextAreaElement | null>;
  updateField: <K extends keyof NotesData>(key: K, value: NotesData[K]) => void;
  handleFormatText: (prefix: string, suffix: string, defaultPlaceholder: string) => void;
}

export const NotesContentTab: React.FC<Props> = ({
  data,
  textareaRef,
  updateField,
  handleFormatText,
}) => {
  const { language } = useLanguage();

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 shadow-xs">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 flex items-center space-x-1.5">
          <FileText className="w-3.5 h-3.5 text-purple-600" />
          <span>{language === 'id' ? 'Isi Teks Catatan (Note Text)' : 'Note Body Text'}</span>
        </h3>

        <div className="flex items-center space-x-1 bg-slate-100 p-0.5 rounded-lg border border-slate-200">
          <button
            type="button"
            onClick={() => handleFormatText('**', '**', 'teks tebal')}
            className="px-2 py-1 rounded text-xs font-bold text-slate-700 hover:bg-white hover:text-purple-700 hover:shadow-xs transition-all flex items-center space-x-1 cursor-pointer"
            title={language === 'id' ? 'Tebal (**teks**)' : 'Bold (**text**)'}
          >
            <Bold className="w-3.5 h-3.5" />
            <span className="text-[11px]">Bold</span>
          </button>
          <button
            type="button"
            onClick={() => handleFormatText('*', '*', 'teks miring')}
            className="px-2 py-1 rounded text-xs font-medium italic text-slate-700 hover:bg-white hover:text-purple-700 hover:shadow-xs transition-all flex items-center space-x-1 cursor-pointer"
            title={language === 'id' ? 'Miring (*teks*)' : 'Italic (*text*)'}
          >
            <Italic className="w-3.5 h-3.5" />
            <span className="text-[11px]">Italic</span>
          </button>
        </div>
      </div>

      <div>
        <label className="text-xs text-slate-700 font-semibold mb-1 flex items-center justify-between">
          <span>{language === 'id' ? 'Tuliskan Pesan / Teks Catatan' : 'Write Note Content'}</span>
          <span className="text-[10px] text-slate-400 font-normal">
            Gunakan **tebal** atau *miring*
          </span>
        </label>
        <textarea
          ref={textareaRef}
          rows={6}
          value={data.bodyText || ''}
          onChange={(e) => updateField('bodyText', e.target.value)}
          placeholder="Type your note text here..."
          className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white resize-y font-normal leading-relaxed"
        />
      </div>
    </div>
  );
};
