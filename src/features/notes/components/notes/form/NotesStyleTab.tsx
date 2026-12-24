import React from 'react';
import { AlignCenter, AlignLeft, AlignRight, Layout, Palette, Type } from 'lucide-react';
import { NotesData } from '../../../../../types';
import { Select } from '../../../../../components/ui/Select';
import { toHexForPicker } from '../../../../../utils/colorUtils';
import { useLanguage } from '../../../../../context/LanguageContext';
import { NOTES_FONT_OPTIONS, POPULAR_BG_SWATCHES, POPULAR_TEXT_SWATCHES } from '../helpers/notesConstants';

interface Props {
  data: NotesData;
  updateField: <K extends keyof NotesData>(key: K, value: NotesData[K]) => void;
}

export const NotesStyleTab: React.FC<Props> = ({ data, updateField }) => {
  const { language } = useLanguage();

  return (
    <>
      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 shadow-xs">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 flex items-center space-x-1.5">
          <Type className="w-3.5 h-3.5 text-purple-600" />
          <span>{language === 'id' ? 'Tipografi & Perataan Teks' : 'Font & Typography Settings'}</span>
        </h3>

        <div>
          <label className="text-xs text-slate-700 font-semibold block mb-1">Font Style</label>
          <Select
            value={data.fontStyle || 'montserrat'}
            onValueChange={(value) => updateField('fontStyle', value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500 cursor-pointer font-medium"
          >
            {NOTES_FONT_OPTIONS.map((f) => (
              <option key={f.id} value={f.id}>
                {f.label}
              </option>
            ))}
          </Select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs text-slate-700 font-semibold">Font Size</label>
              <span className="text-xs font-bold text-purple-700">{data.fontSize || 16}px</span>
            </div>
            <input
              type="range"
              min={11}
              max={36}
              value={data.fontSize || 16}
              onChange={(e) => updateField('fontSize', parseInt(e.target.value, 10))}
              className="w-full accent-purple-600 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-xs text-slate-700 font-semibold">Line Height</label>
              <span className="text-xs font-bold text-purple-700">{data.lineHeight || 1.65}</span>
            </div>
            <input
              type="range"
              min={1.1}
              max={2.6}
              step={0.05}
              value={data.lineHeight || 1.65}
              onChange={(e) => updateField('lineHeight', parseFloat(e.target.value))}
              className="w-full accent-purple-600 cursor-pointer"
            />
          </div>
        </div>

        <div className="pt-2 border-t border-slate-100">
          <label className="text-xs text-slate-700 font-semibold block mb-1">
            {language === 'id' ? 'Perataan Teks (Alignment)' : 'Text Alignment'}
          </label>
          <div className="grid grid-cols-3 gap-1.5 bg-slate-100 p-1 rounded-lg border border-slate-200">
            <button
              type="button"
              onClick={() => updateField('textAlign', 'left')}
              className={`py-1.5 flex items-center justify-center space-x-1.5 rounded-md text-xs font-bold transition-all cursor-pointer ${
                (data.textAlign || 'left') === 'left'
                  ? 'bg-purple-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
              }`}
            >
              <AlignLeft className="w-3.5 h-3.5" />
              <span>Left</span>
            </button>
            <button
              type="button"
              onClick={() => updateField('textAlign', 'center')}
              className={`py-1.5 flex items-center justify-center space-x-1.5 rounded-md text-xs font-bold transition-all cursor-pointer ${
                data.textAlign === 'center'
                  ? 'bg-purple-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
              }`}
            >
              <AlignCenter className="w-3.5 h-3.5" />
              <span>Center</span>
            </button>
            <button
              type="button"
              onClick={() => updateField('textAlign', 'right')}
              className={`py-1.5 flex items-center justify-center space-x-1.5 rounded-md text-xs font-bold transition-all cursor-pointer ${
                data.textAlign === 'right'
                  ? 'bg-purple-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
              }`}
            >
              <AlignRight className="w-3.5 h-3.5" />
              <span>Right</span>
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 shadow-xs">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 flex items-center space-x-1.5">
          <Palette className="w-3.5 h-3.5 text-purple-600" />
          <span>{language === 'id' ? 'Kustomisasi Warna Tanpa Batas' : 'Full Color Customization'}</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs text-slate-700 font-semibold block">
              {language === 'id' ? 'Warna Latar Belakang (Background)' : 'Background Color'}
            </label>
            <div className="flex items-center space-x-2">
              <input
                type="color"
                value={toHexForPicker(data.customBgColor || '#FFFFFF')}
                onChange={(e) => updateField('customBgColor', e.target.value)}
                className="w-9 h-9 rounded-lg border border-slate-300 cursor-pointer p-0.5"
              />
              <input
                type="text"
                value={data.customBgColor || '#FFFFFF'}
                onChange={(e) => updateField('customBgColor', e.target.value)}
                placeholder="#FFFFFF"
                className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 font-mono focus:outline-none focus:ring-2 focus:ring-purple-500 uppercase"
              />
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {POPULAR_BG_SWATCHES.map((swatch) => (
                <button
                  key={swatch.color}
                  type="button"
                  onClick={() => updateField('customBgColor', swatch.color)}
                  title={swatch.label}
                  className={`w-6 h-6 rounded-md border transition-all cursor-pointer ${
                    (data.customBgColor || '#FFFFFF').toUpperCase() === swatch.color.toUpperCase()
                      ? 'ring-2 ring-purple-500 scale-110 border-transparent shadow-xs'
                      : 'border-slate-300 hover:scale-105'
                  }`}
                  style={{ backgroundColor: swatch.color }}
                />
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs text-slate-700 font-semibold block">
              {language === 'id' ? 'Warna Teks (Text Color)' : 'Text Color'}
            </label>
            <div className="flex items-center space-x-2">
              <input
                type="color"
                value={toHexForPicker(data.customTextColor || '#18181B')}
                onChange={(e) => updateField('customTextColor', e.target.value)}
                className="w-9 h-9 rounded-lg border border-slate-300 cursor-pointer p-0.5"
              />
              <input
                type="text"
                value={data.customTextColor || '#18181B'}
                onChange={(e) => updateField('customTextColor', e.target.value)}
                placeholder="#18181B"
                className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 font-mono focus:outline-none focus:ring-2 focus:ring-purple-500 uppercase"
              />
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {POPULAR_TEXT_SWATCHES.map((swatch) => (
                <button
                  key={swatch.color}
                  type="button"
                  onClick={() => updateField('customTextColor', swatch.color)}
                  title={swatch.label}
                  className={`w-6 h-6 rounded-md border transition-all cursor-pointer ${
                    (data.customTextColor || '#18181B').toUpperCase() === swatch.color.toUpperCase()
                      ? 'ring-2 ring-purple-500 scale-110 border-transparent shadow-xs'
                      : 'border-slate-300 hover:scale-105'
                  }`}
                  style={{ backgroundColor: swatch.color }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 shadow-xs">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 flex items-center space-x-1.5">
          <Layout className="w-3.5 h-3.5 text-purple-600" />
          <span>{language === 'id' ? 'Rasio Kanvas Ekspor' : 'Canvas Aspect Ratio'}</span>
        </h3>

        <div className="grid grid-cols-4 gap-2">
          {[
            { id: '9:16', label: '9:16 (Story)' },
            { id: '4:5', label: '4:5 (Post)' },
            { id: '1:1', label: '1:1 (Square)' },
            { id: 'auto', label: 'Compact / Auto' },
          ].map((ratio) => (
            <button
              key={ratio.id}
              type="button"
              onClick={() => updateField('aspectRatio', ratio.id as any)}
              className={`py-2 px-2 rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                (data.aspectRatio || '4:5') === ratio.id
                  ? 'bg-purple-600 text-white border-purple-600 shadow-xs'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {ratio.label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
};
