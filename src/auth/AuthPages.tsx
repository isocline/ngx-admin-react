import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router';
import { NbCard, NbCardBody, NbCardHeader, NbLayout, NbLayoutColumn, NbIcon, NbAlert, NbAuth, NbAuthBlock, NbCheckbox, NbButton } from '../lib/nb';

const socialLinks = [
  { url: 'https://github.com/akveo/nebular', target: '_blank', icon: 'github' },
  { url: 'https://www.facebook.com/akveo/', target: '_blank', icon: 'facebook' },
  { url: 'https://twitter.com/akveo_inc', target: '_blank', icon: 'twitter' },
];

function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <NbAuth>
      <NbLayout>
        <div className="scrollable-container">
          <div className="layout">
            <div className="layout-container">
              <div className="content">
                <div className="columns">
                  <NbLayoutColumn>
                    <NbCard>
                      <NbCardHeader>
                        <nav className="navigation">
                          <Link to="/pages/dashboard" aria-label="Back" className="link back-link">
                            <NbIcon icon="arrow-back" />
                          </Link>
                        </nav>
                      </NbCardHeader>
                      <NbCardBody>
                        <NbAuthBlock>{children}</NbAuthBlock>
                      </NbCardBody>
                    </NbCard>
                  </NbLayoutColumn>
                </div>
              </div>
            </div>
          </div>
        </div>
      </NbLayout>
    </NbAuth>
  );
}

function SocialLinks() {
  return (
    <section className="links" aria-label="Social sign in">
      or enter with:
      <div className="socials">
        {socialLinks.map((s) => (
          <a key={s.icon} className={s.icon} href={s.url} target={s.target} rel="noreferrer">
            <NbIcon icon={s.icon} />
          </a>
        ))}
      </div>
    </section>
  );
}

function inputClass(dirty: boolean, invalid: boolean) {
  return `input-full-width size-large shape-rectangle nb-transition status-${dirty ? (invalid ? 'danger' : 'success') : 'basic'}`;
}

function fieldErrorClass(show: boolean) {
  return `caption ${show ? 'status-danger' : ''}`;
}

export function AuthLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [touched, setTouched] = useState({ email: false, password: false });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!submitted) return;
    const timer = setTimeout(() => navigate('/pages/dashboard'), 3000);
    return () => clearTimeout(timer);
  }, [submitted, navigate]);

  const emailInvalid = !email || !/.+@.+\..+/.test(email);
  const passwordInvalid = !password || password.length < 4 || password.length > 50;

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setTouched({ email: true, password: true });
    if (!emailInvalid && !passwordInvalid) setSubmitted(true);
  };

  return (
    <AuthLayout>
      <h1 id="title" className="title">Login</h1>
      <p className="sub-title">Hello! Log in with your email.</p>
      <form noValidate aria-labelledby="title" onSubmit={onSubmit} className={submitted ? 'ng-submitted' : ''}>
        <div className="form-control-group">
          <label className="label" htmlFor="input-email">Email address:</label>
          <input
            {...({ nbinput: '', fullwidth: '', fieldsize: 'large' } as Record<string, unknown>)}
            name="email"
            id="input-email"
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, email: true }))}
            className={inputClass(email.length > 0, emailInvalid)}
            required
            aria-invalid={emailInvalid && touched.email ? true : undefined}
          />
          {emailInvalid && touched.email && (
            <>
              {!email && <p className={fieldErrorClass(true)}>Email is required!</p>}
              {email && <p className={fieldErrorClass(true)}>Email should be the real one!</p>}
            </>
          )}
        </div>

        <div className="form-control-group">
          <span className="label-with-link">
            <label className="label" htmlFor="input-password">Password:</label>
            <Link className="forgot-password caption-2" to="/auth/request-password">Forgot Password?</Link>
          </span>
          <input
            {...({ nbinput: '', fullwidth: '', fieldsize: 'large' } as Record<string, unknown>)}
            name="password"
            type="password"
            id="input-password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, password: true }))}
            className={inputClass(password.length > 0, passwordInvalid)}
            required
            minLength={4}
            maxLength={50}
            aria-invalid={passwordInvalid && touched.password ? true : undefined}
          />
          {passwordInvalid && touched.password && (
            <>
              {!password && <p className={fieldErrorClass(true)}>Password is required!</p>}
              {password && password.length < 4 && (
                <p className={fieldErrorClass(true)}>Password should contain from 4 to 50 characters</p>
              )}
            </>
          )}
        </div>

        <div className="form-control-group accept-group">
          <NbCheckbox className="status-basic">
            <label className="label">
              <input
                type="checkbox"
                className="native-input visually-hidden"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span className="custom-checkbox" />
              <span className="text">Remember me</span>
            </label>
          </NbCheckbox>
        </div>

        <NbButton
          status="primary"
          size="large"
          className={`appearance-filled full-width size-large shape-rectangle status-primary nb-transition${submitted || emailInvalid || passwordInvalid ? ' btn-disabled' : ''}`}
          disabled={submitted || emailInvalid || passwordInvalid}
        >
          Log In
        </NbButton>
      </form>
      <SocialLinks />
      <section className="another-action" aria-label="Register">
        Don't have an account? <Link className="text-link" to="/auth/register">Register</Link>
      </section>
    </AuthLayout>
  );
}

export function AuthRegisterPage() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [terms, setTerms] = useState(false);
  const [touched, setTouched] = useState({ fullName: false, email: false, password: false, rePass: false });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!submitted) return;
    const timer = setTimeout(() => navigate('/pages/dashboard'), 3000);
    return () => clearTimeout(timer);
  }, [submitted, navigate]);

  const fullNameInvalid = !fullName || fullName.length < 4 || fullName.length > 50;
  const emailInvalid = !email || !/.+@.+\..+/.test(email);
  const passwordInvalid = !password || password.length < 4 || password.length > 50;
  const rePassInvalid = !confirmPassword || password !== confirmPassword;
  const invalid = fullNameInvalid || emailInvalid || passwordInvalid || rePassInvalid;

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setTouched({ fullName: true, email: true, password: true, rePass: true });
    if (!invalid) setSubmitted(true);
  };

  return (
    <AuthLayout>
      <h1 id="title" className="title">Register</h1>
      <form noValidate aria-labelledby="title" onSubmit={onSubmit}>
        <div className="form-control-group">
          <label className="label" htmlFor="input-name">Full name:</label>
          <input
            {...({ nbinput: '', fullwidth: '', fieldsize: 'large' } as Record<string, unknown>)}
            id="input-name"
            name="fullName"
            placeholder="Full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, fullName: true }))}
            className={inputClass(fullName.length > 0, fullNameInvalid)}
            required
            aria-invalid={fullNameInvalid && touched.fullName ? true : undefined}
          />
          {fullNameInvalid && touched.fullName && (
            <>
              {!fullName && <p className={fieldErrorClass(true)}>Full name is required!</p>}
              {fullName && <p className={fieldErrorClass(true)}>Full name should contains from 4 to 50 characters</p>}
            </>
          )}
        </div>
        <div className="form-control-group">
          <label className="label" htmlFor="input-email">Email address:</label>
          <input
            {...({ nbinput: '', fullwidth: '', fieldsize: 'large' } as Record<string, unknown>)}
            id="input-email"
            name="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, email: true }))}
            className={inputClass(email.length > 0, emailInvalid)}
            required
            aria-invalid={emailInvalid && touched.email ? true : undefined}
          />
          {emailInvalid && touched.email && (
            <>
              {!email && <p className={fieldErrorClass(true)}>Email is required!</p>}
              {email && <p className={fieldErrorClass(true)}>Email should be the real one!</p>}
            </>
          )}
        </div>
        <div className="form-control-group">
          <label className="label" htmlFor="input-password">Password:</label>
          <input
            {...({ nbinput: '', fullwidth: '', fieldsize: 'large' } as Record<string, unknown>)}
            type="password"
            id="input-password"
            name="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, password: true }))}
            className={inputClass(password.length > 0, passwordInvalid)}
            required
            aria-invalid={passwordInvalid && touched.password ? true : undefined}
          />
          {passwordInvalid && touched.password && (
            <>
              {!password && <p className={fieldErrorClass(true)}>Password is required!</p>}
              {password && <p className={fieldErrorClass(true)}>Password should contain from 4 to 50 characters</p>}
            </>
          )}
        </div>
        <div className="form-control-group">
          <label className="label" htmlFor="input-re-password">Repeat password:</label>
          <input
            {...({ nbinput: '', fullwidth: '', fieldsize: 'large' } as Record<string, unknown>)}
            type="password"
            id="input-re-password"
            name="rePass"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, rePass: true }))}
            className={inputClass(confirmPassword.length > 0, rePassInvalid)}
            required
            aria-invalid={rePassInvalid && touched.rePass ? true : undefined}
          />
          {rePassInvalid && touched.rePass && (
            <>
              {!confirmPassword && <p className={fieldErrorClass(true)}>Password confirmation is required!</p>}
              {confirmPassword && password !== confirmPassword && (
                <p className={fieldErrorClass(true)}>Password does not match the confirm password.</p>
              )}
            </>
          )}
        </div>
        <div className="form-control-group accept-group">
          <NbCheckbox className="status-basic">
            <label className="label">
              <input
                type="checkbox"
                className="native-input visually-hidden"
                checked={terms}
                onChange={(e) => setTerms(e.target.checked)}
              />
              <span className="custom-checkbox" />
              <span className="text">
                Agree to <a href="#" target="_blank" rel="noreferrer"><strong>Terms &amp; Conditions</strong></a>
              </span>
            </label>
          </NbCheckbox>
        </div>
        <NbButton
          status="primary"
          size="large"
          className={`appearance-filled full-width size-large shape-rectangle status-primary nb-transition${submitted || invalid ? ' btn-disabled' : ''}`}
          disabled={submitted || invalid || !terms}
        >
          Register
        </NbButton>
      </form>
      <SocialLinks />
      <section className="another-action" aria-label="Sign in">
        Already have an account? <Link className="text-link" to="/auth/login">Log in</Link>
      </section>
    </AuthLayout>
  );
}

function SimpleAuthLayout({ children }: { children: ReactNode }) {
  return <AuthLayout>{children}</AuthLayout>;
}

export function AuthRequestPasswordPage() {
  const [email, setEmail] = useState('');
  const [touched, setTouched] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!submitted) return;
    const timer = setTimeout(() => {
      setDone(true);
      setSubmitted(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, [submitted]);

  const emailInvalid = !email || !/.+@.+\..+/.test(email);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!emailInvalid) setSubmitted(true);
  };

  return (
    <SimpleAuthLayout>
      <h1 id="title" className="title">Forgot Password</h1>
      <p className="sub-title">Enter your email address and we’ll send a link to reset your password</p>
      {done && (
        <NbAlert outline="success" role="alert" className="status-success">
          <p className="alert-title"><b>Hooray!</b></p>
          <ul className="alert-message-list">
            <li className="alert-message">Reset password link has been sent to your email.</li>
          </ul>
        </NbAlert>
      )}
      <form noValidate aria-labelledby="title" onSubmit={onSubmit}>
        <div className="form-control-group">
          <label className="label" htmlFor="input-email">Enter your email address:</label>
          <input
            {...({ nbinput: '', fullwidth: '', fieldsize: 'large' } as Record<string, unknown>)}
            id="input-email"
            name="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setTouched(true)}
            className={inputClass(email.length > 0, emailInvalid)}
            required
            aria-invalid={emailInvalid && touched ? true : undefined}
          />
          {emailInvalid && touched && (
            <>
              {!email && <p className={fieldErrorClass(true)}>Email is required!</p>}
              {email && <p className={fieldErrorClass(true)}>Email should be the real one!</p>}
            </>
          )}
        </div>
        <NbButton
          status="primary"
          size="large"
          className={`appearance-filled full-width size-large shape-rectangle status-primary nb-transition${submitted || emailInvalid ? ' btn-disabled' : ''}`}
          disabled={submitted || emailInvalid}
        >
          Request password
        </NbButton>
      </form>
      <section className="sign-in-or-up" aria-label="Sign in or sign up">
        <p><Link className="text-link" to="/auth/login">Back to Log In</Link></p>
        <p><Link className="text-link" to="/auth/register">Register</Link></p>
      </section>
    </SimpleAuthLayout>
  );
}

export function AuthResetPasswordPage() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [touched, setTouched] = useState({ password: false, rePass: false });
  const [submitted, setSubmitted] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!submitted) return;
    const timer = setTimeout(() => {
      setDone(true);
      setSubmitted(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, [submitted]);

  const passwordInvalid = !password || password.length < 4 || password.length > 50;
  const rePassInvalid = !confirmPassword || password !== confirmPassword;

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setTouched({ password: true, rePass: true });
    if (!passwordInvalid && !rePassInvalid) setSubmitted(true);
  };

  return (
    <SimpleAuthLayout>
      <h1 id="title" className="title">Change password</h1>
      <p className="sub-title">Please set a new password</p>
      {done && (
        <NbAlert outline="success" role="alert" className="status-success">
          <p className="alert-title"><b>Hooray!</b></p>
          <ul className="alert-message-list">
            <li className="alert-message">Your password has been changed.</li>
          </ul>
        </NbAlert>
      )}
      <form noValidate aria-labelledby="title" onSubmit={onSubmit}>
        <div className="form-control-group">
          <label className="label" htmlFor="input-password">New Password:</label>
          <input
            {...({ nbinput: '', fullwidth: '', fieldsize: 'large' } as Record<string, unknown>)}
            type="password"
            id="input-password"
            name="password"
            className={`first ${inputClass(password.length > 0, passwordInvalid)}`}
            placeholder="New Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, password: true }))}
            required
            aria-invalid={passwordInvalid && touched.password ? true : undefined}
          />
          {passwordInvalid && touched.password && (
            <>
              {!password && <p className={fieldErrorClass(true)}>Password is required!</p>}
              {password && <p className={fieldErrorClass(true)}>Password should contains from 4 to 50 characters</p>}
            </>
          )}
        </div>
        <div className="form-group">
          <label className="label" htmlFor="input-re-password">Confirm Password:</label>
          <input
            {...({ nbinput: '', fullwidth: '', fieldsize: 'large' } as Record<string, unknown>)}
            id="input-re-password"
            name="rePass"
            type="password"
            className={`last ${inputClass(confirmPassword.length > 0, rePassInvalid)}`}
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, rePass: true }))}
            required
            aria-invalid={rePassInvalid && touched.rePass ? true : undefined}
          />
          {rePassInvalid && touched.rePass && (
            <>
              {!confirmPassword && <p className={fieldErrorClass(true)}>Password confirmation is required!</p>}
              {confirmPassword && password !== confirmPassword && (
                <p className={fieldErrorClass(true)}>Password does not match the confirm password.</p>
              )}
            </>
          )}
        </div>
        <NbButton
          status="primary"
          size="large"
          className={`appearance-filled full-width size-large shape-rectangle status-primary nb-transition${submitted || passwordInvalid || rePassInvalid ? ' btn-disabled' : ''}`}
          disabled={submitted || passwordInvalid || rePassInvalid}
        >
          Change password
        </NbButton>
      </form>
      <section className="sign-in-or-up" aria-label="Sign in or sign up">
        <p><Link className="text-link" to="/auth/login">Back to Log In</Link></p>
        <p><Link className="text-link" to="/auth/register">Register</Link></p>
      </section>
    </SimpleAuthLayout>
  );
}

export function AuthLogoutPage() {
  const navigate = useNavigate();
  useEffect(() => {
    const timer = setTimeout(() => navigate('/auth/login'), 3000);
    return () => clearTimeout(timer);
  }, [navigate]);
  return (
    <SimpleAuthLayout>
      <div>Logging out, please wait...</div>
    </SimpleAuthLayout>
  );
}
