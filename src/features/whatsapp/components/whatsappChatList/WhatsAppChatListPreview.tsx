import React from 'react';
import { DEFAULT_AVATAR } from '../../../../data/defaultTemplates';
import { WhatsAppChatListData } from './WhatsAppChatListForm';
import { InlineEditableText } from '../../../../components/InlinePreviewControls';
import { Camera, Plus, Search, MoreHorizontal, Pin, CheckCheck, MessageCircle, Users, Phone, CircleDashed } from 'lucide-react';

interface Props {
  data: WhatsAppChatListData;
  previewRef?: React.RefObject<HTMLDivElement | null>;
  onChange?: (updated: WhatsAppChatListData) => void;
}

export const WhatsAppChatListPreview: React.FC<Props> = ({ data, previewRef, onChange }) => {
  const isDark = (data?.theme || 'dark') === 'dark';
  const chats = data?.chats?.length
    ? data.chats
    : [
        { id: '1', name: 'Alex AU', avatar: DEFAULT_AVATAR, lastMessage: 'See you at 7!', time: '10:42', unreadCount: 2, isPinned: true },
        { id: '2', name: 'Mina Kim', avatar: DEFAULT_AVATAR, lastMessage: 'Sent you the files.', time: '09:15', isRead: true },
        { id: '3', name: 'Group Project', avatar: DEFAULT_AVATAR, lastMessage: 'Jaden: Sounds good', time: 'Yesterday', unreadCount: 5 },
      ];

  return (
    <div
      ref={previewRef}
      id="export-wa-chat-list"
      className={`w-[380px] min-w-[380px] max-w-[380px] mx-auto font-sans select-none overflow-hidden flex flex-col ${
        isDark ? 'bg-[#0b141a] text-[#e9edef]' : 'bg-white text-[#111b21]'
      }`}
      style={{ borderRadius: 'var(--preview-corner-radius, 0px)' }}
    >
      {/* Top Bar */}
      <div className="px-4 pt-4 pb-2 flex items-center justify-between">
        <MoreHorizontal className="w-6 h-6" />
        <div className="flex items-center gap-3">
          <Camera className="w-6 h-6" />
          <div className="w-7 h-7 rounded-full bg-[#00a884] text-white flex items-center justify-center">
            <Plus className="w-4 h-4" />
          </div>
        </div>
      </div>

      <div className="px-4 pb-2">
        <h2 className="text-[28px] font-extrabold tracking-tight">
          <InlineEditableText
            value={data?.headerTitle || 'Chats'}
            onChange={onChange ? (v) => onChange({ ...data, headerTitle: v }) : undefined}
          />
        </h2>
      </div>

      {/* Search */}
      <div className="px-4 pb-3">
        <div className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm ${isDark ? 'bg-[#1f2c34] text-[#8696a0]' : 'bg-[#f0f2f5] text-[#54656f]'}`}>
          <Search className="w-4 h-4" />
          <span>Ask Meta AI or Search</span>
        </div>
      </div>

      {/* Chat Rows */}
      <div className="flex-1 divide-y divide-transparent min-h-[300px]">
        {chats.map((c, idx) => (
          <div key={c.id || idx} className="px-4 py-2.5 flex items-center gap-3">
            <img src={c.avatar || DEFAULT_AVATAR} alt="" className="w-12 h-12 rounded-full object-cover shrink-0" />
            <div className={`flex-1 min-w-0 pb-2.5 border-b ${isDark ? 'border-white/5' : 'border-black/5'}`}>
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-[15px] truncate">
                  <InlineEditableText
                    value={c.name}
                    onChange={
                      onChange
                        ? (v) => {
                            const next = [...chats];
                            next[idx] = { ...next[idx], name: v };
                            onChange({ ...data, chats: next });
                          }
                        : undefined
                    }
                  />
                </span>
                <span className={`text-xs shrink-0 ${c.unreadCount ? 'text-[#00a884] font-semibold' : isDark ? 'text-[#8696a0]' : 'text-[#667781]'}`}>
                  {c.time}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 mt-0.5">
                <div className={`text-[13.5px] truncate flex items-center gap-1 ${isDark ? 'text-[#8696a0]' : 'text-[#667781]'}`}>
                  {c.isRead && <CheckCheck className="w-4 h-4 text-[#53bdeb] shrink-0" />}
                  <InlineEditableText
                    value={c.lastMessage}
                    onChange={
                      onChange
                        ? (v) => {
                            const next = [...chats];
                            next[idx] = { ...next[idx], lastMessage: v };
                            onChange({ ...data, chats: next });
                          }
                        : undefined
                    }
                  />
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {c.isPinned && <Pin className={`w-3.5 h-3.5 ${isDark ? 'text-[#8696a0]' : 'text-[#667781]'}`} />}
                  {!!c.unreadCount && c.unreadCount > 0 && (
                    <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-[#00a884] text-[#0b141a] text-[11px] font-bold flex items-center justify-center">
                      {c.unreadCount}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Tab Bar */}
      <div className={`px-6 py-2.5 border-t flex items-center justify-between text-[10px] font-semibold ${isDark ? 'bg-[#101a20] border-white/10 text-[#8696a0]' : 'bg-[#f7f8fa] border-black/10 text-[#54656f]'}`}>
        <div className="flex flex-col items-center gap-0.5">
          <CircleDashed className="w-5 h-5" />
          <span>Updates</span>
        </div>
        <div className="flex flex-col items-center gap-0.5">
          <Phone className="w-5 h-5" />
          <span>Calls</span>
        </div>
        <div className="flex flex-col items-center gap-0.5">
          <Users className="w-5 h-5" />
          <span>Communities</span>
        </div>
        <div className={`flex flex-col items-center gap-0.5 ${isDark ? 'text-white' : 'text-[#00a884]'}`}>
          <MessageCircle className="w-5 h-5" />
          <span>Chats</span>
        </div>
      </div>
    </div>
  );
};
