import type { CSSProperties, ReactNode } from 'react';
import outlineIcons from '../icons/outline-icons.json';
import fillIcons from '../icons/fill-icons.json';

function makeNb(tag: string) {
  const Component = ({ className = '', children, ...rest }: Record<string, any>) => {
    const Tag: any = tag;
    return (
      <Tag className={`ngx-scope-${tag} ${className}`.trim()} {...rest}>
        {children}
      </Tag>
    );
  };
  Component.displayName = `Nb(${tag})`;
  return Component as any;
}

// Custom element wrappers adding the matching extracted Angular component scope class.
export const NbLayout = makeNb('nb-layout');
export const NbLayoutHeader = makeNb('nb-layout-header');
export const NbLayoutColumn = makeNb('nb-layout-column');
export const NbLayoutFooter = makeNb('nb-layout-footer');
export const NbSidebar = makeNb('nb-sidebar');
export const NbMenu = makeNb('nb-menu');
export const NbCard = makeNb('nb-card');
export const NbCardHeader = makeNb('nb-card-header');
export const NbCardBody = makeNb('nb-card-body');
export const NbCardFooter = makeNb('nb-card-footer');
export const NbActions = makeNb('nb-actions');
export const NbAction = makeNb('nb-action');
export const NbUser = makeNb('nb-user');
export const NbSelectTag = makeNb('nb-select');
export const NbSelect = NbSelectTag;
export const NbOptionList = makeNb('nb-option-list');
export const NbOption = makeNb('nb-option');
export const NbTabs = makeNb('nb-tabset');
export const NbTab = makeNb('nb-tab');
export const NbRouteTabs = makeNb('nb-route-tabset');
export const NbAccordion = makeNb('nb-accordion');
export const NbAccordionItem = makeNb('nb-accordion-item');
export const NbAccordionHeader = makeNb('nb-accordion-item-header');
export const NbAccordionBody = makeNb('nb-accordion-item-body');
export const NbStepper = makeNb('nb-stepper');
export const NbProgressBar = makeNb('nb-progress-bar');
export const NbSpinner = makeNb('nb-spinner');
export const NbAlert = makeNb('nb-alert');
export const NbRadio = makeNb('nb-radio');
export const NbRadioGroup = makeNb('nb-radio-group');
export const NbCheckbox = makeNb('nb-checkbox');
export const NbToggle = makeNb('nb-toggle');
export const NbList = makeNb('nb-list');
export const NbListItem = makeNb('nb-list-item');
export const NbFlipCard = makeNb('nb-flip-card');
export const NbCardFront = makeNb('nb-card-front');
export const NbCardBack = makeNb('nb-card-back');
export const NbRevealCard = makeNb('nb-reveal-card');
export const NbSearch = makeNb('nb-search');
export const NbBadge = makeNb('nb-badge');
export const NbChat = makeNb('nb-chat');
export const NbChatMessage = makeNb('nb-chat-message');
export const NbChatForm = makeNb('nb-chat-form');
export const NbChatMessageText = makeNb('nb-chat-message-text');
export const NbChatMessageMap = makeNb('nb-chat-message-map');
export const NbChatMessageFile = makeNb('nb-chat-message-file');
export const NbCalendar = makeNb('nb-calendar');
export const NbCalendarRange = makeNb('nb-calendar-range');
export const NbDatepicker = makeNb('nb-datepicker');
export const NbTreeGrid = makeNb('nb-tree-grid');
export const NbAuth = makeNb('nb-auth');
export const NbAuthBlock = makeNb('nb-auth-block');
export const NbPopover = makeNb('nb-popover');
export const NbTooltip = makeNb('nb-tooltip');
export const NbDialog = makeNb('nb-dialog');
export const NbWindow = makeNb('nb-window');
export const NbToastr = makeNb('nb-toast');
export const NbContextMenu = makeNb('nb-context-menu');
export const NbIconTag = makeNb('nb-icon');

export function NbButton({ children, className = '', nbbutton = '', ...rest }: Record<string, any>) {
  return (
    <button {...({ nbbutton } as Record<string, unknown>)} className={className} {...rest}>
      {children}
    </button>
  );
}

const iconCache: Record<string, string> = {
  ...(outlineIcons as Record<string, string>),
  ...(fillIcons as Record<string, string>),
};

// A few Nebular "essentials" icons that are not part of eva-icons.
const fallbackIcons: Record<string, string> = {
  'chevron-down-outline':
    '<path d="M12 15.5a1 1 0 0 1-.71-.29l-4-4a1 1 0 1 1 1.42-1.42L12 13.1l3.3-3.18a1 1 0 1 1 1.38 1.44l-4 3.86a1 1 0 0 1-.68.28z"/>',
  'chevron-left-outline':
    '<path d="M13.4 18a1 1 0 0 1-.7-.3l-5.4-5.4a1 1 0 0 1 0-1.4l5.4-5.4a1 1 0 1 1 1.4 1.4L9.5 12l4.6 4.6a1 1 0 0 1-.7 1.7z"/>',
  'chevron-right-outline':
    '<path d="M10.6 18a1 1 0 0 1-.7-1.7l4.6-4.6-4.6-4.6a1 1 0 0 1 1.4-1.4l5.4 5.4a1 1 0 0 1 0 1.4l-5.4 5.4a1 1 0 0 1-.7.3z"/>',
  'chevron-up-outline':
    '<path d="M12 8.5a1 1 0 0 1 .71.29l4 4a1 1 0 1 1-1.42 1.42L12 10.9l-3.3 3.18a1 1 0 1 1-1.38-1.44l4-3.86A1 1 0 0 1 12 8.5z"/>',
};

function resolveIcon(name?: string): string | null {
  if (!name) return null;
  return iconCache[name] ?? iconCache[`${name}-outline`] ?? fallbackIcons[name] ?? null;
}

export interface NbIconProps {
  icon?: string;
  config?: string;
  pack?: string;
  className?: string;
  style?: CSSProperties;
  'aria-hidden'?: boolean | string;
  [key: string]: any;
}

export function NbIcon({ icon, config, className = '', style, ...rest }: NbIconProps) {
  const name = icon ?? config;
  const inner = resolveIcon(name);
  const cls = `ngx-scope-nb-icon ${className}`.trim();
  if (inner) {
    return (
      <NbIconTag className={cls} style={style} {...rest}>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="100%"
          height="100%"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: inner }}
        />
      </NbIconTag>
    );
  }
  return (
    <NbIconTag className={cls} style={style} {...rest}>
      <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="currentColor">
        <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    </NbIconTag>
  );
}

export function Nbx({ tag, children, ...props }: { tag: string; children?: ReactNode } & Record<string, any>) {
  const Comp: any = tag;
  return <Comp className={`ngx-scope-${tag} ${props.className ?? ''}`.trim()} {...props}>{children}</Comp>;
}
