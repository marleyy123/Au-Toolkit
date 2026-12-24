import React, { useState, useRef, useEffect } from 'react';
import { Check, X } from 'lucide-react';
import { renderEmojiText } from '../utils/emojiUtils';

interface InlineEditableTextProps {
  value: string;
  emptyDisplay?: string;
  onChange?: (nextValue: string) => void;
  onSave?: (nextValue: string) => void;
  renderDisplay?: (text: string) => React.ReactNode;
  prefix?: string;
  stripPrefixOnEdit?: boolean;
  placeholder?: string;
  multiline?: boolean;
  className?: string;
  inputClassName?: string;
  style?: React.CSSProperties;
  as?: 'span' | 'div' | 'p' | 'h1' | 'h2' | 'h3';
  disabled?: boolean;
  title?: string;
}

export const InlineEditableText: React.FC<InlineEditableTextProps> = ({
  value,
  emptyDisplay,
  onChange,
  onSave,
  renderDisplay,
  prefix = '',
  stripPrefixOnEdit = false,
  placeholder = 'Click to edit...',
  multiline = false,
  className = '',
  inputClassName = '',
  style,
  as: Tag = 'span',
  disabled = false,
  title = 'Click to edit directly',
}) => {
  const commitHandler = onChange || onSave;
  const [isEditing, setIsEditing] = useState(false);
  const getEditableInitial = () => {
    const raw = value ?? '';
    if (stripPrefixOnEdit && prefix && raw.startsWith(prefix)) {
      return raw.slice(prefix.length);
    }
    return raw;
  };
  const [draft, setDraft] = useState(getEditableInitial);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (!isEditing) {
      setDraft(getEditableInitial());
    }
  }, [value, isEditing]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      const len = inputRef.current.value.length;
      inputRef.current.setSelectionRange(len, len);
    }
  }, [isEditing]);

  const rawDisplay = value || emptyDisplay || '';
  const shownText = prefix && rawDisplay && !rawDisplay.startsWith(prefix) ? `${prefix}${rawDisplay}` : rawDisplay;

  if (!commitHandler || disabled) {
    return (
      <Tag className={className} style={style}>
        {shownText ? (renderDisplay ? renderDisplay(shownText) : renderEmojiText(shownText)) : renderEmojiText(placeholder)}
      </Tag>
    );
  }

  const commit = () => {
    setIsEditing(false);
    const nextVal = stripPrefixOnEdit && prefix && draft && !draft.startsWith(prefix) ? `${prefix}${draft}` : draft;
    if (nextVal !== value) {
      commitHandler(nextVal);
    }
  };

  const cancel = () => {
    setDraft(value ?? '');
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <span
        data-html2canvas-ignore="true"
        className="inline-flex items-center gap-1 max-w-full align-baseline"
        onClick={(e) => e.stopPropagation()}
      >
        {multiline ? (
          <textarea
            ref={inputRef as React.RefObject<HTMLTextAreaElement>}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commit}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                e.preventDefault();
                cancel();
              } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                e.preventDefault();
                commit();
              }
            }}
            rows={Math.min(6, Math.max(2, (draft.match(/\n/g) || []).length + 1))}
            className={`bg-purple-500/15 border border-purple-500/60 rounded px-1.5 py-0.5 text-inherit font-inherit leading-inherit outline-none w-full min-w-[140px] resize-y ${inputClassName}`}
            style={style}
          />
        ) : (
          <input
            ref={inputRef as React.RefObject<HTMLInputElement>}
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commit}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                commit();
              } else if (e.key === 'Escape') {
                e.preventDefault();
                cancel();
              }
            }}
            className={`bg-purple-500/15 border border-purple-500/60 rounded px-1.5 py-0.5 text-inherit font-inherit leading-inherit outline-none min-w-[60px] max-w-full ${inputClassName}`}
            style={{ width: `${Math.max(6, (draft || placeholder).length + 2)}ch`, ...style }}
          />
        )}
      </span>
    );
  }

  return (
    <Tag
      role="button"
      tabIndex={0}
      title={title}
      onClick={(e: React.MouseEvent) => {
        e.stopPropagation();
        setDraft(value ?? '');
        setIsEditing(true);
      }}
      onKeyDown={(e: React.KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setDraft(value ?? '');
          setIsEditing(true);
        }
      }}
      className={`cursor-text rounded hover:outline hover:outline-1 hover:outline-purple-400/60 hover:bg-purple-500/5 transition-colors ${className}`}
      style={style}
    >
      {shownText ? (renderDisplay ? renderDisplay(shownText) : renderEmojiText(shownText)) : <span className="opacity-45 italic">{renderEmojiText(placeholder)}</span>}
    </Tag>
  );
};

interface InlineQuickModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  onConfirm?: () => void;
  confirmLabel?: string;
  children: React.ReactNode;
}

export const InlineQuickModal: React.FC<InlineQuickModalProps> = ({
  open,
  title,
  onClose,
  onConfirm,
  confirmLabel = 'Apply',
  children,
}) => {
  if (!open) return null;
  return (
    <div
      data-html2canvas-ignore="true"
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/50 backdrop-blur-[1px] p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-2xl bg-slate-900 border border-slate-700 text-slate-100 shadow-2xl p-4 space-y-3"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold uppercase tracking-wider text-purple-300">{title}</h4>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="space-y-2.5">{children}</div>
        {onConfirm && (
          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-300 hover:bg-slate-800 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={onConfirm}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-purple-600 hover:bg-purple-500 text-white flex items-center gap-1 cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" />
              <span>{confirmLabel}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export const stopCanvasDrag = (e: React.SyntheticEvent) => {
  e.stopPropagation();
};

export const triggerImageFilePicker = (onSelect: (url: string) => void) => {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/*';
  input.onchange = () => {
    const file = input.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onSelect(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };
  input.click();
};
