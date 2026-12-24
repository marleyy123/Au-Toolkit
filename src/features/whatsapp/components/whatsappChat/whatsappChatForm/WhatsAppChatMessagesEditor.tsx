import React, { useState } from 'react';
import { WhatsAppChatData, WhatsAppChatMessage } from '../../../../../types';
import {
  Smile,
  Image as ImageIcon,
  Calendar,
  Mail,
  ShieldAlert,
  User,
  MessageSquare,
  Mic,
} from 'lucide-react';
import { useLanguage } from '../../../../../context/LanguageContext';
import { useTheme } from '../../../../../context/ThemeContext';
import {
  ChatFormQuickAddBar,
  QuickAddCallIcon,
  QuickAddMissedCallIcon,
  QuickAddMissedVideoIcon,
  QuickAddVideoCallIcon,
} from '../../../../../components/ChatFormQuickAddBar';
import { voiceNoteDefaults } from '../../../voiceNote';
import { isWhatsAppMessageDivider, resolveWhatsAppGroupSenders } from '../../../messageSenders';
import type { ChatSectionProps } from './whatsAppChatFormTypes';
import { WhatsAppChatDateDividerEditor } from './WhatsAppChatDateDividerEditor';
import { WhatsAppChatUnreadDividerEditor } from './WhatsAppChatUnreadDividerEditor';
import { WhatsAppChatSystemMessageEditor } from './WhatsAppChatSystemMessageEditor';
import { WhatsAppChatMessageEditor } from './WhatsAppChatMessageEditor';
import { SAMPLE_STICKERS } from './whatsAppChatFormConstants';
import { getLastMessageTime, cascadeMessageTime } from '../../../../../utils/chatTimeUtils';
export const WhatsAppChatMessagesEditor: React.FC<ChatSectionProps> = ({ data, onChange }) => {
  const { isId } = useLanguage();
  const { isDark: isEditorDark } = useTheme();
  const [openSenderNameIds, setOpenSenderNameIds] = useState<Record<string, boolean>>({});
  const [openReplyBoxIds, setOpenReplyBoxIds] = useState<Record<string, boolean>>({});
  const updateField = <K extends keyof WhatsAppChatData>(key: K, value: WhatsAppChatData[K]) => {
    onChange({ ...data, [key]: value });
  };
  // Add Message
  const handleAddMessage = (sender: 'incoming' | 'outgoing', type: 'text' | 'image' | 'sticker' | 'voice_note' | 'contact' = 'text') => {
    const lastMessage = data.isGroupChat ? resolveWhatsAppGroupSenders(data.messages || []).at(-1) : undefined;
    const previous = lastMessage && !isWhatsAppMessageDivider(lastMessage) ? lastMessage : undefined;
    const defaultTime = getLastMessageTime(data.messages, '12.00');
    const newMessage: WhatsAppChatMessage = {
      id: 'wa-msg-' + Date.now(),
      sender,
      type,
      ...(type === 'voice_note' ? voiceNoteDefaults() : {}),
      text: type === 'text' ? '' : '',
      imageUrl: '',
      imageUrls: type === 'image' ? [''] : [],
      stickerUrl: type === 'sticker' ? SAMPLE_STICKERS[0].url : '',
      time: defaultTime,
      isRead: true,
      senderName: sender === 'incoming' && previous?.sender === 'incoming' ? previous.senderName : undefined,
      senderColor: sender === 'incoming' && previous?.sender === 'incoming' ? previous.senderColor : undefined,
    };
    updateField('messages', [...(data.messages || []), newMessage]);
  };

  // Update Message
  const handleUpdateMessage = (index: number, updatedField: Partial<WhatsAppChatMessage>) => {
    let updatedMsgs = [...(data.messages || [])];
    if (updatedField.time !== undefined && updatedField.time !== updatedMsgs[index]?.time) {
      updatedMsgs[index] = { ...updatedMsgs[index], ...updatedField };
      updatedMsgs = cascadeMessageTime(updatedMsgs, index, updatedField.time);
    } else {
      updatedMsgs[index] = { ...updatedMsgs[index], ...updatedField };
    }
    updateField('messages', updatedMsgs);
  };

  // Delete Message
  const handleRemoveMessage = (index: number) => {
    const updatedMsgs = (data.messages || []).filter((_, i) => i !== index);
    updateField('messages', updatedMsgs);
  };

  // Reorder Messages
  const handleMoveMessage = (index: number, direction: 'up' | 'down') => {
    const messages = [...(data.messages || [])];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= messages.length) return;
    const temp = messages[index];
    messages[index] = messages[targetIndex];
    messages[targetIndex] = temp;
    updateField('messages', messages);
  };
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-4 shadow-xs">
      <div className="border-b border-slate-100 pb-3">
        <ChatFormQuickAddBar
          isDark={isEditorDark}
          leftLabel={isId ? 'Kiri (Mereka)' : 'You'}
          rightLabel={isId ? 'Kanan (Saya)' : 'Me'}
          items={[
            { id: 'text', label: isId ? 'Pesan' : 'Message', bg: '#7c3aed', icon: <MessageSquare className="w-4.5 h-4.5" /> },
            { id: 'image', label: isId ? 'Foto' : 'Photo', bg: '#2563eb', icon: <ImageIcon className="w-4.5 h-4.5" /> },
            { id: 'voice_note', label: isId ? 'Suara' : 'Voice', bg: '#0d9488', icon: <Mic className="w-4.5 h-4.5" /> },
            { id: 'contact', label: isId ? 'Kontak' : 'Contact', bg: '#0284c7', icon: <User className="w-4.5 h-4.5" /> },
            { id: 'sticker', label: isId ? 'Stiker' : 'Sticker', bg: '#ec4899', icon: <Smile className="w-4.5 h-4.5" /> },
            { id: 'voice_call', label: isId ? 'Panggilan' : 'Call', bg: '#059669', icon: <QuickAddCallIcon /> },
            { id: 'video_call', label: isId ? 'Video Call' : 'Video Call', bg: '#64748b', icon: <QuickAddVideoCallIcon bg="#64748b" /> },
            { id: 'missed_voice_call', label: isId ? 'Tak Terjawab' : 'Missed', bg: '#e11d48', icon: <QuickAddMissedCallIcon /> },
            { id: 'missed_video_call', label: isId ? 'Vid Tak Terjawab' : 'Missed Vid', bg: '#dc2626', icon: <QuickAddMissedVideoIcon bg="#dc2626" /> },
            { id: 'date_divider', label: isId ? 'Tanggal' : 'Date', bg: '#059669', icon: <Calendar className="w-4.5 h-4.5" />, requiresSide: false },
            { id: 'unread_divider', label: isId ? 'Belum Dibaca' : 'Unread', bg: '#047857', icon: <Mail className="w-4.5 h-4.5" />, requiresSide: false },
            { id: 'system', label: isId ? 'Sistem' : 'System', bg: '#d97706', icon: <ShieldAlert className="w-4.5 h-4.5" />, requiresSide: false },
          ]}
          onAdd={(id, side) => {
            if (id === 'date_divider') {
              const newMessage: WhatsAppChatMessage = {
                id: 'wa-date-' + Date.now(),
                sender: 'system',
                type: 'date_divider',
                text: isId ? 'Hari ini' : 'Today',
                time: '',
              };
              updateField('messages', [...(data.messages || []), newMessage]);
              return;
            }
            if (id === 'unread_divider') {
              const newMessage: WhatsAppChatMessage = {
                id: 'wa-unread-' + Date.now(),
                sender: 'system',
                type: 'unread_divider',
                text: isId ? '1 PESAN BELUM DIBACA' : '1 UNREAD MESSAGE',
                unreadDividerStyle: data.unreadDividerStyle || 'banner',
                unreadDividerGap: data.unreadDividerGap ?? 14,
                unreadDividerPadding: data.unreadDividerPadding ?? 4.5,
                time: '',
              };
              updateField('messages', [...(data.messages || []), newMessage]);
              return;
            }
            if (id === 'system') {
              const newMessage: WhatsAppChatMessage = {
                id: 'wa-sys-' + Date.now(),
                sender: 'system',
                type: 'system',
                text: 'You blocked this contact.',
                systemAction: 'blocked',
                systemGap: 12,
                time: '',
              };
              updateField('messages', [...(data.messages || []), newMessage]);
              return;
            }
            if (id === 'voice_call') {
              const newMessage: WhatsAppChatMessage = {
                id: 'wa-msg-' + Date.now(),
                sender: side,
                type: 'voice_call',
                text: isId ? 'Panggilan suara' : 'Voice call',
                voiceDuration: '0:42',
                time: getLastMessageTime(data.messages, '12.00'),
                isRead: true,
                senderName: data.isGroupChat && side === 'incoming' ? 'Siti' : undefined,
                senderColor: '#E542A3',
              };
              updateField('messages', [...(data.messages || []), newMessage]);
              return;
            }
            if (id === 'video_call') {
              const newMessage: WhatsAppChatMessage = {
                id: 'wa-msg-' + Date.now(),
                sender: side,
                type: 'video_call',
                text: isId ? 'Panggilan video' : 'Video call',
                voiceDuration: '1:15',
                time: getLastMessageTime(data.messages, '12.00'),
                isRead: true,
                senderName: data.isGroupChat && side === 'incoming' ? 'Budi' : undefined,
                senderColor: '#2196F3',
              };
              updateField('messages', [...(data.messages || []), newMessage]);
              return;
            }
            if (id === 'missed_voice_call') {
              const newMessage: WhatsAppChatMessage = {
                id: 'wa-msg-' + Date.now(),
                sender: side,
                type: 'missed_voice_call',
                text: isId ? 'Panggilan suara tak terjawab' : 'Missed voice call',
                time: '',
                senderName: data.isGroupChat && side === 'incoming' ? 'Siti' : undefined,
                senderColor: '#E542A3',
              };
              updateField('messages', [...(data.messages || []), newMessage]);
              return;
            }
            if (id === 'missed_video_call') {
              const newMessage: WhatsAppChatMessage = {
                id: 'wa-msg-' + Date.now(),
                sender: side,
                type: 'missed_video_call',
                text: isId ? 'Panggilan video tak terjawab' : 'Missed video call',
                time: '',
                senderName: data.isGroupChat && side === 'incoming' ? 'Budi' : undefined,
                senderColor: '#2196F3',
              };
              updateField('messages', [...(data.messages || []), newMessage]);
              return;
            }
            handleAddMessage(side, id as 'text' | 'image' | 'sticker' | 'voice_note' | 'contact');
          }}
        />
      </div>

      {/* Message Items List */}
      <div className="space-y-3">
        {(data.messages || []).length === 0 ? (
          <div className="text-center py-6 border border-dashed border-slate-200 rounded-xl bg-slate-50 text-slate-400 text-xs font-medium">
            No messages added yet. Click the buttons above to add text, photo, sticker, date divider, or missed call blocks.
          </div>
        ) : (
          data.messages.map((msg, index) => {
            const msgType = msg.type || (msg.stickerUrl ? 'sticker' : msg.imageUrl ? 'image' : 'text');
            const Editor = msgType === 'date_divider' ? WhatsAppChatDateDividerEditor
              : msgType === 'unread_divider' ? WhatsAppChatUnreadDividerEditor
                : msgType === 'system' ? WhatsAppChatSystemMessageEditor
                  : WhatsAppChatMessageEditor;
            const editorProps = {
              data, onChange, msg, index,
              openSenderNameIds, setOpenSenderNameIds, openReplyBoxIds, setOpenReplyBoxIds,
              handleUpdateMessage, handleRemoveMessage, handleMoveMessage,
            };
            return <Editor key={msg.id} {...editorProps} />;
          })
        )}
      </div>
    </div>
  );
};
