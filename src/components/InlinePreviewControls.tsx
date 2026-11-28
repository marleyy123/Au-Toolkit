import React, { useState, useRef, useEffect } from 'react';
import { Check, X } from 'lucide-react';

interface InlineEditableTextProps {
  value: string;
  onChange?: (nextValue: string) => void;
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
  onChange,
  placeholder = 'Click to edit...',
  multiline = false,
  className = '',
  inputClassName = '',
  style,
  as: Tag = 'span',
  disabled = false,
  title = 'Click to edit directly',
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(value ?? '');
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (!isEditing) {
      setDraft(value ?? '');
    }
  }, [value, isEditing]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      const len = inputRef.current.value.length;
      inputRef.current.setSelectionRange(len, len);
    }
  }, [isEditing]);

  if (!onChange || disabled) {
    return (
      <Tag className={className} style={style}>
        {value || placeholder}
      </Tag>
    );
  }

  const commit = () => {
    setIsEditing(false);
    if (draft !== value) {
      onChange(draft);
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
      {value || <span className="opacity-45 italic">{placeholder}</span>}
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
