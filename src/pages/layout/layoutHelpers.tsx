import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import {
  NbAccordionBody,
  NbAccordionHeader,
  NbAccordionItem,
  NbIcon,
  NbStepper,
  NbTab,
  NbTabs,
  NbUser,
} from '../../lib/nb';

export interface NbBtnProps {
  children?: ReactNode;
  appearance?: 'filled' | 'outline' | 'ghost' | 'hero';
  status?: string;
  size?: string;
  shape?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  type?: 'button' | 'submit';
  onClick?: () => void;
  className?: string;
  title?: string;
}

export function NbBtn({
  children,
  appearance = 'filled',
  status = 'basic',
  size = 'medium',
  shape = 'rectangle',
  disabled = false,
  fullWidth = false,
  type = 'button',
  onClick,
  className = '',
  title,
}: NbBtnProps) {
  const attrs: Record<string, unknown> = { nbbutton: '' };
  if (appearance === 'hero') attrs.hero = '';
  if (appearance === 'outline') attrs.outline = '';
  if (appearance === 'ghost') attrs.ghost = '';
  if (fullWidth) attrs.fullwidth = '';
  const classes = [
    `appearance-${appearance}`,
    disabled ? 'btn-disabled' : '',
    fullWidth ? 'full-width' : '',
    `size-${size}`,
    `shape-${shape}`,
    `status-${status}`,
    'nb-transition',
    className,
  ]
    .filter(Boolean)
    .join(' ');
  return (
    <button
      {...attrs}
      type={type}
      disabled={disabled}
      aria-disabled={disabled ? 'true' : 'false'}
      tabIndex={disabled ? -1 : 0}
      className={classes}
      onClick={onClick}
      title={title}
    >
      {children}
    </button>
  );
}

export function NbUserEl({
  name,
  title,
  size = 'medium',
  shape = 'round',
}: {
  name: string;
  title?: string;
  size?: string;
  shape?: string;
}) {
  const initials = name
    .split(' ')
    .map((part) => part.charAt(0))
    .slice(0, 2)
    .join('')
    .toUpperCase();
  return (
    <NbUser className={`size-${size} shape-${shape}`}>
      <div className="user-container">
        <div className="user-picture initials">{initials}</div>
        <div className="info-container">
          {name && <div className="user-name">{name}</div>}
          {title && <div className="user-title">{title}</div>}
        </div>
      </div>
    </NbUser>
  );
}

export function AccordionItem({
  header,
  body,
  expanded,
  onToggle,
  disabled = false,
}: {
  header: ReactNode;
  body: ReactNode;
  expanded: boolean;
  onToggle: () => void;
  disabled?: boolean;
}) {
  const toggle = () => {
    if (!disabled) onToggle();
  };
  return (
    <NbAccordionItem className={expanded ? 'expanded' : 'collapsed'}>
      <NbAccordionHeader
        className={
          expanded
            ? 'accordion-item-header-expanded'
            : 'accordion-item-header-collapsed'
        }
        aria-expanded={expanded ? 'true' : 'false'}
        aria-disabled={disabled ? 'true' : 'false'}
        tabIndex={disabled ? -1 : 0}
        onClick={toggle}
        onKeyDown={(e: KeyboardEvent) => {
          if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            toggle();
          }
        }}
      >
        {header}
        {!disabled && (
          <NbIcon
            icon="chevron-down-outline"
            pack="nebular-essentials"
            className="expansion-indicator"
            style={{
              transform: expanded ? 'rotate(180deg)' : undefined,
              transition: 'transform 100ms ease-in',
            }}
          />
        )}
      </NbAccordionHeader>
      <NbAccordionBody>
        <div
          style={{
            overflow: 'hidden',
            visibility: expanded ? 'visible' : 'hidden',
            height: expanded ? undefined : 0,
          }}
        >
          <div className="item-body">{body}</div>
        </div>
      </NbAccordionBody>
    </NbAccordionItem>
  );
}

export interface StepDef {
  label: ReactNode;
  labelIsTemplate?: boolean;
  hidden?: boolean;
  isValid?: () => boolean;
  content: (api: {
    next: () => void;
    prev: () => void;
    reset: () => void;
  }) => ReactNode;
}

interface StepperState {
  selected: number;
  interacted: boolean[];
}

export function StepperEl({
  orientation = 'horizontal',
  steps,
  onReset,
  resetToken,
}: {
  orientation?: 'horizontal' | 'vertical';
  steps: StepDef[];
  onReset?: () => void;
  resetToken?: number;
}) {
  const [state, setState] = useState<StepperState>(() => ({
    selected: 0,
    interacted: steps.map(() => false),
  }));
  const firstReset = useRef(true);

  useEffect(() => {
    if (firstReset.current) {
      firstReset.current = false;
      return;
    }
    setState({ selected: 0, interacted: steps.map(() => false) });
    // Only react to explicit reset requests.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetToken]);

  const isStepCompleted = (index: number, interacted: boolean[]) => {
    const step = steps[index];
    if (!step) return false;
    return step.isValid ? step.isValid() && interacted[index] : interacted[index];
  };

  const navigateTo = (prev: StepperState, target: number): StepperState => {
    const interacted = prev.interacted.map((value, index) =>
      index === prev.selected ? true : value,
    );
    const marked: StepperState = { selected: prev.selected, interacted };
    if (
      target < 0 ||
      target >= steps.length ||
      target === prev.selected
    ) {
      return marked;
    }
    if (target <= prev.selected) {
      return { selected: target, interacted };
    }
    for (let i = prev.selected; i < target; i++) {
      if (!isStepCompleted(i, interacted)) {
        return marked;
      }
    }
    return { selected: target, interacted };
  };

  const next = () => {
    setState((prev) =>
      navigateTo(prev, Math.min(prev.selected + 1, steps.length - 1)),
    );
  };
  const prev = () => {
    setState((prev) => navigateTo(prev, Math.max(prev.selected - 1, 0)));
  };
  const reset = () => {
    setState({ selected: 0, interacted: steps.map(() => false) });
    onReset?.();
  };
  const changeStep = (index: number) => {
    setState((prev) => navigateTo(prev, index));
  };

  const selectedStep = steps[state.selected];

  return (
    <NbStepper orientation={orientation} className={orientation}>
      <div className="header">
        {steps.map((step, index) => {
          if (step.hidden) return null;
          const completed = state.selected !== index && isStepCompleted(index, state.interacted);
          return (
            <Fragment key={index}>
              {index !== 0 && (
                <div
                  className={`connector${
                    index <= state.selected ? ' connector-past' : ''
                  }`}
                />
              )}
              <div
                className={`step${state.selected === index ? ' selected' : ''}${
                  completed ? ' completed' : ''
                }`}
                onClick={() => changeStep(index)}
              >
                <div className="label-index">
                  {!completed || state.selected === index ? (
                    <span>{index + 1}</span>
                  ) : (
                    <NbIcon icon="checkmark-outline" pack="nebular-essentials" />
                  )}
                </div>
                <div className="label">
                  {step.labelIsTemplate ? (
                    step.label
                  ) : (
                    <span>{step.label}</span>
                  )}
                </div>
              </div>
            </Fragment>
          );
        })}
      </div>
      <div className="step-content">
        {selectedStep?.content({ next, prev, reset })}
      </div>
    </NbStepper>
  );
}

export interface TabDef {
  title: string;
  content: ReactNode;
}

export function Tabset({
  tabs,
  fullWidth = false,
}: {
  tabs: TabDef[];
  fullWidth?: boolean;
}) {
  const [active, setActive] = useState(0);
  const attrs: Record<string, unknown> = {};
  if (fullWidth) attrs.fullwidth = '';
  return (
    <NbTabs {...attrs} className={fullWidth ? 'full-width' : ''}>
      <ul className="tabset">
        {tabs.map((tab, index) => (
          <li
            key={tab.title}
            className={`tab${index === active ? ' active' : ''}`}
            tabIndex={0}
            onClick={() => setActive(index)}
            onKeyDown={(e: KeyboardEvent) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActive(index);
              }
            }}
          >
            <a
              href=""
              tabIndex={-1}
              className="tab-link"
              onClick={(e) => e.preventDefault()}
            >
              <span className="tab-text">{tab.title}</span>
            </a>
          </li>
        ))}
      </ul>
      {tabs.map((tab, index) => (
        <NbTab
          key={tab.title}
          tabtitle={tab.title}
          className={index === active ? 'content-active' : ''}
        >
          {tab.content}
        </NbTab>
      ))}
    </NbTabs>
  );
}
