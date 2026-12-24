import React from 'react';
import { useTheme } from '../context/ThemeContext';

export interface FormCategoryTab {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
  count?: string | number;
}

interface FormCategoryTabsProps<T extends string = string> {
  tabs: FormCategoryTab[];
  activeTab: T;
  onChange: ((id: T) => void) | React.Dispatch<React.SetStateAction<T>>;
  className?: string;
  sticky?: boolean;
}

export function FormCategoryTabs<T extends string = string>({
  tabs,
  activeTab,
  onChange,
  className = '',
  sticky = true,
}: FormCategoryTabsProps<T>) {
  const { isDark } = useTheme();
  return (
    <div
      className={`flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl border backdrop-blur-md transition-colors ${
        sticky ? 'sticky top-[var(--au-header-height,0px)] lg:top-0 z-30 shadow-xs' : ''
      } ${
        isDark
          ? 'bg-slate-900/95 border-slate-800'
          : 'bg-slate-100/95 border-slate-200'
      } ${className}`}
      role="tablist"
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        const badgeVal = tab.badge ?? tab.count;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id as T)}
            className={`flex-1 min-w-[90px] px-3 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer select-none ${
              isActive
                ? 'bg-purple-600 text-white shadow-sm'
                : isDark
                ? 'text-slate-300 hover:bg-slate-800 hover:text-white'
                : 'text-slate-600 hover:bg-white hover:text-slate-900'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
            {badgeVal !== undefined && badgeVal !== '' && (
              <span
                className={`px-1.5 py-0.5 rounded-full text-[10px] leading-none ${
                  isActive
                    ? 'bg-white/20 text-white'
                    : isDark
                    ? 'bg-slate-800 text-slate-400'
                    : 'bg-slate-200 text-slate-600'
                }`}
              >
                {badgeVal}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

interface FormCategoryCardProps {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  rightElement?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export const FormCategoryCard: React.FC<FormCategoryCardProps> = ({
  title,
  subtitle,
  icon,
  rightElement,
  children,
  className = '',
}) => {
  const { isDark } = useTheme();
  return (
    <div
      className={`${
        isDark
          ? 'bg-slate-900 border-slate-800 text-slate-100'
          : 'bg-white border-slate-200 text-slate-800'
      } border rounded-xl p-4 space-y-3 shadow-xs transition-colors ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {icon}
          <div>
            <h3 className={`text-xs font-black uppercase tracking-wider ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
              {title}
            </h3>
            {subtitle && (
              <p className={`text-[10px] ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {subtitle}
              </p>
            )}
          </div>
        </div>
        {rightElement}
      </div>
      {children}
    </div>
  );
};

export const FormSectionTabs = FormCategoryTabs;

interface FormSectionCardProps {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  rightSlot?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export const FormSectionCard: React.FC<FormSectionCardProps> = ({
  rightSlot,
  ...props
}) => <FormCategoryCard {...props} rightElement={rightSlot} />;

export const FORM_LABEL_CLS =
  'text-xs font-semibold block mb-1 text-slate-700 dark:text-slate-200';
export const FORM_INPUT_CLS =
  'w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors';
export const FORM_SUBBOX_CLS =
  'p-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 space-y-2.5';
export const FORM_TOGGLE_CHIP_CLS =
  'inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer select-none';
export const FORM_TEXTAREA_CLS = `${FORM_INPUT_CLS} resize-y`;
export const FORM_SELECT_CLS = `${FORM_INPUT_CLS} font-semibold cursor-pointer`;

interface FormCollapseAllButtonProps {
  allCollapsed: boolean;
  onToggle: () => void;
  isId?: boolean;
  expandLabel?: string;
  collapseLabel?: string;
}

export const FormCollapseAllButton: React.FC<FormCollapseAllButtonProps> = ({
  allCollapsed,
  onToggle,
  isId = false,
  expandLabel,
  collapseLabel,
}) => (
  <button
    type="button"
    onClick={onToggle}
    className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-[11px] font-semibold text-slate-600 dark:text-slate-300 cursor-pointer transition-colors"
  >
    {allCollapsed
      ? expandLabel || (isId ? 'Buka Semua' : 'Expand All')
      : collapseLabel || (isId ? 'Lipat Semua' : 'Collapse All')}
  </button>
);

interface FormListItemCardProps {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  badge?: React.ReactNode;
  index?: number;
  total?: number;
  isHighlighted?: boolean;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  collapsedSummary?: React.ReactNode;
  headerLeft?: React.ReactNode;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  disableMoveUp?: boolean;
  disableMoveDown?: boolean;
  onDelete?: () => void;
  deleteTitle?: string;
  moveUpTitle?: string;
  moveDownTitle?: string;
  extraActions?: React.ReactNode;
  children?: React.ReactNode;
}

export const FormListItemCard: React.FC<FormListItemCardProps> = ({
  title,
  subtitle,
  badge,
  index,
  total,
  isHighlighted = false,
  isCollapsed = false,
  onToggleCollapse,
  collapsedSummary,
  headerLeft,
  onMoveUp,
  onMoveDown,
  disableMoveUp,
  disableMoveDown,
  onDelete,
  deleteTitle = 'Delete',
  extraActions,
  children,
}) => {
  const upDisabled = disableMoveUp ?? (typeof index === 'number' ? index === 0 : false);
  const downDisabled = disableMoveDown ?? (typeof index === 'number' && typeof total === 'number' ? index >= total - 1 : false);
  return (
    <div className={`rounded-xl border p-3 space-y-2.5 shadow-2xs transition-colors ${
      isHighlighted
        ? 'border-purple-300 dark:border-purple-800 bg-purple-50/40 dark:bg-purple-950/20'
        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900/90'
    }`}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          {headerLeft}
          <button
            type="button"
            onClick={onToggleCollapse}
            className="flex items-center gap-2 min-w-0 text-left flex-1 cursor-pointer"
          >
            {badge}
            <div className="min-w-0">
              {title && <div className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">{title}</div>}
              {!title && isCollapsed && collapsedSummary && (
                <div className="text-xs font-semibold text-slate-600 dark:text-slate-300 truncate">{collapsedSummary}</div>
              )}
              {subtitle && (
                <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">{subtitle}</div>
              )}
            </div>
          </button>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          {extraActions}
          {onMoveUp && (
            <button
              type="button"
              disabled={upDisabled}
              onClick={onMoveUp}
              className="px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[10px] font-bold text-slate-600 dark:text-slate-300 disabled:opacity-35 cursor-pointer"
              title="Move Up"
            >
              ↑
            </button>
          )}
          {onMoveDown && (
            <button
              type="button"
              disabled={downDisabled}
              onClick={onMoveDown}
              className="px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700 text-[10px] font-bold text-slate-600 dark:text-slate-300 disabled:opacity-35 cursor-pointer"
              title="Move Down"
            >
              ↓
            </button>
          )}
          {onDelete && (
            <button
              type="button"
              onClick={onDelete}
              className="px-1.5 py-0.5 rounded border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/40 text-[10px] font-bold text-rose-600 dark:text-rose-400 cursor-pointer"
              title={deleteTitle}
            >
              ✕
            </button>
          )}
        </div>
      </div>
      {!isCollapsed && children}
    </div>
  );
};
