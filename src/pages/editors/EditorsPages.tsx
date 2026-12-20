import { useEffect, useRef, useState, type ReactNode } from 'react';
import { NbCard, NbCardBody, NbCardHeader } from '../../lib/nb';

function AngularEl({
  tag,
  className = '',
  children,
  ...rest
}: {
  tag: string;
  className?: string;
  children?: ReactNode;
  [key: string]: any;
}) {
  const Comp: any = tag;
  return (
    <Comp className={`ngx-scope-${tag} ${className}`.trim()} {...rest}>
      {children}
    </Comp>
  );
}

/* ------------------------------ TinyMCE ------------------------------- */

function TinyMceEditor() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const [fallbackValue, setFallbackValue] = useState('');

  useEffect(() => {
    const host = hostRef.current;
    const tinymce = (window as any).tinymce;
    if (!host || !tinymce) {
      setFailed(true);
      return;
    }

    let disposed = false;
    let editor: any = null;
    const target = document.createElement('textarea');
    target.className = 'tinymce-target';
    host.appendChild(target);

    try {
      const result = tinymce.init({
        target,
        plugins: ['link', 'paste', 'table'],
        skin_url: '/assets/skins/lightgray',
        setup: (ed: any) => {
          editor = ed;
          ed.on('keyup', () => {
            // Content is managed by the editor; kept for behavior parity.
          });
        },
        height: '320',
      });
      Promise.resolve(result)
        .then((editors: any[]) => {
          if (disposed) {
            (editors || []).forEach((ed) => {
              try {
                tinymce.remove(ed);
              } catch {
                // ignore
              }
            });
            target.remove();
            return;
          }
          if (editors && editors[0]) editor = editors[0];
        })
        .catch(() => {
          if (!disposed) {
            setFailed(true);
            target.remove();
          }
        });
    } catch {
      setFailed(true);
      target.remove();
    }

    return () => {
      disposed = true;
      try {
        if (editor) tinymce.remove(editor);
        else if (target.id) tinymce.remove(`#${target.id}`);
      } catch {
        // ignore
      }
      target.remove();
      const leftover = host.querySelector('.mce-tinymce');
      if (leftover) leftover.remove();
    };
  }, []);

  return (
    <div className="tiny-mce-editor">
      <div ref={hostRef} className="tiny-mce-host" />
      {failed && (
        <textarea
          className="form-control"
          style={{ width: '100%', height: '320px', resize: 'vertical' }}
          value={fallbackValue}
          onChange={(event) => setFallbackValue(event.target.value)}
          aria-label="TinyMCE editor"
        />
      )}
    </div>
  );
}

export function EditorsTinymcePage() {
  return (
    <AngularEl tag="ngx-tiny-mce-page">
      <NbCard>
        <NbCardHeader>Tiny MCE</NbCardHeader>
        <NbCardBody>
          <AngularEl tag="ngx-tiny-mce">
            <TinyMceEditor />
          </AngularEl>
        </NbCardBody>
      </NbCard>
    </AngularEl>
  );
}

/* ------------------------------ CKEditor ------------------------------ */

let ckEditorPromise: Promise<any> | null = null;

function loadCkEditor(): Promise<any> {
  const existing = (window as any).CKEDITOR;
  if (existing) return Promise.resolve(existing);
  if (ckEditorPromise) return ckEditorPromise;

  (window as any).CKEDITOR_BASEPATH = 'https://cdn.ckeditor.com/4.6.2/full-all/';
  ckEditorPromise = new Promise<any>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://cdn.ckeditor.com/4.6.2/full-all/ckeditor.js';
    script.async = true;
    let settled = false;
    const timer = window.setTimeout(() => {
      if (settled) return;
      settled = true;
      script.remove();
      ckEditorPromise = null;
      reject(new Error('CKEditor load timeout'));
    }, 10000);
    script.onload = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      const ck = (window as any).CKEDITOR;
      if (ck) resolve(ck);
      else {
        ckEditorPromise = null;
        reject(new Error('CKEditor unavailable'));
      }
    };
    script.onerror = () => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      script.remove();
      ckEditorPromise = null;
      reject(new Error('CKEditor failed to load'));
    };
    document.head.appendChild(script);
  });
  return ckEditorPromise;
}

function CkEditorField() {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'fallback'>('loading');
  const [fallbackValue, setFallbackValue] = useState('');

  useEffect(() => {
    let disposed = false;
    let instance: any = null;

    loadCkEditor()
      .then((CKEDITOR) => {
        if (disposed) return;
        const textarea = textareaRef.current;
        if (!textarea || !CKEDITOR) {
          setStatus('fallback');
          return;
        }
        try {
          instance = CKEDITOR.replace(textarea, { extraPlugins: 'divarea', height: '320' });
          instance.on('instanceReady', () => {
            if (disposed) return;
            try {
              instance.resize('100%', '320');
            } catch {
              // resize is best-effort
            }
          });
          setStatus('ready');
        } catch {
          setStatus('fallback');
        }
      })
      .catch(() => {
        if (!disposed) setStatus('fallback');
      });

    return () => {
      disposed = true;
      if (instance) {
        try {
          const original = instance.element?.$;
          instance.destroy(true);
          if (original) original.removeAttribute('style');
        } catch {
          try {
            instance.destroy();
          } catch {
            // ignore
          }
        }
      }
    };
  }, []);

  if (status === 'fallback') {
    return (
      <div>
        <textarea
          className="form-control"
          style={{ width: '100%', height: '320px', resize: 'vertical' }}
          value={fallbackValue}
          onChange={(event) => setFallbackValue(event.target.value)}
          placeholder="Write your content..."
          aria-label="CKEditor fallback editor"
        />
        <small style={{ display: 'block', marginTop: '0.5rem', color: 'var(--text-hint-color)' }}>
          CKEditor could not be loaded from the CDN. A plain text editor is shown instead.
        </small>
      </div>
    );
  }

  return (
    <div className="ckeditor-host">
      <textarea
        ref={textareaRef}
        className="form-control"
        style={{ width: '100%', height: '320px', visibility: status === 'loading' ? 'visible' : 'hidden' }}
        aria-label="CKEditor"
      />
    </div>
  );
}

export function EditorsCkeditorPage() {
  return (
    <AngularEl tag="ngx-ckeditor">
      <NbCard>
        <NbCardHeader>CKEditor</NbCardHeader>
        <NbCardBody>
          <CkEditorField />
        </NbCardBody>
      </NbCard>
    </AngularEl>
  );
}
