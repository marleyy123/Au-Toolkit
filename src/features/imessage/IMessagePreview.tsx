import React, { useState } from 'react';
import { DEFAULT_AVATAR } from '../../data/defaultTemplates';
import { IMessageData, IMessageItem } from './IMessageForm';
import { InlineEditableText } from '../../components/InlinePreviewControls';
import { ChatAddBottomSheet } from '../../components/ChatAddBottomSheet';
import { ChatBubbleContextMenu } from '../../components/ChatBubbleContextMenu';
import { LiveChatSendChooser, ChatSenderSide } from '../../components/LiveChatSendChooser';
import { ChevronLeft, Video, Plus, Mic, ArrowUp, ChevronRight } from 'lucide-react';

interface Props {
  data: IMessageData;
  previewRef?: React.RefObject<HTMLDivElement | null>;
  onChange?: (updated: IMessageData) => void;
}

export const IMessagePreview: React.FC<Props> = ({ data, previewRef, onChange }) => {
  const isDark = data?.theme === 'dark';
  const isSms = data?.mode === 'sms';
  const [showAddSheet, setShowAddSheet] = useState(false);
  const [showSendChooser, setShowSendChooser] = useState(false);
  const [savedSender, setSavedSender] = useState<ChatSenderSide>('me');
  const [savedTime, setSavedTime] = useState('10:42');
  const [activeBubble, setActiveBubble] = useState<{ id: string; mode: 'click' | 'dblclick' } | null>(null);

  const messages: IMessageItem[] = data?.messages?.length
    ? data.messages
    : [
        { id: '1', sender: 'incoming', text: 'Are you still awake?', time: 'Today 10:40' },
        { id: '2', sender: 'outgoing', text: 'Yeah, just finished everything!', time: '10:42', isDelivered: true },
      ];

  const handleSendDraft = () => {
    if (!onChange || !(data?.inputText || '').trim()) return;
    const nextMsg: IMessageItem = {
      id: 'im-' + Date.now(),
      sender: savedSender === 'me' ? 'outgoing' : 'incoming',
      text: data.inputText!.trim(),
      time: savedTime || '10:42',
      isDelivered: true,
    };
    onChange({ ...data, messages: [...messages, nextMsg], inputText: '' });
  };

  return (
    <div
      ref={previewRef}
      id="export-imessage"
      className={`w-[380px] min-w-[380px] max-w-[380px] h-[560px] mx-auto font-sans select-none overflow-hidden flex flex-col justify-between ${
        isDark ? 'bg-black text-white' : 'bg-white text-black'
      }`}
      style={{
        borderRadius: 'var(--preview-corner-radius, 0px)',
        backgroundImage: data?.wallpaperImage ? `url("${data.wallpaperImage}")` : undefined,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Header */}
      <div className={`px-3 py-2.5 flex items-center justify-between border-b backdrop-blur-md ${isDark ? 'bg-neutral-900/80 border-white/10' : 'bg-neutral-100/85 border-black/10'}`}>
        <ChevronLeft className="w-6 h-6 text-[#007aff]" />
        <div className="flex flex-col items-center">
          <img src={data?.contactAvatar || DEFAULT_AVATAR} alt="" className="w-9 h-9 rounded-full object-cover mb-0.5" />
          <div className="flex items-center gap-0.5 text-[11px] font-semibold">
            <InlineEditableText
              value={data?.contactName || 'Alex'}
              onChange={onChange ? (v) => onChange({ ...data, contactName: v }) : undefined}
            />
            <ChevronRight className="w-3 h-3 opacity-50" />
          </div>
        </div>
        <Video className="w-6 h-6 text-[#007aff]" />
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-2">
        {messages.map((m, idx) => {
          const isOutgoing = m.sender === 'outgoing';
          const bid = m.id || String(idx);
          return (
            <div key={bid} className="space-y-1">
              {m.time && (
                <div className={`text-center text-[10.5px] font-medium ${isDark ? 'text-neutral-400' : 'text-neutral-500'}`}>
                  {m.time}
                </div>
              )}
              <div className={`flex ${isOutgoing ? 'justify-end' : 'justify-start'}`}>
                <div
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveBubble((prev) => (prev?.id === bid ? null : { id: bid, mode: 'click' }));
                  }}
                  onDoubleClick={(e) => {
                    e.stopPropagation();
                    setActiveBubble({ id: bid, mode: 'dblclick' });
                  }}
                  className={`relative max-w-[76%] px-3.5 py-2 rounded-2xl text-[14px] leading-snug cursor-pointer ${
                    isOutgoing
                      ? isSms
                        ? 'bg-[#34c759] text-white rounded-br-sm'
                        : 'bg-[#007aff] text-white rounded-br-sm'
                      : isDark
                      ? 'bg-[#262629] text-white rounded-bl-sm'
                      : 'bg-[#e9e9eb] text-black rounded-bl-sm'
                  }`}
                >
                  <ChatBubbleContextMenu
                    open={activeBubble?.id === bid}
                    showEmojiBar={activeBubble?.mode === 'dblclick'}
                    isOutgoing={isOutgoing}
                    text={m.text}
                    time={m.time || ''}
                    isRead={m.isDelivered}
                    canMoveUp={idx > 0}
                    canMoveDown={idx < messages.length - 1}
                    onClose={() => setActiveBubble(null)}
                    onMoveUp={() => {
                      if (!onChange || idx <= 0) return;
                      const next = [...messages];
                      [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
                      onChange({ ...data, messages: next });
                    }}
                    onMoveDown={() => {
                      if (!onChange || idx >= messages.length - 1) return;
                      const next = [...messages];
                      [next[idx], next[idx + 1]] = [next[idx + 1], next[idx]];
                      onChange({ ...data, messages: next });
                    }}
                    onSetSide={(nextOut) => {
                      if (!onChange) return;
                      const next = [...messages];
                      next[idx] = { ...next[idx], sender: nextOut ? 'outgoing' : 'incoming' };
                      onChange({ ...data, messages: next });
                    }}
                    onUpdateText={(t) => {
                      if (!onChange) return;
                      const next = [...messages];
                      next[idx] = { ...next[idx], text: t };
                      onChange({ ...data, messages: next });
                    }}
                    onUpdateTime={(tm) => {
                      if (!onChange) return;
                      const next = [...messages];
                      next[idx] = { ...next[idx], time: tm };
                      onChange({ ...data, messages: next });
                    }}
                    onToggleRead={() => {
                      if (!onChange) return;
                      const next = [...messages];
                      next[idx] = { ...next[idx], isDelivered: !next[idx].isDelivered };
                      onChange({ ...data, messages: next });
                    }}
                    onSelectEmoji={(em) => {
                      if (!onChange) return;
                      const next = [...messages];
                      next[idx] = { ...next[idx], reaction: em };
                      onChange({ ...data, messages: next });
                      setActiveBubble(null);
                    }}
                    onDelete={() => {
                      if (!onChange) return;
                      onChange({ ...data, messages: messages.filter((_, i) => i !== idx) });
                      setActiveBubble(null);
                    }}
                  />
                  {m.reaction && (
                    <span className="absolute -top-2.5 right-1 px-1.5 py-0.5 rounded-full bg-neutral-800 text-xs shadow">
                      {m.reaction}
                    </span>
                  )}
                  {m.text}
                </div>
              </div>
              {isOutgoing && idx === messages.length - 1 && m.isDelivered && (
                <div className={`text-right text-[10.5px] font-semibold pr-1 ${isDark ? 'text-neutral-400' : 'text-neutral-500'}`}>
                  Delivered
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Input Bar */}
      <div className={`relative px-3 py-2 flex items-center gap-2 border-t ${isDark ? 'bg-black/90 border-white/10' : 'bg-white/90 border-black/10'}`}>
        <button
          type="button"
          onClick={() => setShowAddSheet((v) => !v)}
          className={`w-7 h-7 rounded-full flex items-center justify-center cursor-pointer ${isDark ? 'bg-neutral-800 text-neutral-300' : 'bg-neutral-200 text-neutral-600'}`}
        >
          <Plus className="w-4 h-4" />
        </button>
        <div className={`flex-1 flex items-center px-3 py-1.5 rounded-full border text-sm ${isDark ? 'border-neutral-700 bg-neutral-900' : 'border-neutral-300 bg-white'}`}>
          <input
            type="text"
            value={data?.inputText || ''}
            onChange={(e) => onChange?.({ ...data, inputText: e.target.value })}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleSendDraft();
              }
            }}
            placeholder={isSms ? 'Text Message' : 'iMessage'}
            className="flex-1 bg-transparent outline-none text-[13.5px]"
          />
          {(data?.inputText || '').trim() ? (
            <button
              type="button"
              onClick={handleSendDraft}
              onDoubleClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setShowSendChooser(true);
              }}
              className={`w-6 h-6 rounded-full text-white flex items-center justify-center cursor-pointer ${isSms ? 'bg-[#34c759]' : 'bg-[#007aff]'}`}
              title="Click to Send • Double-click to choose You/Me & Time"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          ) : (
            <Mic className="w-4 h-4 opacity-50" />
          )}
        </div>
        <LiveChatSendChooser
          open={showSendChooser}
          sender={savedSender}
          time={savedTime}
          onChangeSender={setSavedSender}
          onChangeTime={setSavedTime}
          onClose={() => setShowSendChooser(false)}
          onSendNow={handleSendDraft}
        />
      </div>
      <ChatAddBottomSheet
        open={showAddSheet}
        onClose={() => setShowAddSheet(false)}
        theme={isDark ? 'dark' : 'light'}
        onSelectAction={(act) => {
          if (!onChange) return;
          onChange({
            ...data,
            messages: [
              ...messages,
              { id: 'im-' + Date.now(), sender: savedSender === 'me' ? 'outgoing' : 'incoming', text: `[${act.toUpperCase()}]`, time: savedTime },
            ],
          });
        }}
      />
    </div>
  );
};
