import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import {
  NbButton,
  NbCard,
  NbCardBody,
  NbCardFooter,
  NbCardHeader,
  NbCheckbox,
  NbIcon,
  NbPopover,
  NbToastr,
  NbTooltip,
  NbWindow,
  NbTabs,
  NbTab,
} from '../../lib/nb';
import { NbSelect } from '../../components/NbSelect';
import './ModalPages.css';

/* -------------------------------------------------------------------------- */
/* Shared small helpers                                                       */
/* -------------------------------------------------------------------------- */

const NB_INPUT = { nbinput: '' } as Record<string, unknown>;
const NB_INPUT_FULL = { nbinput: '', fullwidth: '' } as Record<string, unknown>;

function buttonClass(
  status = 'basic',
  opts: {
    appearance?: string;
    size?: string;
    shape?: string;
    icons?: boolean;
    extra?: string;
  } = {},
) {
  const {
    appearance = 'filled',
    size = 'medium',
    shape = 'rectangle',
    icons = false,
    extra = '',
  } = opts;
  return `appearance-${appearance} size-${size} shape-${shape} ${
    icons ? 'icon-start icon-end ' : ''
  }status-${status} nb-transition${extra ? ` ${extra}` : ''}`;
}

function inputClass(fullWidth = false, extra = '') {
  return `${fullWidth ? 'input-full-width ' : ''}size-medium status-basic shape-rectangle nb-transition${
    extra ? ` ${extra}` : ''
  }`;
}

function CheckboxCheckIcon() {
  return (
    <nb-icon className="ngx-scope-nb-icon custom-checkbox-icon">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="currentColor"
        viewBox="0 0 8 7"
        width="100%"
        height="100%"
      >
        <defs>
          <path
            id="nb-cbo"
            d="M6.039 1.43a1.11 1.11 0 0 1 1.517-.228c.483.342.588.998.234 1.466L4.431 7.1a1 1 0 0 1-1.492.115L.317 4.677a1.023 1.023 0 0 1 .002-1.483 1.113 1.113 0 0 1 1.535.002l1.641 1.59L6.04 1.428z"
          />
        </defs>
        <use xlinkHref="#nb-cbo" transform="translate(0 -1)" fillRule="evenodd" />
      </svg>
    </nb-icon>
  );
}

function Checkbox({
  checked,
  onChange,
  children,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  children: ReactNode;
}) {
  return (
    <NbCheckbox className="status-basic nb-transition">
      <label className="label">
        <input
          type="checkbox"
          className="native-input visually-hidden"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
        />
        <span className={`custom-checkbox${checked ? ' checked' : ''}`}>
          {checked && <CheckboxCheckIcon />}
        </span>
        <span className="text">{children}</span>
      </label>
    </NbCheckbox>
  );
}

/* -------------------------------------------------------------------------- */
/* Dialog page                                                                */
/* -------------------------------------------------------------------------- */

interface DialogOptions {
  hasBackdrop?: boolean;
  closeOnEsc?: boolean;
  closeOnBackdropClick?: boolean;
}

type DialogState =
  | { kind: 'showcase'; options: DialogOptions }
  | { kind: 'template'; data: string; options: DialogOptions }
  | { kind: 'prompt'; options: DialogOptions };

const SHOWCASE_TEXT =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras convallis tincidunt tincidunt. Vestibulum vulputate maximus massa vel tristique. Suspendisse potenti. Duis aliquet purus sed dictum dictum. Donec fringilla, purus at fermentum imperdiet, velit enim malesuada turpis, quis luctus arcu arcu nec orci. Duis eu mattis felis. Quisque sollicitudin elementum nunc vel tincidunt. Vestibulum egestas mi nec iaculis varius. Morbi in risus sed sapien ultricies feugiat. Quisque pulvinar mattis purus, in aliquet massa aliquet et.';

function DialogNamePrompt({
  onCancel,
  onSubmit,
}: {
  onCancel: () => void;
  onSubmit: (name: string) => void;
}) {
  const [name, setName] = useState('');
  return (
    <ngx-dialog-name-prompt className="ngx-scope-ngx-dialog-name-prompt">
      <NbCard>
        <NbCardHeader>Enter your name</NbCardHeader>
        <NbCardBody>
          <input
            {...NB_INPUT}
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                onSubmit(name);
              }
            }}
            autoFocus
            className={inputClass()}
          />
        </NbCardBody>
        <NbCardFooter>
          <NbButton
            className={buttonClass('danger', { extra: 'cancel' })}
            onClick={onCancel}
          >
            Cancel
          </NbButton>
          <NbButton
            status="success"
            className={buttonClass('success')}
            onClick={() => onSubmit(name)}
          >
            Submit
          </NbButton>
        </NbCardFooter>
      </NbCard>
    </ngx-dialog-name-prompt>
  );
}

function ShowcaseDialog({ onDismiss }: { onDismiss: () => void }) {
  return (
    <ngx-showcase-dialog className="ngx-scope-ngx-showcase-dialog">
      <NbCard>
        <NbCardHeader>This is a title passed to the dialog component</NbCardHeader>
        <NbCardBody>{SHOWCASE_TEXT}</NbCardBody>
        <NbCardFooter>
          <NbButton
            hero=""
            status="primary"
            className={buttonClass('primary', { appearance: 'hero' })}
            onClick={onDismiss}
          >
            Dismiss Dialog
          </NbButton>
        </NbCardFooter>
      </NbCard>
    </ngx-showcase-dialog>
  );
}

function TemplateDialog({
  data,
  onClose,
}: {
  data: string;
  onClose: () => void;
}) {
  return (
    <NbCard>
      <NbCardHeader>Template Dialog</NbCardHeader>
      <NbCardBody>{data}</NbCardBody>
      <NbCardFooter>
        <NbButton className={buttonClass('basic')} onClick={onClose}>
          Close Dialog
        </NbButton>
      </NbCardFooter>
    </NbCard>
  );
}

export function ModalDialogPage() {
  const [dialog, setDialog] = useState<DialogState | null>(null);
  const [names, setNames] = useState<string[]>([]);

  const showDialog = (next: DialogState) => setDialog(next);

  const closeDialog = (result?: string) => {
    if (dialog?.kind === 'prompt' && result) {
      setNames((prev) => [...prev, result]);
    }
    setDialog(null);
  };

  useEffect(() => {
    if (!dialog) return;
    if (dialog.options.closeOnEsc === false) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDialog();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dialog]);

  const openShowcase = () => showDialog({ kind: 'showcase', options: {} });
  const openTemplate = (options: DialogOptions = {}) =>
    showDialog({
      kind: 'template',
      data: 'this is some additional data passed to dialog',
      options,
    });
  const openPrompt = () => showDialog({ kind: 'prompt', options: {} });

  const hasBackdrop = dialog ? dialog.options.hasBackdrop !== false : false;
  const closeOnBackdropClick = dialog
    ? dialog.options.closeOnBackdropClick !== false
    : false;

  return (
    <div dir="ltr">
      <ngx-dialog className="ngx-scope-unknown-36">
        <div className="row">
          <div className="col-md-12 col-lg-6 col-xxxl-3">
            <NbCard>
              <NbCardHeader>Open Dialog</NbCardHeader>
              <NbCardBody>
                <NbButton className={buttonClass()} onClick={openShowcase}>
                  Open Dialog with component
                </NbButton>
                <NbButton className={buttonClass()} onClick={() => openTemplate()}>
                  Open Dialog with template
                </NbButton>
              </NbCardBody>
            </NbCard>
          </div>

          <div className="col-md-12 col-lg-6 col-xxxl-3">
            <NbCard>
              <NbCardHeader>Open Without Backdrop</NbCardHeader>
              <NbCardBody>
                <NbButton className={buttonClass()} onClick={openShowcase}>
                  Open Dialog with backdrop
                </NbButton>
                <NbButton
                  className={buttonClass()}
                  onClick={() => openTemplate({ hasBackdrop: false })}
                >
                  Open Dialog without backdrop
                </NbButton>
              </NbCardBody>
            </NbCard>
          </div>

          <div className="col-md-12 col-lg-6 col-xxxl-3">
            <NbCard>
              <NbCardHeader>Open Without Esc Close</NbCardHeader>
              <NbCardBody>
                <NbButton className={buttonClass()} onClick={openShowcase}>
                  Open Dialog with esc close
                </NbButton>
                <NbButton
                  className={buttonClass()}
                  onClick={() => openTemplate({ closeOnEsc: false })}
                >
                  Open Dialog without esc close
                </NbButton>
              </NbCardBody>
            </NbCard>
          </div>

          <div className="col-md-12 col-lg-6 col-xxxl-3">
            <NbCard>
              <NbCardHeader>Open Without Backdrop Click</NbCardHeader>
              <NbCardBody>
                <NbButton className={buttonClass()} onClick={openShowcase}>
                  Open Dialog with backdrop click
                </NbButton>
                <NbButton
                  className={buttonClass()}
                  onClick={() => openTemplate({ closeOnBackdropClick: false })}
                >
                  Open without backdrop click
                </NbButton>
              </NbCardBody>
            </NbCard>
          </div>

          <div className="col-md-12 col-lg-6 col-xxxl-3">
            <NbCard className="form-input-card">
              <NbCardHeader>Return Result From Dialog</NbCardHeader>
              <NbCardBody className="result-from-dialog">
                <NbButton className={buttonClass()} onClick={openPrompt}>
                  Enter Name
                </NbButton>
                <br />
                <h3 className="title">Names:</h3>
                <ul>
                  {names.map((name, index) => (
                    <li key={`${name}-${index}`}>{name}</li>
                  ))}
                </ul>
              </NbCardBody>
            </NbCard>
          </div>
        </div>
      </ngx-dialog>

      {dialog &&
        createPortal(
          <div
            dir="ltr"
            className="cdk-overlay-container"
            style={{ zIndex: 1050 }}
          >
            {hasBackdrop && (
              <div
                className="cdk-overlay-backdrop overlay-backdrop cdk-overlay-backdrop-showing"
                onClick={() => closeOnBackdropClick && closeDialog()}
              />
            )}
            <div
              dir="ltr"
              className="cdk-global-overlay-wrapper"
              style={{ justifyContent: 'center', alignItems: 'center' }}
            >
              <div
                id="cdk-overlay-dialog"
                className="cdk-overlay-pane"
                style={{ position: 'static' }}
              >
                <div
                  tabIndex={0}
                  className="cdk-visually-hidden cdk-focus-trap-anchor"
                  aria-hidden="true"
                />
                <nb-dialog-container>
                  {dialog.kind === 'showcase' && (
                    <ShowcaseDialog onDismiss={() => closeDialog()} />
                  )}
                  {dialog.kind === 'template' && (
                    <TemplateDialog
                      data={dialog.data}
                      onClose={() => closeDialog()}
                    />
                  )}
                  {dialog.kind === 'prompt' && (
                    <DialogNamePrompt
                      onCancel={() => closeDialog()}
                      onSubmit={(name) => closeDialog(name)}
                    />
                  )}
                </nb-dialog-container>
                <div
                  tabIndex={0}
                  className="cdk-visually-hidden cdk-focus-trap-anchor"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Window page                                                                */
/* -------------------------------------------------------------------------- */

type WindowViewState = 'full-screen' | 'maximized' | 'minimized';

interface WindowState {
  kind: 'form' | 'template' | 'disabledEsc';
  title: string;
  contextText?: string;
  hasBackdrop: boolean;
  closeOnEsc: boolean;
  closeOnBackdropClick: boolean;
  state: WindowViewState;
  previousState: WindowViewState;
}

function WindowFormContent({ onClose }: { onClose: () => void }) {
  return (
    <ng-component className="ngx-scope-ng-component">
      <form
        className="form"
        onSubmit={(e) => {
          e.preventDefault();
          onClose();
        }}
      >
        <label htmlFor="subject">Subject:</label>
        <input {...NB_INPUT} id="subject" type="text" className={inputClass()} />

        <label className="text-label" htmlFor="text">
          Text:
        </label>
        <textarea {...NB_INPUT} id="text" className={inputClass()} />
      </form>
    </ng-component>
  );
}

export function ModalWindowPage() {
  const [win, setWin] = useState<WindowState | null>(null);

  const openWindow = (
    opts: Pick<
      WindowState,
      'kind' | 'title' | 'contextText' | 'hasBackdrop' | 'closeOnEsc' | 'closeOnBackdropClick'
    >,
  ) => {
    setWin({
      ...opts,
      state: 'full-screen',
      previousState: 'full-screen',
    });
  };

  const openWindowForm = () =>
    openWindow({
      kind: 'form',
      title: 'Window',
      hasBackdrop: true,
      closeOnEsc: true,
      closeOnBackdropClick: true,
    });

  const openWindowTemplate = () =>
    openWindow({
      kind: 'template',
      title: 'Window content from template',
      contextText: 'some text to pass into template',
      hasBackdrop: true,
      closeOnEsc: true,
      closeOnBackdropClick: true,
    });

  const openWindowWithoutBackdrop = () =>
    openWindow({
      kind: 'disabledEsc',
      title: 'Window without backdrop',
      hasBackdrop: false,
      closeOnEsc: false,
      closeOnBackdropClick: true,
    });

  const closeWindow = () => setWin(null);

  useEffect(() => {
    if (!win || !win.closeOnEsc) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeWindow();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [win]);

  const minimize = () => {
    setWin((w) => {
      if (!w) return w;
      if (w.state === 'minimized') {
        return { ...w, state: w.previousState };
      }
      return { ...w, previousState: w.state, state: 'minimized' };
    });
  };

  const collapseToMaximized = () => {
    setWin((w) => {
      if (!w) return w;
      return { ...w, previousState: w.state, state: 'maximized' };
    });
  };

  const maximizeOrFullScreen = () => {
    setWin((w) => {
      if (!w) return w;
      if (w.state === 'minimized') {
        return { ...w, previousState: w.state, state: 'maximized' };
      }
      return { ...w, previousState: w.state, state: 'full-screen' };
    });
  };

  return (
    <div dir="ltr">
      <ngx-window className="ngx-scope-ngx-window">
        <div className="row">
          <div className="col-md-12 col-lg-12 col-xxxl-6">
            <NbCard>
              <NbCardHeader>Window Form</NbCardHeader>
              <NbCardBody>
                <NbButton className={buttonClass()} onClick={openWindowForm}>
                  Open window form
                </NbButton>

                <NbButton className={buttonClass()} onClick={openWindowTemplate}>
                  Open window with template
                </NbButton>
              </NbCardBody>
            </NbCard>
          </div>

          <div className="col-md-12 col-lg-12 col-xxxl-6">
            <NbCard>
              <NbCardHeader>Window Without Backdrop</NbCardHeader>
              <NbCardBody>
                <NbButton className={buttonClass()} onClick={openWindowTemplate}>
                  Open window with backdrop
                </NbButton>

                <NbButton
                  className={buttonClass()}
                  onClick={openWindowWithoutBackdrop}
                >
                  Open window without backdrop
                </NbButton>
              </NbCardBody>
            </NbCard>
          </div>
        </div>
      </ngx-window>

      {win &&
        createPortal(
          <div
            dir="ltr"
            className="cdk-overlay-container"
            style={{ zIndex: 1050 }}
          >
            <div
              className="cdk-overlay-backdrop cdk-overlay-dark-backdrop cdk-overlay-backdrop-showing"
              hidden={!win.hasBackdrop}
              onClick={() => {
                if (win.hasBackdrop && win.closeOnBackdropClick) closeWindow();
              }}
            />
            <div
              dir="ltr"
              className="cdk-global-overlay-wrapper"
              style={{ justifyContent: 'flex-end', alignItems: 'flex-end' }}
            >
              <div
                id="cdk-overlay-window"
                className="cdk-overlay-pane"
                style={{ position: 'static' }}
              >
                <nb-windows-container className="ngx-scope-nb-windows-container">
                  <div
                    tabIndex={0}
                    className="cdk-visually-hidden cdk-focus-trap-anchor"
                    aria-hidden="true"
                  />
                  <NbWindow className={win.state}>
                    <NbCard>
                      <NbCardHeader>
                        <div
                          className="title"
                          tabIndex={-1}
                          {...({ cdkfocusinitial: '' } as Record<string, unknown>)}
                        >
                          {win.title}
                        </div>
                        <div className="buttons">
                          <NbButton
                            ghost=""
                            className={buttonClass('basic', {
                              appearance: 'ghost',
                              icons: true,
                            })}
                            onClick={minimize}
                          >
                            <NbIcon icon="minus-outline" pack="nebular-essentials" />
                          </NbButton>

                          {win.state === 'full-screen' && (
                            <NbButton
                              ghost=""
                              className={buttonClass('basic', {
                                appearance: 'ghost',
                                icons: true,
                              })}
                              onClick={collapseToMaximized}
                            >
                              <NbIcon
                                icon="collapse-outline"
                                pack="nebular-essentials"
                              />
                            </NbButton>
                          )}

                          {(win.state === 'minimized' ||
                            win.state === 'maximized') && (
                            <NbButton
                              ghost=""
                              className={buttonClass('basic', {
                                appearance: 'ghost',
                                icons: true,
                              })}
                              onClick={maximizeOrFullScreen}
                            >
                              <NbIcon
                                icon="expand-outline"
                                pack="nebular-essentials"
                              />
                            </NbButton>
                          )}

                          <NbButton
                            ghost=""
                            className={buttonClass('basic', {
                              appearance: 'ghost',
                              icons: true,
                            })}
                            onClick={closeWindow}
                          >
                            <NbIcon icon="close-outline" pack="nebular-essentials" />
                          </NbButton>
                        </div>
                      </NbCardHeader>
                      {(win.state === 'maximized' ||
                        win.state === 'full-screen') && (
                        <NbCardBody>
                          {win.kind === 'form' && (
                            <WindowFormContent onClose={closeWindow} />
                          )}
                          {win.kind === 'template' && (
                            <p>
                              Here is the text provided via config: "
                              {win.contextText}"
                            </p>
                          )}
                          {win.kind === 'disabledEsc' && (
                            <>Disabled close on escape click.</>
                          )}
                        </NbCardBody>
                      )}
                    </NbCard>
                  </NbWindow>
                  <div
                    tabIndex={0}
                    className="cdk-visually-hidden cdk-focus-trap-anchor"
                    aria-hidden="true"
                  />
                </nb-windows-container>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Floating overlay (tooltip / popover) helpers                               */
/* -------------------------------------------------------------------------- */

type Placement = 'top' | 'right' | 'bottom' | 'left';
type TriggerMode = 'hint' | 'hover' | 'click' | 'focus';

function computeFloatingPosition(
  trigger: DOMRect,
  popup: { width: number; height: number },
  requested: Placement,
  offset: number,
) {
  const gap = 8;
  let placement = requested;
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  if (placement === 'top' && trigger.top - offset - popup.height < gap) {
    if (trigger.bottom + offset + popup.height <= vh - gap) placement = 'bottom';
  } else if (
    placement === 'bottom' &&
    trigger.bottom + offset + popup.height > vh - gap
  ) {
    if (trigger.top - offset - popup.height >= gap) placement = 'top';
  } else if (
    placement === 'left' &&
    trigger.left - offset - popup.width < gap
  ) {
    if (trigger.right + offset + popup.width <= vw - gap) placement = 'right';
  } else if (
    placement === 'right' &&
    trigger.right + offset + popup.width > vw - gap
  ) {
    if (trigger.left - offset - popup.width >= gap) placement = 'left';
  }

  let left = 0;
  let top = 0;
  if (placement === 'top' || placement === 'bottom') {
    left = trigger.left + trigger.width / 2 - popup.width / 2;
    top =
      placement === 'top'
        ? trigger.top - offset - popup.height
        : trigger.bottom + offset;
  } else {
    top = trigger.top + trigger.height / 2 - popup.height / 2;
    left =
      placement === 'left'
        ? trigger.left - offset - popup.width
        : trigger.right + offset;
  }

  left = Math.max(gap, Math.min(left, vw - popup.width - gap));
  top = Math.max(gap, Math.min(top, vh - popup.height - gap));
  return { left, top, placement };
}

function FloatingOverlay({
  triggerRef,
  open,
  placement,
  offset,
  interactive,
  onDismiss,
  render,
}: {
  triggerRef: React.RefObject<HTMLButtonElement | null>;
  open: boolean;
  placement: Placement;
  offset: number;
  interactive: boolean;
  onDismiss?: () => void;
  render: (placed: Placement) => ReactNode;
}) {
  const paneRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState<{
    left: number;
    top: number;
    placement: Placement;
  } | null>(null);

  const measure = () => {
    const trigger = triggerRef.current;
    const popup = paneRef.current;
    if (!trigger || !popup) return;
    const r = trigger.getBoundingClientRect();
    const p = popup.getBoundingClientRect();
    const next = computeFloatingPosition(
      r,
      { width: p.width, height: p.height },
      placement,
      offset,
    );
    setCoords(next);
  };

  useLayoutEffect(() => {
    if (!open) {
      setCoords(null);
      return;
    }
    measure();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, placement, offset]);

  useEffect(() => {
    if (!open) return;
    const onScroll = () => measure();
    window.addEventListener('scroll', onScroll, true);
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', onScroll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onDismiss?.();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onDismiss]);

  if (!open) return null;

  return createPortal(
    <div
      dir="ltr"
      className="cdk-overlay-container"
      style={{ zIndex: 1060 }}
    >
      <div
        ref={paneRef}
        className="cdk-overlay-pane"
        style={{
          position: 'absolute',
          left: coords?.left ?? 0,
          top: coords?.top ?? 0,
          visibility: coords ? 'visible' : 'hidden',
          pointerEvents: interactive ? 'auto' : 'none',
        }}
      >
        {render(coords?.placement ?? placement)}
      </div>
    </div>,
    document.body,
  );
}

function useOverlayTrigger(
  mode: TriggerMode,
  open: boolean,
  setOpen: (open: boolean) => void,
) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [popupHovered, setPopupHovered] = useState(false);

  const clearTimer = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  useEffect(() => clearTimer, []);

  useEffect(() => {
    if (!open) return;
    if (mode !== 'click') return;
    const onDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (triggerRef.current?.contains(target)) return;
      const popup = document.querySelector('.cdk-overlay-container .cdk-overlay-pane');
      if (popup?.contains(target)) return;
      setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open, mode, setOpen]);

  const scheduleHide = () => {
    clearTimer();
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };

  const handlers: Record<string, any> = {};
  if (mode === 'click') {
    handlers.onClick = () => setOpen(!open);
  } else if (mode === 'focus') {
    handlers.onFocus = () => setOpen(true);
    handlers.onBlur = () => setOpen(false);
  } else if (mode === 'hover') {
    handlers.onMouseEnter = () => {
      clearTimer();
      setOpen(true);
    };
    handlers.onMouseLeave = scheduleHide;
    handlers.onFocus = () => setOpen(true);
    handlers.onBlur = () => scheduleHide();
  } else {
    // hint
    handlers.onMouseEnter = () => {
      clearTimer();
      setOpen(true);
    };
    handlers.onMouseLeave = () => {
      clearTimer();
      setOpen(false);
    };
    handlers.onFocus = () => setOpen(true);
    handlers.onBlur = () => setOpen(false);
  }

  const popupHandlers =
    mode === 'hover'
      ? {
          onMouseEnter: () => {
            clearTimer();
            setPopupHovered(true);
          },
          onMouseLeave: () => {
            setPopupHovered(false);
            scheduleHide();
          },
        }
      : {};

  return { triggerRef, handlers, popupHandlers, popupHovered };
}

function TooltipButton({
  children,
  content,
  placement = 'top',
  icon,
  status,
  trigger = 'hint',
  buttonStatus = 'basic',
}: {
  children: ReactNode;
  content: string;
  placement?: Placement;
  icon?: string;
  status?: string;
  trigger?: TriggerMode;
  buttonStatus?: string;
}) {
  const [open, setOpen] = useState(false);
  const { triggerRef, handlers } = useOverlayTrigger(trigger, open, setOpen);

  return (
    <>
      <button
        ref={triggerRef}
        nbbutton=""
        className={buttonClass(buttonStatus)}
        {...handlers}
      >
        {children}
      </button>
      <FloatingOverlay
        triggerRef={triggerRef}
        open={open}
        placement={placement}
        offset={8}
        interactive={false}
        onDismiss={() => setOpen(false)}
        render={(placed) => (
          <NbTooltip
            className={`${placed}${status ? ` status-${status}` : ''}`}
            style={{ pointerEvents: 'none' }}
          >
            <span className="arrow"></span>
            <div className="content">
              {icon && <NbIcon icon={icon} />}
              {content && <span>{content}</span>}
            </div>
          </NbTooltip>
        )}
      />
    </>
  );
}

function PopoverButton({
  children,
  content,
  placement = 'top',
  trigger = 'click',
  buttonStatus = 'basic',
}: {
  children: ReactNode;
  content: ReactNode | string;
  placement?: Placement;
  trigger?: TriggerMode;
  buttonStatus?: string;
}) {
  const [open, setOpen] = useState(false);
  const { triggerRef, handlers, popupHandlers } = useOverlayTrigger(
    trigger,
    open,
    setOpen,
  );

  return (
    <>
      <button
        ref={triggerRef}
        nbbutton=""
        className={buttonClass(buttonStatus)}
        {...handlers}
      >
        {children}
      </button>
      <FloatingOverlay
        triggerRef={triggerRef}
        open={open}
        placement={placement}
        offset={15}
        interactive={true}
        onDismiss={() => setOpen(false)}
        render={(placed) => (
          <NbPopover className={`nb-overlay-${placed}`} {...popupHandlers}>
            <span className="arrow"></span>
            <nb-overlay-container>
              {typeof content === 'string' ? (
                <div className="primitive-overlay">{content}</div>
              ) : (
                content
              )}
            </nb-overlay-container>
          </NbPopover>
        )}
      />
    </>
  );
}

/* -------------------------------------------------------------------------- */
/* Popover page                                                               */
/* -------------------------------------------------------------------------- */

function SimpleTabs({
  tabs,
}: {
  tabs: { label: string; content: ReactNode }[];
}) {
  const [active, setActive] = useState(0);
  return (
    <NbTabs>
      <ul className="tabset">
        {tabs.map((tab, index) => (
          <li
            key={tab.label}
            className={`tab${index === active ? ' active' : ''}`}
            tabIndex={0}
            onClick={() => setActive(index)}
            onKeyDown={(e) => {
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
              <span className="tab-text">{tab.label}</span>
            </a>
          </li>
        ))}
      </ul>
      {tabs.map((tab, index) => (
        <NbTab
          key={tab.label}
          tabtitle={tab.label}
          className={index === active ? 'content-active' : ''}
        >
          {tab.content}
        </NbTab>
      ))}
    </NbTabs>
  );
}

function PopoverTabsExample() {
  return (
    <SimpleTabs
      tabs={[
        {
          label: "What's up?",
          content: <div className="p-4">Such a wonderful day!</div>,
        },
        {
          label: 'Second Tab',
          content: <div className="p-4">Indeed!</div>,
        },
      ]}
    />
  );
}

function PopoverFormExample() {
  return (
    <div className="p-4">
      <form onSubmit={(e) => e.preventDefault()}>
        <div className="form-group">
          <input type="text" className="form-control" placeholder="Recipients" />
        </div>
        <div className="form-group">
          <input type="text" className="form-control" placeholder="Subject" />
        </div>
        <div className="form-group">
          <textarea className="form-control" placeholder="Message" />
        </div>
        <button type="submit" className="btn btn-primary w-100">
          Send
        </button>
      </form>
    </div>
  );
}

function PopoverCardExample({ wrapped = false }: { wrapped?: boolean }) {
  const card = (
    <NbCard className="popover-card">
      <NbCardHeader status="warning">Hello!</NbCardHeader>
      <NbCardBody>
        Far far away, behind the word mountains, far from the countries Vokalia
        and Consonantia, there live the blind texts. Separated they live in
        Bookmarksgrove right at the coast of the Semantics, a large language
        ocean.
      </NbCardBody>
    </NbCard>
  );
  if (wrapped) {
    return (
      <ngx-popover-card className="ngx-scope-ngx-popover-card">
        {card}
      </ngx-popover-card>
    );
  }
  return card;
}

export function ModalPopoverPage() {
  const emptyHints = Array.from({ length: 16 }, (_, i) => i);
  return (
    <div dir="ltr">
      <ngx-popovers className="ngx-scope-unknown-39 ngx-popovers-page">
        <div className="row">
          <div className="col-lg-6">
            <NbCard size="small" className="size-small">
              <NbCardHeader>Popover Position</NbCardHeader>
              <NbCardBody>
                <p>
                  When popover has not enough space based on the configured
                  placement, it will adjust accordingly trying to fit the screen.
                </p>
                <PopoverButton
                  buttonStatus="danger"
                  trigger="hint"
                  placement="left"
                  content="Hello, how are you today?"
                >
                  Left
                </PopoverButton>
                <PopoverButton
                  buttonStatus="danger"
                  trigger="hint"
                  placement="top"
                  content="Hello, how are you today?"
                >
                  Top
                </PopoverButton>
                <PopoverButton
                  buttonStatus="danger"
                  trigger="hint"
                  placement="bottom"
                  content="Hello, how are you today?"
                >
                  Bottom
                </PopoverButton>
                <PopoverButton
                  buttonStatus="danger"
                  trigger="hint"
                  placement="right"
                  content="Hello, how are you today?"
                >
                  Right
                </PopoverButton>
              </NbCardBody>
            </NbCard>
          </div>

          <div className="col-lg-6">
            <NbCard size="small" className="size-small">
              <NbCardHeader>Simple Popovers</NbCardHeader>
              <NbCardBody>
                <p>
                  In a simples form popover can take a string of text to render.
                </p>
                <PopoverButton
                  buttonStatus="success"
                  trigger="click"
                  content="Hello, how are you today?"
                >
                  on click
                </PopoverButton>
                <PopoverButton
                  buttonStatus="success"
                  trigger="hover"
                  content="Hello, how are you today?"
                >
                  on hover
                </PopoverButton>
                <PopoverButton
                  buttonStatus="success"
                  trigger="hint"
                  content="Hello, how are you today?"
                >
                  on hint
                </PopoverButton>
              </NbCardBody>
            </NbCard>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-6">
            <NbCard size="small" className="size-small">
              <NbCardHeader>Template Popovers</NbCardHeader>
              <NbCardBody>
                <p>You can pass a refference to `ng-template` to be rendered.</p>
                <PopoverButton
                  buttonStatus="warning"
                  content={<PopoverTabsExample />}
                >
                  With tabs
                </PopoverButton>
                <PopoverButton
                  buttonStatus="warning"
                  content={<PopoverFormExample />}
                >
                  With form
                </PopoverButton>
                <PopoverButton
                  buttonStatus="warning"
                  content={<PopoverCardExample />}
                >
                  With card
                </PopoverButton>
              </NbCardBody>
            </NbCard>
          </div>

          <div className="col-lg-6">
            <NbCard size="small" className="size-small">
              <NbCardHeader>Component Popovers</NbCardHeader>
              <NbCardBody>
                <p>Same way popover can render any angular compnoent.</p>
                <PopoverButton
                  buttonStatus="warning"
                  content={
                    <ngx-popover-tabs>
                      <PopoverTabsExample />
                    </ngx-popover-tabs>
                  }
                >
                  With tabs
                </PopoverButton>
                <PopoverButton
                  buttonStatus="warning"
                  content={
                    <ngx-popover-form>
                      <PopoverFormExample />
                    </ngx-popover-form>
                  }
                >
                  With form
                </PopoverButton>
                <PopoverButton
                  buttonStatus="warning"
                  content={<PopoverCardExample wrapped />}
                >
                  With card
                </PopoverButton>
              </NbCardBody>
            </NbCard>
          </div>
        </div>

        <div className="row">
          <div className="col-md-12">
            <NbCard>
              <NbCardHeader>Event Debouncing</NbCardHeader>
              <NbCardBody className="debounce-card">
                <p>
                  Quickly move mouse cursor over the buttons, only the last
                  popover will be created. It allows us to avoid excess white
                  improving page performance.
                </p>
                {emptyHints.map((index) => (
                  <PopoverButton
                    key={index}
                    trigger="hint"
                    content="Popover!"
                  >
                    show hint
                  </PopoverButton>
                ))}
              </NbCardBody>
            </NbCard>
          </div>
        </div>
      </ngx-popovers>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Tooltip page                                                               */
/* -------------------------------------------------------------------------- */

export function ModalTooltipPage() {
  return (
    <div dir="ltr">
      <ngx-tooltip className="ngx-scope-ngx-tooltip">
        <div className="row">
          <div className="col-md-12 col-lg-6 col-xxxl-4">
            <NbCard>
              <NbCardHeader>Tooltip With Icon</NbCardHeader>
              <NbCardBody>
                <TooltipButton
                  content="This is a tooltip"
                  icon="home-outline"
                >
                  Show Tooltip
                </TooltipButton>
                <TooltipButton
                  content=""
                  icon="alert-triangle"
                  status="danger"
                >
                  Show Tooltip
                </TooltipButton>
              </NbCardBody>
            </NbCard>
          </div>

          <div className="col-md-12 col-lg-6 col-xxxl-4">
            <NbCard>
              <NbCardHeader>Tooltip Placements</NbCardHeader>
              <NbCardBody>
                <TooltipButton content="This is a tooltip" placement="top">
                  Top
                </TooltipButton>
                <TooltipButton content="This is a tooltip" placement="right">
                  Right
                </TooltipButton>
                <TooltipButton content="This is a tooltip" placement="bottom">
                  Bottom
                </TooltipButton>
                <TooltipButton content="This is a tooltip" placement="left">
                  Left
                </TooltipButton>
              </NbCardBody>
            </NbCard>
          </div>

          <div className="col-md-12 col-lg-6 col-xxxl-4">
            <NbCard>
              <NbCardHeader>Colored Tooltips</NbCardHeader>
              <NbCardBody>
                <TooltipButton content="This is a tooltip" placement="top">
                  Default
                </TooltipButton>
                <TooltipButton
                  content="This is a tooltip"
                  placement="top"
                  status="primary"
                >
                  Primary
                </TooltipButton>
                <TooltipButton
                  content="This is a tooltip"
                  placement="top"
                  status="success"
                >
                  Success
                </TooltipButton>
                <TooltipButton
                  content="This is a tooltip"
                  placement="top"
                  status="danger"
                >
                  Danger
                </TooltipButton>
                <TooltipButton
                  content="This is a tooltip"
                  placement="top"
                  status="info"
                >
                  Info
                </TooltipButton>
                <TooltipButton
                  content="This is a tooltip"
                  placement="top"
                  status="warning"
                >
                  Warning
                </TooltipButton>
              </NbCardBody>
            </NbCard>
          </div>
        </div>
      </ngx-tooltip>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Toastr page                                                                */
/* -------------------------------------------------------------------------- */

type ToastStatus = 'primary' | 'success' | 'info' | 'warning' | 'danger';

const TOAST_ICONS: Record<string, string> = {
  danger: 'flash-outline',
  success: 'checkmark-outline',
  info: 'question-mark-outline',
  warning: 'alert-triangle-outline',
  primary: 'email-outline',
  control: 'email-outline',
  basic: 'email-outline',
};

const TOAST_POSITIONS = [
  'top-right',
  'top-left',
  'bottom-left',
  'bottom-right',
  'top-end',
  'top-start',
  'bottom-end',
  'bottom-start',
];

const TOAST_TYPES: ToastStatus[] = [
  'primary',
  'success',
  'info',
  'warning',
  'danger',
];

const TOAST_QUOTES = [
  { title: null as string | null, body: 'We rock at Angular' },
  { title: null as string | null, body: 'Titles are not always needed' },
  { title: null as string | null, body: 'Toastr rock!' },
];

interface ToastItem {
  id: number;
  title: string;
  message: string;
  status: ToastStatus;
  position: string;
  destroyByClick: boolean;
  hasIcon: boolean;
}

function positionIsTop(position: string) {
  return position.startsWith('top');
}

function positionWrapperStyle(position: string): CSSProperties {
  const top = positionIsTop(position);
  const right = position.endsWith('right') || position.endsWith('end');
  return {
    justifyContent: right ? 'flex-end' : 'flex-start',
    alignItems: top ? 'flex-start' : 'flex-end',
  };
}

export function ModalToastrPage() {
  const [position, setPosition] = useState('top-right');
  const [title, setTitle] = useState('HI there!');
  const [content, setContent] = useState("I'm cool toaster!");
  const [duration, setDuration] = useState('2000');
  const [status, setStatus] = useState<string>('primary');
  const [destroyByClick, setDestroyByClick] = useState(true);
  const [preventDuplicates, setPreventDuplicates] = useState(false);
  const [hasIcon, setHasIcon] = useState(true);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const indexRef = useRef(1);
  const idRef = useRef(1);
  const timersRef = useRef(new Map<number, ReturnType<typeof setTimeout>>());
  const prevToastRef = useRef(
    new Map<string, { title: string; message: string; status: ToastStatus }>(),
  );

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timer) => clearTimeout(timer));
      timers.clear();
    };
  }, []);

  const removeToast = (id: number) => {
    const timer = timersRef.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  const showToast = (
    type: ToastStatus,
    toastTitle: string | null,
    body: string,
  ) => {
    const titleContent = toastTitle ? `. ${toastTitle}` : '';
    indexRef.current += 1;
    const fullTitle = `Toast ${indexRef.current}${titleContent}`;

    if (preventDuplicates) {
      const prev = prevToastRef.current.get(position);
      if (
        prev &&
        prev.title === fullTitle &&
        prev.message === body &&
        prev.status === type
      ) {
        return;
      }
    }

    const durationMs = Number(duration) || 0;
    const id = idRef.current++;
    const item: ToastItem = {
      id,
      title: fullTitle,
      message: body,
      status: type,
      position,
      destroyByClick,
      hasIcon,
    };
    prevToastRef.current.set(position, {
      title: fullTitle,
      message: body,
      status: type,
    });

    setToasts((prev) => {
      const next = [...prev, item];
      return positionIsTop(position) ? next.reverse().reverse() : next;
    });

    if (durationMs > 0) {
      const timer = setTimeout(() => {
        timersRef.current.delete(id);
        setToasts((prev) => prev.filter((toast) => toast.id !== id));
      }, durationMs);
      timersRef.current.set(id, timer);
    }
  };

  const makeToast = () => {
    showToast(status as ToastStatus, title, content);
  };

  const openRandomToast = () => {
    const typeIndex = Math.floor(Math.random() * TOAST_TYPES.length);
    const quoteIndex = Math.floor(Math.random() * TOAST_QUOTES.length);
    const type = TOAST_TYPES[typeIndex];
    const quote = TOAST_QUOTES[quoteIndex];
    showToast(type, quote.title, quote.body);
  };

  const usedPositions = Array.from(new Set(toasts.map((toast) => toast.position)));

  return (
    <div dir="ltr">
      <ngx-toastr className="ngx-scope-unknown-40">
        <NbCard>
          <NbCardHeader>Toaster configuration</NbCardHeader>
          <NbCardBody>
            <div className="row">
              <div className="col-md-6 col-sm-12">
                <div className="form-group">
                  <label className="label">Position:</label>
                  <NbSelect
                    selected={position}
                    options={TOAST_POSITIONS.map((p) => ({ value: p, label: p }))}
                    onChange={(value) => setPosition(value)}
                    className="position-select"
                  />
                </div>

                <div className="form-group">
                  <label className="label">Title:</label>
                  <input
                    {...NB_INPUT}
                    name="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className={inputClass()}
                  />
                </div>

                <form onSubmit={(e) => e.preventDefault()}>
                  <div className="form-group">
                    <label className="label">Content:</label>
                    <input
                      {...NB_INPUT}
                      name="content"
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      className={inputClass()}
                    />
                  </div>
                </form>

                <div className="form-group">
                  <label className="label">
                    Time to hide toast, ms. 0 to persistent toast:
                  </label>
                  <input
                    {...NB_INPUT}
                    type="number"
                    name="timeout"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className={inputClass()}
                  />
                </div>
              </div>

              <div className="col-md-6 col-sm-12">
                <div className="form-group">
                  <label className="label">Toast type:</label>
                  <NbSelect
                    selected={status}
                    options={TOAST_TYPES.map((t) => ({ value: t, label: t }))}
                    onChange={(value) => setStatus(value)}
                  />
                </div>

                <div>
                  <Checkbox checked={destroyByClick} onChange={setDestroyByClick}>
                    Hide on click
                  </Checkbox>
                </div>
                <div>
                  <Checkbox
                    checked={preventDuplicates}
                    onChange={setPreventDuplicates}
                  >
                    Prevent arising of duplicate toast
                  </Checkbox>
                </div>
                <div>
                  <Checkbox checked={hasIcon} onChange={setHasIcon}>
                    Show toast with icon
                  </Checkbox>
                </div>
              </div>
            </div>
          </NbCardBody>

          <NbCardFooter>
            <NbButton className={buttonClass()} onClick={makeToast}>
              Show toast
            </NbButton>
            <NbButton
              status="success"
              className={buttonClass('success')}
              onClick={openRandomToast}
            >
              Random toast
            </NbButton>
          </NbCardFooter>
        </NbCard>
      </ngx-toastr>

      {toasts.length > 0 &&
        createPortal(
          <div
            dir="ltr"
            className="cdk-overlay-container"
            style={{ zIndex: 1100 }}
          >
            {usedPositions.map((pos) => {
              const group = toasts.filter((toast) => toast.position === pos);
              const ordered = positionIsTop(pos) ? [...group].reverse() : group;
              return (
                <div
                  key={pos}
                  className="toastr-overlay-container cdk-global-overlay-wrapper"
                  style={positionWrapperStyle(pos)}
                >
                  <div
                    className="cdk-overlay-pane"
                    style={{ position: 'static', pointerEvents: 'auto' }}
                  >
                    <nb-toastr-container style={{ display: 'block' }}>
                      {ordered.map((toast) => (
                        <NbToastr
                          key={toast.id}
                          className={`status-${toast.status}${
                            toast.destroyByClick ? ' destroy-by-click' : ''
                          }${toast.hasIcon ? ' has-icon custom-icon' : ''}`}
                          style={{ pointerEvents: 'auto' }}
                          onClick={() => {
                            if (toast.destroyByClick) removeToast(toast.id);
                          }}
                        >
                          {toast.hasIcon && (
                            <div className="icon-container">
                              <NbIcon icon={TOAST_ICONS[toast.status]} />
                            </div>
                          )}
                          <div className="content-container">
                            <span className="title subtitle">{toast.title}</span>
                            <div className="message">{toast.message}</div>
                          </div>
                        </NbToastr>
                      ))}
                    </nb-toastr-container>
                  </div>
                </div>
              );
            })}
          </div>,
          document.body,
        )}
    </div>
  );
}
