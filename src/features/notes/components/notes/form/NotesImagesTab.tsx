import React from 'react';
import {
  Crop,
  Image as ImageIcon,
  Layout,
  Maximize2,
  Move,
  Plus,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import { NotesData, NotesImageItem } from '../../../../../types';
import { toHexForPicker } from '../../../../../utils/colorUtils';
import { useLanguage } from '../../../../../context/LanguageContext';
import { OUTLINE_COLOR_SWATCHES } from '../helpers/notesConstants';

interface Props {
  data: NotesData;
  images: NotesImageItem[];
  activeImage: NotesImageItem | null;
  setSelectedImageId: (id: string | null) => void;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  replaceFileInputRef: React.RefObject<HTMLInputElement | null>;
  imageError: string;
  isDraggingFile: boolean;
  setIsDraggingFile: (v: boolean) => void;
  updateField: <K extends keyof NotesData>(key: K, value: NotesData[K]) => void;
  processAndAddImage: (file: File) => void;
  handleImageFileSelect: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleReplaceImageSelect: (e: React.ChangeEvent<HTMLInputElement>) => void;
  updateActiveImage: (patch: Partial<NotesImageItem>) => void;
  handleDeleteActiveImage: () => void;
  handleStartCropActiveImage: () => void;
}

export const NotesImagesTab: React.FC<Props> = ({
  data,
  images,
  activeImage,
  setSelectedImageId,
  fileInputRef,
  replaceFileInputRef,
  imageError,
  isDraggingFile,
  setIsDraggingFile,
  updateField,
  processAndAddImage,
  handleImageFileSelect,
  handleReplaceImageSelect,
  updateActiveImage,
  handleDeleteActiveImage,
  handleStartCropActiveImage,
}) => {
  const { language } = useLanguage();

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-4 shadow-xs">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 flex items-center space-x-1.5">
          <ImageIcon className="w-3.5 h-3.5 text-purple-600" />
          <span>{language === 'id' ? 'Foto & Gambar di Catatan' : 'Note Photo & Image Customization'}</span>
        </h3>

        {images.length > 0 && (
          <span className="text-[11px] font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-full border border-purple-200">
            {images.length} {language === 'id' ? 'Foto' : 'Image(s)'}
          </span>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onClick={(e) => {
          (e.target as HTMLInputElement).value = '';
        }}
        onChange={handleImageFileSelect}
      />
      <input
        ref={replaceFileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onClick={(e) => {
          (e.target as HTMLInputElement).value = '';
        }}
        onChange={handleReplaceImageSelect}
      />

      {imageError && <p role="alert" className="text-xs text-red-600">{imageError}</p>}

      {images.length === 0 ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDraggingFile(true);
          }}
          onDragLeave={() => setIsDraggingFile(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDraggingFile(false);
            const file = e.dataTransfer.files?.[0];
            if (file) processAndAddImage(file);
          }}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${
            isDraggingFile
              ? 'border-purple-500 bg-purple-50 scale-[1.01]'
              : 'border-slate-300 hover:border-purple-400 hover:bg-slate-50'
          }`}
        >
          <div className="w-11 h-11 mx-auto mb-2 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 shadow-xs">
            <Upload className="w-5 h-5" />
          </div>
          <p className="text-xs font-bold text-slate-800">
            {language === 'id' ? 'Klik atau Tarik Foto / Gambar ke Sini' : 'Click or Drag & Drop Image Here'}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">
            {language === 'id'
              ? 'Mendukung JPG, PNG, GIF, WebP. Bisa digeser bebas (drag & drop), diatur besar-kecil, & diberi outline.'
              : 'Supports JPG, PNG, WebP. Freely draggable, resizable with custom outline.'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center space-x-2 overflow-x-auto pb-1">
            {images.map((img, idx) => (
              <button
                key={img.id}
                type="button"
                onClick={() => setSelectedImageId(img.id)}
                className={`relative shrink-0 w-12 h-12 rounded-lg border-2 overflow-hidden transition-all cursor-pointer ${
                  activeImage?.id === img.id
                    ? 'border-purple-600 ring-2 ring-purple-400/40 scale-105 shadow-xs'
                    : 'border-slate-200 opacity-70 hover:opacity-100'
                }`}
              >
                <img src={img.url} alt={`Note item ${idx + 1}`} className="w-full h-full object-cover" />
                <span className="absolute bottom-0.5 right-0.5 bg-black/75 text-[9px] font-mono text-white px-1 rounded">
                  #{idx + 1}
                </span>
              </button>
            ))}

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="shrink-0 w-12 h-12 rounded-lg border-2 border-dashed border-slate-300 hover:border-purple-500 hover:bg-purple-50 flex flex-col items-center justify-center text-slate-500 hover:text-purple-600 transition-all cursor-pointer"
              title={language === 'id' ? 'Tambah Foto Lain' : 'Add Another Image'}
            >
              <Plus className="w-4 h-4" />
              <span className="text-[9px] font-bold mt-0.5">Tambah</span>
            </button>
          </div>

          {activeImage && (
            <div className="border border-slate-200 rounded-xl p-3 bg-slate-50/70 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200/80 pb-2.5">
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-purple-600" />
                  <span className="text-xs font-black text-slate-800">
                    {language === 'id' ? 'Pengaturan Foto Aktif' : 'Active Image Settings'}
                  </span>
                </div>

                <div className="flex items-center space-x-1.5">
                  <button
                    type="button"
                    onClick={handleStartCropActiveImage}
                    className="px-2 py-1 rounded-md text-[11px] font-bold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 shadow-xs flex items-center space-x-1 transition-all cursor-pointer"
                    title={language === 'id' ? 'Pangkas / Sesuaikan Foto' : 'Crop Image'}
                  >
                    <Crop className="w-3 h-3 text-purple-600" />
                    <span>Crop</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => replaceFileInputRef.current?.click()}
                    className="px-2 py-1 rounded-md text-[11px] font-bold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 shadow-xs flex items-center space-x-1 transition-all cursor-pointer"
                    title={language === 'id' ? 'Ganti Foto' : 'Replace Image'}
                  >
                    <Upload className="w-3 h-3 text-blue-600" />
                    <span>{language === 'id' ? 'Ganti' : 'Replace'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleDeleteActiveImage}
                    className="px-2 py-1 rounded-md text-[11px] font-bold text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 shadow-xs flex items-center space-x-1 transition-all cursor-pointer"
                    title={language === 'id' ? 'Hapus Foto Ini' : 'Delete Image'}
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>{language === 'id' ? 'Hapus' : 'Delete'}</span>
                  </button>
                </div>
              </div>

              <div className="space-y-3 bg-purple-50/60 border border-purple-200/90 rounded-xl p-3.5 shadow-2xs">
                <div className="flex items-center justify-between">
                  <label className="text-xs text-slate-800 font-bold flex items-center space-x-1.5">
                    <Layout className="w-3.5 h-3.5 text-purple-600" />
                    <span>{language === 'id' ? 'Jarak Spasi Foto & Teks (Spacing)' : 'Spacing between Image & Text'}</span>
                  </label>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                    {language === 'id' ? 'Auto-Wrap Aktif' : 'Auto-Wrap Active'}
                  </span>
                </div>

                <p className="text-[11px] text-slate-600 leading-relaxed">
                  {language === 'id'
                    ? 'Foto dapat digeser bebas ke mana saja di pratinjau tanpa batas area. Teks secara otomatis menyingkir dan menyesuaikan ruang di sekitar foto sesuai jarak spasi di bawah ini.'
                    : 'Drag the photo anywhere freely without boundary limits. Text automatically parts and flows around the photo respecting the spacing below.'}
                </p>

                <div className="space-y-1.5 pt-1">
                  <div className="flex justify-between items-center">
                    <label className="text-xs text-slate-800 font-bold flex items-center space-x-1">
                      <span>Spacing between Image & Text</span>
                    </label>
                    <span className="text-xs font-mono font-bold text-purple-700 bg-purple-100 px-2 py-0.5 rounded border border-purple-200">
                      {data.imageSpacing ?? 14}px
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={40}
                    step={2}
                    value={data.imageSpacing ?? 14}
                    onChange={(e) => updateField('imageSpacing', parseInt(e.target.value, 10))}
                    className="w-full accent-purple-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500 font-medium">
                    <span>0px (Menempel)</span>
                    <span>14px (Standar)</span>
                    <span>24px (Leluasa)</span>
                    <span>40px (Maksimal)</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-2.5 flex items-start space-x-2 text-[11px] text-purple-950 leading-relaxed">
                  <Sparkles className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">
                      {language === 'id' ? 'Interaktif Gaya Canva:' : 'Canva-Style Free Transform:'}
                    </span>{' '}
                    {language === 'id'
                      ? 'Tarik tepi samping untuk memanjangkan ke kanan/kiri, tarik tepi bawah/atas untuk memanjangkan ke bawah/atas, atau tarik bulatan sudut di pratinjau untuk resize bebas.'
                      : 'Drag the side edge handles to stretch horizontally, top/bottom handles to stretch vertically, or corner dots to resize freely.'}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="text-xs text-slate-800 font-bold flex items-center space-x-1.5">
                      <Maximize2 className="w-3.5 h-3.5 text-purple-600" />
                      <span>{language === 'id' ? 'Lebar Foto (Width)' : 'Image Width'}</span>
                    </label>
                    <span className="text-xs font-mono font-black text-purple-700 bg-purple-100 px-2 py-0.5 rounded-md border border-purple-200">
                      {activeImage.width}px ({Math.round((activeImage.width / 380) * 100)}%)
                    </span>
                  </div>

                  <input
                    type="range"
                    min={40}
                    max={380}
                    step={5}
                    value={activeImage.width}
                    onChange={(e) => updateActiveImage({ width: parseInt(e.target.value, 10) })}
                    className="w-full accent-purple-600 cursor-pointer"
                  />

                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { label: 'Kecil', width: 110 },
                      { label: 'Sedang', width: 150 },
                      { label: 'Besar', width: 200 },
                      { label: 'Penuh (Max)', width: 324 },
                    ].map((p) => (
                      <button
                        key={p.width}
                        type="button"
                        onClick={() => updateActiveImage({ width: p.width })}
                        className={`px-2 py-0.5 rounded text-[11px] font-bold border transition-all cursor-pointer ${
                          activeImage.width === p.width
                            ? 'bg-purple-600 text-white border-purple-600 shadow-xs'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {p.label} ({p.width}px)
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5 pt-1">
                  <div className="flex justify-between items-center">
                    <label className="text-xs text-slate-800 font-bold flex items-center space-x-1.5">
                      <Maximize2 className="w-3.5 h-3.5 text-purple-600" />
                      <span>{language === 'id' ? 'Tinggi Foto (Height)' : 'Image Height'}</span>
                    </label>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-mono font-black text-purple-700 bg-purple-100 px-2 py-0.5 rounded-md border border-purple-200">
                        {activeImage.height ? `${activeImage.height}px` : 'Auto'}
                      </span>
                      {activeImage.height !== undefined && (
                        <button
                          type="button"
                          onClick={() => updateActiveImage({ height: undefined })}
                          className="text-[10px] text-purple-600 hover:underline font-bold"
                        >
                          Reset Auto
                        </button>
                      )}
                    </div>
                  </div>

                  <input
                    type="range"
                    min={40}
                    max={500}
                    step={5}
                    value={activeImage.height || Math.round(activeImage.width * 0.75)}
                    onChange={(e) => updateActiveImage({ height: parseInt(e.target.value, 10) })}
                    className="w-full accent-purple-600 cursor-pointer"
                  />
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-200/80">
                <div className="flex justify-between items-center">
                  <label className="text-xs text-slate-800 font-bold flex items-center space-x-1.5">
                    <Move className="w-3.5 h-3.5 text-purple-600" />
                    <span>{language === 'id' ? 'Atur Posisi (Drag & Drop Bebas)' : 'Free Position (Drag & Drop)'}</span>
                  </label>
                  <span className="text-[11px] font-mono font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                    X: {activeImage.x}px | Y: {activeImage.y}px
                  </span>
                </div>

                <div className="bg-purple-50/80 border border-purple-200 rounded-lg p-2.5 flex items-start space-x-2 text-[11px] text-purple-900 leading-relaxed">
                  <Sparkles className="w-3.5 h-3.5 text-purple-600 shrink-0 mt-0.5" />
                  <span>
                    {language === 'id'
                      ? 'Geser foto langsung di layar pratinjau catatan tanpa batasan area (bebas hingga ke sudut atau tepi luar kotak). Teks di sekitarnya akan otomatis menyingkir rapi secara real-time.'
                      : 'Drag the photo directly on the preview canvas without boundary limits (freely to corners or outer edges). Text automatically wraps and avoids the photo in real-time.'}
                  </span>
                </div>

                <div className="grid grid-cols-5 gap-1 pt-1">
                  {[
                    { label: 'Kiri Atas', x: 0, y: 0 },
                    { label: 'Kanan Atas', x: Math.max(0, 380 - activeImage.width), y: 0 },
                    { label: 'Tengah Atas', x: Math.max(0, Math.round((380 - activeImage.width) / 2)), y: 0 },
                    { label: 'Tengah', x: Math.max(0, Math.round((380 - activeImage.width) / 2)), y: 140 },
                    { label: 'Kanan Bawah', x: Math.max(0, 380 - activeImage.width), y: 280 },
                  ].map((align) => (
                    <button
                      key={align.label}
                      type="button"
                      onClick={() => updateActiveImage({ x: align.x, y: align.y })}
                      className="py-1 px-1 bg-white border border-slate-200 hover:border-purple-400 hover:bg-purple-50 text-slate-700 hover:text-purple-900 rounded text-[10px] font-bold text-center transition-all cursor-pointer"
                    >
                      {align.label}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div>
                    <div className="flex justify-between text-[11px] mb-0.5 text-slate-600">
                      <span>Posisi X</span>
                      <span className="font-mono font-bold">{activeImage.x}px</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={380}
                      value={activeImage.x}
                      onChange={(e) => updateActiveImage({ x: parseInt(e.target.value, 10) })}
                      className="w-full accent-purple-600 cursor-pointer"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-[11px] mb-0.5 text-slate-600">
                      <span>Posisi Y</span>
                      <span className="font-mono font-bold">{activeImage.y}px</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={800}
                      value={activeImage.y}
                      onChange={(e) => updateActiveImage({ y: parseInt(e.target.value, 10) })}
                      className="w-full accent-purple-600 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-slate-200/80">
                <div className="flex items-center justify-between">
                  <label className="text-xs text-slate-800 font-bold flex items-center space-x-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={activeImage.hasOutline !== false}
                      onChange={(e) => updateActiveImage({ hasOutline: e.target.checked })}
                      className="w-4 h-4 rounded text-purple-600 accent-purple-600 cursor-pointer"
                    />
                    <span>{language === 'id' ? 'Aktifkan Outline (Garis Tepi Foto)' : 'Enable Image Outline (Border)'}</span>
                  </label>

                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    activeImage.hasOutline !== false
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                      : 'bg-slate-200 text-slate-600'
                  }`}>
                    {activeImage.hasOutline !== false ? 'AKTIF' : 'OFF'}
                  </span>
                </div>

                {activeImage.hasOutline !== false && (
                  <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-3">
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <label className="text-xs text-slate-700 font-semibold">
                          {language === 'id' ? 'Ketebalan Garis Tepi (Outline Width)' : 'Outline Thickness'}
                        </label>
                        <span className="text-xs font-mono font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                          {activeImage.outlineWidth || 4}px
                        </span>
                      </div>
                      <input
                        type="range"
                        min={1}
                        max={20}
                        value={activeImage.outlineWidth || 4}
                        onChange={(e) => updateActiveImage({ outlineWidth: parseInt(e.target.value, 10) })}
                        className="w-full accent-purple-600 cursor-pointer"
                      />
                      <div className="flex justify-between text-[10px] text-slate-400 mt-0.5">
                        <span>1px (Tipis)</span>
                        <span>4px (Standar)</span>
                        <span>10px (Tebal)</span>
                        <span>20px (Polaroid)</span>
                      </div>
                    </div>

                    <div>
                      <label className="text-xs text-slate-700 font-semibold block mb-1">
                        {language === 'id' ? 'Warna Garis Tepi (Outline Color)' : 'Outline Color'}
                      </label>
                      <div className="flex items-center space-x-2">
                        <input
                          type="color"
                          value={toHexForPicker(activeImage.outlineColor || '#FFFFFF')}
                          onChange={(e) => updateActiveImage({ outlineColor: e.target.value })}
                          className="w-9 h-9 rounded-lg border border-slate-300 cursor-pointer p-0.5"
                        />
                        <input
                          type="text"
                          value={activeImage.outlineColor || '#FFFFFF'}
                          onChange={(e) => updateActiveImage({ outlineColor: e.target.value })}
                          placeholder="#FFFFFF"
                          className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 font-mono focus:outline-none focus:ring-2 focus:ring-purple-500 uppercase"
                        />
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {OUTLINE_COLOR_SWATCHES.map((swatch) => (
                          <button
                            key={swatch.color}
                            type="button"
                            onClick={() => updateActiveImage({ outlineColor: swatch.color })}
                            title={swatch.label}
                            className={`w-6 h-6 rounded-md border transition-all cursor-pointer ${
                              (activeImage.outlineColor || '#FFFFFF').toUpperCase() === swatch.color.toUpperCase()
                                ? 'ring-2 ring-purple-500 scale-110 border-transparent shadow-xs'
                                : 'border-slate-300 hover:scale-105'
                            }`}
                            style={{ backgroundColor: swatch.color }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-200/80">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-xs text-slate-700 font-semibold">
                      {language === 'id' ? 'Kelengkungan Sudut' : 'Corner Radius'}
                    </label>
                    <span className="text-xs font-mono font-bold text-slate-800">
                      {activeImage.borderRadius ?? 0}px
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={40}
                    value={activeImage.borderRadius ?? 0}
                    onChange={(e) => updateActiveImage({ borderRadius: parseInt(e.target.value, 10) })}
                    className="w-full accent-purple-600 cursor-pointer"
                  />
                  <div className="flex space-x-1 mt-1">
                    {[
                      { label: 'Kotak (0)', rad: 0 },
                      { label: 'Rounded (12)', rad: 12 },
                      { label: 'Super (24)', rad: 24 },
                    ].map((r) => (
                      <button
                        key={r.rad}
                        type="button"
                        onClick={() => updateActiveImage({ borderRadius: r.rad })}
                        className={`px-1.5 py-0.5 rounded text-[10px] font-bold border transition-all cursor-pointer ${
                          (activeImage.borderRadius ?? 0) === r.rad
                            ? 'bg-purple-600 text-white border-purple-600'
                            : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {r.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-xs text-slate-700 font-semibold">
                      {language === 'id' ? 'Kemiringan (Rotasi)' : 'Rotation'}
                    </label>
                    <div className="flex items-center space-x-1">
                      <span className="text-xs font-mono font-bold text-slate-700">
                        {activeImage.rotation || 0}°
                      </span>
                      {activeImage.rotation !== 0 && (
                        <button
                          type="button"
                          onClick={() => updateActiveImage({ rotation: 0 })}
                          className="text-[10px] text-purple-600 hover:underline font-bold"
                        >
                          Reset
                        </button>
                      )}
                    </div>
                  </div>
                  <input
                    type="range"
                    min={-45}
                    max={45}
                    value={activeImage.rotation || 0}
                    onChange={(e) => updateActiveImage({ rotation: parseInt(e.target.value, 10) })}
                    className="w-full accent-purple-600 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 mt-0.5">
                    <span>-45°</span>
                    <span>0° (Tegak)</span>
                    <span>+45°</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
