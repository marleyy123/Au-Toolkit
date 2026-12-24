import React from 'react';
import { Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { TikTokLiveData, TikTokLiveProduct } from '../../../../../types';
import { ImageUploader } from '../../../../../components/FormControls';
import { useLanguage } from '../../../../../context/LanguageContext';

interface Props {
  data: TikTokLiveData;
  updateField: <K extends keyof TikTokLiveData>(field: K, value: TikTokLiveData[K]) => void;
  products: TikTokLiveProduct[];
  activeProductId: string;
  activeProduct: TikTokLiveProduct;
  handleUpdateProduct: (id: string, updates: Partial<TikTokLiveProduct>) => void;
  handleAddProduct: () => void;
  handleDeleteProduct: (id: string) => void;
}

export const TikTokLiveShopTab: React.FC<Props> = ({
  data,
  updateField,
  products,
  activeProductId,
  activeProduct,
  handleUpdateProduct,
  handleAddProduct,
  handleDeleteProduct,
}) => {
  const { language } = useLanguage();
  const isId = language === 'id';

  const productTitleValue = activeProduct.title || '';
  const productPriceValue = activeProduct.price || '';
  const productOriginalPriceValue = activeProduct.originalPrice || '';
  const productDiscountValue = activeProduct.discount || '';
  const productSubtitleValue = activeProduct.subtitle || '';
  const productHotBadgeValue = activeProduct.hotBadge || '';
  const productButtonTextValue = activeProduct.buttonText || '';

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-xs space-y-4">
      <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800 flex-wrap gap-2">
        <div className="flex items-center space-x-2">
          <ShoppingBag className="w-4 h-4 text-amber-500" />
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">
            {isId ? '4. LIVE Shopping / Keranjang Kuning (TikTok Shop)' : '4. LIVE Shopping / Yellow Cart (TikTok Shop)'}
          </h3>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <div className="p-3.5 bg-yellow-400/20 dark:bg-yellow-500/25 border-2 border-yellow-400 dark:border-yellow-400 rounded-2xl space-y-2.5 shadow-xs">
          <div className="flex items-center justify-between">
            <label className="flex items-center space-x-2 text-xs font-bold text-yellow-950 dark:text-yellow-100 cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(data.showYellowCart)}
                onChange={(e) => updateField('showYellowCart', e.target.checked)}
                className="rounded text-amber-500 accent-amber-500"
              />
              <span>{isId ? 'Tampilkan Keranjang Kuning' : 'Show Yellow Cart'}</span>
            </label>
            <span className="text-[10px] font-black bg-yellow-400 text-yellow-950 px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-2xs">
              Yellow Cart
            </span>
          </div>

          {data.showYellowCart && (
            <div className="space-y-2 pt-1.5 border-t border-yellow-400/50 dark:border-yellow-400/40">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[11px] font-bold text-yellow-950 dark:text-yellow-100 block mb-1">
                    {isId ? 'Jumlah Item (Badge)' : 'Cart Item Count'}
                  </label>
                  <input
                    type="text"
                    value={data.cartItemCount || ''}
                    onChange={(e) => updateField('cartItemCount', e.target.value)}
                    placeholder="6"
                    className="w-full bg-white dark:bg-slate-900 border border-yellow-400/80 dark:border-yellow-500/80 rounded-lg px-2.5 py-1.5 text-xs outline-none focus:ring-2 focus:ring-yellow-500 font-semibold"
                  />
                </div>
                <div className="flex flex-col justify-end">
                  <label className="flex items-center space-x-1.5 text-[11px] font-semibold text-yellow-950 dark:text-yellow-200 pb-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={data.showCartBadge !== false}
                      onChange={(e) => updateField('showCartBadge', e.target.checked)}
                      className="rounded text-amber-500 accent-amber-500"
                    />
                    <span>{isId ? 'Badge Angka' : 'Count Badge'}</span>
                  </label>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="p-3.5 bg-red-400/20 dark:bg-red-500/25 border-2 border-red-500 dark:border-red-500 rounded-2xl space-y-2.5 shadow-xs">
          <div className="flex items-center justify-between">
            <label className="flex items-center space-x-2 text-xs font-bold text-slate-900 dark:text-slate-100 cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(data.showProductCard)}
                onChange={(e) => updateField('showProductCard', e.target.checked)}
                className="rounded text-red-600 accent-red-600 cursor-pointer"
              />
              <span className="text-slate-900 dark:text-slate-100 font-bold">Show Product Card</span>
            </label>
            <span className="text-[10px] font-black bg-red-400 dark:bg-red-500 text-black dark:text-black px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-2xs">
              Product Card
            </span>
          </div>

          <p className="text-[11px] text-slate-900 dark:text-slate-100 leading-relaxed font-medium">
            Shopping product card overlay above the bottom bar with Buy button and Hot badge.
          </p>
        </div>
      </div>

      {(data.showProductCard || data.showYellowCart) && (
        <div className="pt-2 space-y-3 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <label className="text-xs font-bold text-slate-800 dark:text-slate-200">
              {isId ? 'Daftar Produk Belanja' : 'Shopping Products List'} ({products.length})
            </label>
            <button
              type="button"
              onClick={handleAddProduct}
              className="text-[11px] font-bold text-purple-600 hover:text-purple-700 dark:text-purple-400 cursor-pointer flex items-center gap-1 bg-purple-50 dark:bg-purple-950/40 px-2.5 py-1 rounded-lg border border-purple-200 dark:border-purple-800"
            >
              <Plus className="w-3 h-3" />
              <span>{isId ? 'Tambah Produk' : 'Add Product'}</span>
            </button>
          </div>

          {products.length > 1 && (
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {products.map((prod, pIdx) => {
                const isActive = prod.id === activeProductId;
                return (
                  <div
                    key={prod.id}
                    className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-semibold cursor-pointer shrink-0 transition-all ${
                      isActive
                        ? 'bg-purple-50 dark:bg-purple-950/40 border-purple-400 dark:border-purple-600 text-purple-700 dark:text-purple-300 shadow-xs ring-1 ring-purple-400'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-100'
                    }`}
                    onClick={() => updateField('activeProductId', prod.id)}
                  >
                    <span>#{pIdx + 1} {prod.title ? prod.title.slice(0, 15) + '...' : 'Produk'}</span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-purple-600 animate-pulse" />}
                    {products.length > 1 && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteProduct(prod.id);
                        }}
                        className="ml-1 text-slate-400 hover:text-rose-500 p-0.5 rounded cursor-pointer"
                        title="Hapus produk"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {activeProduct && (
            <div className="p-3.5 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-2xl space-y-3">
              <div className="space-y-1 pb-1.5 border-b border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <span
                      className="w-5 h-5 rounded-full bg-purple-600 text-white text-[11px] font-bold flex items-center justify-center shadow-xs shrink-0"
                      title={isId ? 'Sedang aktif di preview' : 'Active in preview'}
                    >
                      ✓
                    </span>
                    <span className="text-xs font-bold text-black dark:text-black">
                      {isId ? 'Produk Aktif di Preview' : 'Active Product in Preview'}
                    </span>
                  </span>
                  <span className="text-[10px] font-bold bg-red-500 dark:bg-red-600 text-white px-2.5 py-0.5 rounded-full shadow-2xs">
                    {isId ? 'Ditampilkan di Layar' : 'Displayed on Screen'}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400 pl-7 leading-normal">
                  {isId
                    ? 'Bulatan centang ungu ini menandakan bahwa kartu produk ini yang sedang aktif dan ditampilkan di layar preview TikTok LIVE.'
                    : 'This purple checkmark circle indicates that this product card is currently active and displayed on the TikTok LIVE preview screen.'}
                </p>
              </div>

              <ImageUploader
                label={isId ? 'Foto Produk (Product Image)' : 'Product Image'}
                value={activeProduct.image || ''}
                onChange={(img) => handleUpdateProduct(activeProduct.id, { image: img })}
              />

              <div>
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                  {isId ? 'Judul Produk (Product Title)' : 'Product Title'}
                </label>
                <input
                  type="text"
                  value={productTitleValue}
                  onChange={(e) => handleUpdateProduct(activeProduct.id, { title: e.target.value })}
                  placeholder="Kaos Polos Motif Bergaris New Lo..."
                  className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-purple-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                    {isId ? 'Harga Utama (Price)' : 'Product Price'}
                  </label>
                  <input
                    type="text"
                    value={productPriceValue}
                    onChange={(e) => handleUpdateProduct(activeProduct.id, { price: e.target.value })}
                    placeholder="Rp16.476"
                    className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-purple-500 outline-none font-bold"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                    {isId ? 'Harga Coret (Original Price)' : 'Original Price'}
                  </label>
                  <input
                    type="text"
                    value={productOriginalPriceValue}
                    onChange={(e) => handleUpdateProduct(activeProduct.id, { originalPrice: e.target.value })}
                    placeholder="Rp19.850"
                    className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-purple-500 outline-none text-slate-500"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                    {isId ? 'Diskon (Discount %)' : 'Discount %'}
                  </label>
                  <input
                    type="text"
                    value={productDiscountValue}
                    onChange={(e) => handleUpdateProduct(activeProduct.id, { discount: e.target.value })}
                    placeholder="-17%"
                    className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-purple-500 outline-none text-[#fe2c55] font-normal"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                    {isId ? 'Subjudul (Subtitle)' : 'Product Subtitle'}
                  </label>
                  <input
                    type="text"
                    value={productSubtitleValue}
                    onChange={(e) => handleUpdateProduct(activeProduct.id, { subtitle: e.target.value })}
                    placeholder="Try before you buy"
                    className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-purple-500 outline-none text-amber-700 dark:text-amber-400"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                    {isId ? 'Badge Hot (🔥 Hot Badge)' : 'Hot Badge'}
                  </label>
                  <input
                    type="text"
                    value={productHotBadgeValue}
                    onChange={(e) => handleUpdateProduct(activeProduct.id, { hotBadge: e.target.value })}
                    placeholder="Hot 205"
                    className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-purple-500 outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block mb-1">
                    {isId ? 'Teks Tombol (Button Text)' : 'Button Text'}
                  </label>
                  <input
                    type="text"
                    value={productButtonTextValue}
                    onChange={(e) => handleUpdateProduct(activeProduct.id, { buttonText: e.target.value })}
                    placeholder="Buy"
                    className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-purple-500 outline-none font-bold"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
