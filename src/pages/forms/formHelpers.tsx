import {
  createContext,
  useContext,
  useId,
  useState,
  type ReactNode,
} from 'react';
import {
  NbCheckbox as NbCheckboxTag,
  NbRadio as NbRadioTag,
  NbRadioGroup as NbRadioGroupTag,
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
  type?: 'button' | 'submit' | 'reset';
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

export function inputClass({
  size = 'medium',
  status = 'basic',
  shape = 'rectangle',
  fullWidth = true,
}: {
  size?: string;
  status?: string;
  shape?: string;
  fullWidth?: boolean;
} = {}) {
  return `${fullWidth ? 'input-full-width ' : ''}size-${size} status-${status} shape-${shape} nb-transition`;
}

export function inputAttrs(
  fullWidth = true,
  extra: Record<string, unknown> = {},
): Record<string, unknown> {
  const attrs: Record<string, unknown> = { nbinput: '' };
  if (fullWidth) attrs.fullwidth = '';
  return { ...attrs, ...extra };
}

function CheckmarkSvg() {
  return (
    <nb-icon className="ngx-scope-nb-icon custom-checkbox-icon">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="currentColor"
        viewBox="0 0 8 7"
        width="100%"
        height="100%"
        aria-hidden="true"
      >
        <path
          d="M6.039 1.43a1.11 1.11 0 0 1 1.517-.228c.483.342.588.998.234 1.466L4.431 7.1a1 1 0 0 1-1.492.115L.317 4.677a1.023 1.023 0 0 1 .002-1.483 1.113 1.113 0 0 1 1.535.002l1.641 1.59L6.04 1.428z"
          transform="translate(0 -1)"
          fillRule="evenodd"
        />
      </svg>
    </nb-icon>
  );
}

export function NbCheckboxEl({
  children,
  defaultChecked = false,
  disabled = false,
  status = 'basic',
  onChange,
}: {
  children?: ReactNode;
  defaultChecked?: boolean;
  disabled?: boolean;
  status?: string;
  onChange?: (checked: boolean) => void;
}) {
  const [checked, setChecked] = useState(defaultChecked);
  const attrs: Record<string, unknown> = {};
  if (status !== 'basic') attrs.status = status;
  if (defaultChecked) attrs.checked = '';
  if (disabled) attrs.disabled = '';
  return (
    <NbCheckboxTag
      {...attrs}
      className={`status-${status} nb-transition`}
    >
      <label className="label">
        <input
          type="checkbox"
          className="native-input visually-hidden"
          disabled={disabled}
          checked={checked}
          onChange={(e) => {
            setChecked(e.target.checked);
            onChange?.(e.target.checked);
          }}
          onClick={(e) => e.stopPropagation()}
        />
        <span className={`custom-checkbox${checked ? ' checked' : ''}`}>
          {checked && <CheckmarkSvg />}
        </span>
        <span className="text">{children}</span>
      </label>
    </NbCheckboxTag>
  );
}

interface RadioGroupContextValue {
  value: string;
  setValue: (value: string) => void;
  name: string;
  disabled: boolean;
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

export function NbRadioGroupEl({
  children,
  value: initialValue = '',
  disabled = false,
  name,
  status = 'basic',
  onChange,
}: {
  children?: ReactNode;
  value?: string;
  disabled?: boolean;
  name?: string;
  status?: string;
  onChange?: (value: string) => void;
}) {
  const [value, setValue] = useState(initialValue ?? '');
  const generatedName = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const attrs: Record<string, unknown> = {};
  if (disabled) attrs.disabled = '';
  if (value !== undefined && initialValue) attrs.value = initialValue;
  if (name) attrs.name = name;
  return (
    <RadioGroupContext.Provider
      value={{
        value,
        setValue: (next) => {
          setValue(next);
          onChange?.(next);
        },
        name: name ?? generatedName,
        disabled,
      }}
    >
      <NbRadioGroupTag {...attrs}>{children}</NbRadioGroupTag>
    </RadioGroupContext.Provider>
  );
}

export function NbRadioEl({
  value,
  children,
  disabled = false,
  status = 'basic',
}: {
  value?: string;
  children: ReactNode;
  disabled?: boolean;
  status?: string;
}) {
  const context = useContext(RadioGroupContext);
  const isDisabled = disabled || !!context?.disabled;
  const fallbackValue =
    typeof children === 'string' || typeof children === 'number'
      ? String(children).trim()
      : String(children);
  const actualValue = value !== undefined ? value : fallbackValue;
  const checked = context ? context.value === actualValue : false;
  const attrs: Record<string, unknown> = {};
  if (disabled) attrs.disabled = '';
  return (
    <NbRadioTag {...attrs} className={`status-${status}`}>
      <label>
        <input
          type="radio"
          className="native-input visually-hidden"
          name={context?.name ?? 'undefined'}
          value={actualValue}
          checked={checked}
          disabled={isDisabled}
          onChange={() => {
            if (isDisabled) return;
            context?.setValue(actualValue);
          }}
          onClick={(e) => e.stopPropagation()}
        />
        <span className="outer-circle"></span>
        <span className="inner-circle"></span>
        <span className="text">{children}</span>
      </label>
    </NbRadioTag>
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
