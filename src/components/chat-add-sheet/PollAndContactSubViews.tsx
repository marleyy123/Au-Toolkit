import React from 'react';
import { BarChart3, Plus, Trash2, Upload, UserRound } from 'lucide-react';
import { ChatAddPayload, ChatAddPollOptionPayload } from './ChatAddSheetTypes';

interface PollSubViewProps {
  isId: boolean;
  isDark: boolean;
  sender: 'incoming' | 'outgoing';
  inputSurfaceClass: string;
  pollQuestion: string;
  setPollQuestion: (val: string) => void;
  pollAllowMultiple: boolean;
  setPollAllowMultiple: (val: boolean) => void;
  pollOptions: ChatAddPollOptionPayload[];
  setPollOptions: (opts: ChatAddPollOptionPayload[]) => void;
  onAdd: (payload: ChatAddPayload) => void;
  onClose: () => void;
}

export const PollSubView: React.FC<PollSubViewProps> = ({
  isId,
  isDark,
  sender,
  inputSurfaceClass,
  pollQuestion,
  setPollQuestion,
  pollAllowMultiple,
  setPollAllowMultiple,
  pollOptions,
  setPollOptions,
  onAdd,
  onClose,
}) => (
  <div className="px-3.5 pb-3.5 pt-1 flex flex-col gap-2 max-h-[270px] overflow-y-auto no-scrollbar">
    <input
      type="text"
      autoFocus
      value={pollQuestion}
      onChange={(e) => setPollQuestion(e.target.value)}
      placeholder={isId ? 'Ajukan pertanyaan...' : 'Ask a question...'}
      className={`w-full rounded-xl px-3 py-1.5 text-[12px] border outline-none ${inputSurfaceClass}`}
    />

    <div className="flex flex-col gap-1.5">
      {pollOptions.map((opt, idx) => (
        <div key={opt.id} className="flex items-center gap-1.5">
          <input
            type="text"
            value={opt.text}
            onChange={(e) => {
              const next = [...pollOptions];
              next[idx] = { ...next[idx], text: e.target.value };
              setPollOptions(next);
            }}
            placeholder={`${isId ? 'Opsi' : 'Option'} ${idx + 1}`}
            className={`flex-1 min-w-0 rounded-xl px-2.5 py-1.5 text-[11.5px] border outline-none ${inputSurfaceClass}`}
          />
          <input
            type="number"
            min={0}
            value={opt.votes}
            onChange={(e) => {
              const nextVal = Math.max(0, parseInt(e.target.value || '0', 10) || 0);
              const next = [...pollOptions];
              next[idx] = { ...next[idx], votes: nextVal, isVoted: nextVal > 0 };
              setPollOptions(next);
            }}
            title={isId ? 'Suara' : 'Votes'}
            className={`w-12 rounded-xl px-1.5 py-1.5 text-[11.5px] text-center border outline-none tabular-nums ${inputSurfaceClass}`}
          />
          {pollOptions.length > 2 && (
            <button
              type="button"
              onClick={() => setPollOptions(pollOptions.filter((_, i) => i !== idx))}
              className={`p-1.5 rounded-lg cursor-pointer ${
                isDark ? 'text-white/50 hover:text-rose-400 hover:bg-white/10' : 'text-slate-400 hover:text-rose-500 hover:bg-slate-100'
              }`}
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      ))}
    </div>

    <div className="flex items-center justify-between gap-2 pt-0.5">
      {pollOptions.length < 6 ? (
        <button
          type="button"
          onClick={() =>
            setPollOptions([
              ...pollOptions,
              { id: `opt-${Date.now()}-${pollOptions.length + 1}`, text: '', votes: 0, isVoted: false },
            ])
          }
          className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold flex items-center gap-1 cursor-pointer ${
            isDark ? 'bg-white/10 hover:bg-white/15 text-white/85' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
          }`}
        >
          <Plus className="w-3 h-3" />
          <span>{isId ? 'Tambah opsi' : 'Add option'}</span>
        </button>
      ) : (
        <span />
      )}

      <label className={`flex items-center gap-1.5 text-[11px] font-medium cursor-pointer ${isDark ? 'text-white/80' : 'text-slate-700'}`}>
        <input
          type="checkbox"
          checked={pollAllowMultiple}
          onChange={(e) => setPollAllowMultiple(e.target.checked)}
          className="rounded accent-[#00A884] cursor-pointer w-3.5 h-3.5"
        />
        <span>{isId ? 'Pilih banyak' : 'Multiple answers'}</span>
      </label>
    </div>

    <button
      type="button"
      onClick={() => {
        const cleanedOptions = pollOptions.map((o, idx) => ({
          ...o,
          text: o.text.trim() || `${isId ? 'Opsi' : 'Option'} ${idx + 1}`,
          votes: Math.max(0, o.votes || 0),
        }));
        onAdd({
          type: 'poll',
          sender,
          pollQuestion: pollQuestion.trim() || (isId ? 'Pertanyaan polling' : 'Poll question'),
          pollAllowMultiple,
          pollOptions: cleanedOptions,
        });
        onClose();
      }}
      className="w-full py-2 rounded-xl bg-[#00A884] hover:brightness-110 text-white text-[12px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
    >
      <BarChart3 className="w-3.5 h-3.5" />
      <span>{isId ? 'Kirim Polling' : 'Send Poll'}</span>
    </button>
  </div>
);

interface ContactSubViewProps {
  isId: boolean;
  isDark: boolean;
  sender: 'incoming' | 'outgoing';
  inputSurfaceClass: string;
  contactAvatarInputId: string;
  contactNameInput: string;
  setContactNameInput: (val: string) => void;
  contactPhoneInput: string;
  setContactPhoneInput: (val: string) => void;
  contactAvatarInput: string;
  setContactAvatarInput: (val: string) => void;
  contactTypeInput: 'registered' | 'unregistered';
  setContactTypeInput: (val: 'registered' | 'unregistered') => void;
  onAdd: (payload: ChatAddPayload) => void;
  onClose: () => void;
}

export const ContactSubView: React.FC<ContactSubViewProps> = ({
  isId,
  isDark,
  sender,
  inputSurfaceClass,
  contactAvatarInputId,
  contactNameInput,
  setContactNameInput,
  contactPhoneInput,
  setContactPhoneInput,
  contactAvatarInput,
  setContactAvatarInput,
  contactTypeInput,
  setContactTypeInput,
  onAdd,
  onClose,
}) => (
  <div className="px-3.5 pb-3.5 pt-1 flex flex-col gap-2">
    <div className="flex items-center gap-2.5">
      <label
        htmlFor={contactAvatarInputId}
        className={`w-11 h-11 rounded-full border border-dashed flex items-center justify-center shrink-0 overflow-hidden cursor-pointer relative ${
          isDark
            ? 'border-white/25 bg-white/8 hover:bg-white/14 text-white/75'
            : 'border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-600'
        }`}
        title={isId ? 'Unggah foto profil kontak' : 'Upload contact avatar'}
      >
        {contactAvatarInput ? (
          <img src={contactAvatarInput} alt="Contact avatar" className="w-full h-full object-cover" />
        ) : (
          <Upload className="w-4 h-4" />
        )}
      </label>
      <div className="flex-1 min-w-0 flex flex-col gap-1.5">
        <input
          type="text"
          autoFocus
          value={contactNameInput}
          onChange={(e) => setContactNameInput(e.target.value)}
          placeholder={isId ? 'Nama Kontak' : 'Contact Name'}
          className={`w-full rounded-xl px-3 py-1.5 text-[12px] border outline-none ${inputSurfaceClass}`}
        />
        <input
          type="text"
          value={contactPhoneInput}
          onChange={(e) => setContactPhoneInput(e.target.value)}
          placeholder={isId ? 'Nomor HP (opsional, mis. +62 812-...)' : 'Phone (optional, e.g. +62 812-...)'}
          className={`w-full rounded-xl px-3 py-1.5 text-[11.5px] border outline-none ${inputSurfaceClass}`}
        />
      </div>
    </div>

    <div className="flex items-center justify-between gap-2">
      <div className={`flex-1 flex items-center p-0.5 rounded-lg text-[11px] font-semibold ${isDark ? 'bg-white/10' : 'bg-slate-100'}`}>
        <button
          type="button"
          onClick={() => setContactTypeInput('registered')}
          className={`flex-1 py-1 rounded-md cursor-pointer transition-all ${
            contactTypeInput === 'registered'
              ? isDark ? 'bg-white text-black' : 'bg-white text-slate-900 shadow-xs'
              : isDark ? 'text-white/65' : 'text-slate-500'
          }`}
        >
          {isId ? 'Terdaftar' : 'Registered'}
        </button>
        <button
          type="button"
          onClick={() => setContactTypeInput('unregistered')}
          className={`flex-1 py-1 rounded-md cursor-pointer transition-all ${
            contactTypeInput === 'unregistered'
              ? isDark ? 'bg-white text-black' : 'bg-white text-slate-900 shadow-xs'
              : isDark ? 'text-white/65' : 'text-slate-500'
          }`}
        >
          {isId ? 'Tidak terdaftar' : 'Unregistered'}
        </button>
      </div>
      {contactAvatarInput && (
        <button
          type="button"
          onClick={() => setContactAvatarInput('')}
          className={`px-2 py-1 rounded-lg text-[10.5px] font-medium cursor-pointer ${
            isDark ? 'bg-white/10 text-white/75' : 'bg-slate-100 text-slate-600'
          }`}
        >
          {isId ? 'Hapus foto' : 'Clear photo'}
        </button>
      )}
    </div>

    <button
      type="button"
      onClick={() => {
        onAdd({
          type: 'contact',
          sender,
          sharedContactName: contactNameInput.trim() || (isId ? 'Nama' : 'Name'),
          sharedContactPhone: contactPhoneInput.trim(),
          sharedContactAvatar: contactAvatarInput,
          sharedContactType: contactTypeInput,
        });
        onClose();
      }}
      className="w-full py-2 rounded-xl bg-[#0EA5E9] hover:brightness-110 text-white text-[12px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
    >
      <UserRound className="w-3.5 h-3.5" />
      <span>{isId ? 'Kirim Kontak' : 'Send Contact'}</span>
    </button>
  </div>
);
