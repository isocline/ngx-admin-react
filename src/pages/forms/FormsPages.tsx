import { useState } from 'react';
import {
  NbAction,
  NbActions,
  NbCard,
  NbCardBody,
  NbCardHeader,
  NbIcon,
} from '../../lib/nb';
import { NbSelect } from '../../components/NbSelect';
import {
  DatepickerInput,
  demoMinMaxDates,
} from './DatepickerControl';
import {
  inputAttrs,
  inputClass,
  NbBtn,
  NbCheckboxEl,
  NbRadioEl,
  NbRadioGroupEl,
  NbUserEl,
} from './formHelpers';
import './forms-pages.css';

export function FormsInputsPage() {
  const [selectedOption, setSelectedOption] = useState('1');

  return (
    <ngx-form-inputs className="ngx-scope-unknown-23" dir="ltr">
      <div className="row">
        <div className="col-lg-6">
          <NbCard>
            <NbCardHeader>Default Inputs</NbCardHeader>
            <NbCardBody>
              <input
                type="text"
                {...inputAttrs()}
                placeholder="Project"
                className={inputClass()}
              />
              <div className="full-name-inputs">
                <input
                  type="text"
                  {...inputAttrs()}
                  placeholder="Nick"
                  className={inputClass()}
                />
                <input
                  type="text"
                  {...inputAttrs()}
                  placeholder="Last Name"
                  className={inputClass()}
                />
              </div>
              <input
                type="password"
                {...inputAttrs()}
                placeholder="Password"
                className={inputClass()}
              />
              <input
                type="text"
                {...inputAttrs(true, { shape: 'rectangle' })}
                placeholder="Rectangle border"
                className={inputClass({ shape: 'rectangle' })}
              />
              <input
                type="text"
                {...inputAttrs(true, { shape: 'semi-round' })}
                placeholder="Semi-round border"
                className={inputClass({ shape: 'semi-round' })}
              />
              <input
                type="text"
                {...inputAttrs(true, { shape: 'round' })}
                placeholder="Rounded border"
                className={inputClass({ shape: 'round' })}
              />
              <input
                type="text"
                {...inputAttrs()}
                placeholder="Disabled input"
                disabled
                className={inputClass()}
              />
              <textarea
                rows={5}
                {...inputAttrs(true, { shape: 'round' })}
                placeholder="Text Area"
                className={inputClass({ shape: 'round' })}
              ></textarea>
              <input
                type="text"
                {...inputAttrs(true, { fieldsize: 'small' })}
                placeholder="Small Input"
                className={inputClass({ size: 'small' })}
              />
              <input
                type="text"
                {...inputAttrs(true, { fieldsize: 'medium' })}
                placeholder="Medium Input"
                className={inputClass({ size: 'medium' })}
              />
              <input
                type="text"
                {...inputAttrs(true, { fieldsize: 'large' })}
                placeholder="Large Input"
                className={inputClass({ size: 'large' })}
              />
            </NbCardBody>
          </NbCard>
        </div>

        <div className="col-lg-6">
          <NbCard>
            <NbCardHeader>Select</NbCardHeader>
            <NbCardBody>
              <NbSelect
                selected={selectedOption}
                onChange={setSelectedOption}
                options={[
                  { value: '1', label: 'Option 1' },
                  { value: '2', label: 'Option 2' },
                ]}
              />
            </NbCardBody>
          </NbCard>

          <NbCard>
            <NbCardHeader>Validation States</NbCardHeader>
            <NbCardBody>
              <input
                type="text"
                {...inputAttrs(true, { status: 'info' })}
                placeholder="Input with Info"
                className={inputClass({ status: 'info' })}
              />
              <input
                type="text"
                {...inputAttrs(true, { status: 'success' })}
                placeholder="Warning Input"
                className={inputClass({ status: 'success' })}
              />
              <input
                type="text"
                {...inputAttrs(true, { status: 'warning' })}
                placeholder="Danger Input"
                className={inputClass({ status: 'warning' })}
              />
              <input
                type="text"
                {...inputAttrs(true, { status: 'danger' })}
                placeholder="Danger Input"
                className={inputClass({ status: 'danger' })}
              />
              <input
                type="text"
                {...inputAttrs(true, { status: 'primary' })}
                placeholder="Input with Primary"
                className={inputClass({ status: 'primary' })}
              />
              <div className="validation-checkboxes">
                <NbCheckboxEl status="success">Success Checkbox</NbCheckboxEl>
                <NbCheckboxEl status="warning">Warning Checkbox</NbCheckboxEl>
                <NbCheckboxEl status="danger">Danger Checkbox</NbCheckboxEl>
              </div>
            </NbCardBody>
          </NbCard>

          <NbCard>
            <NbCardHeader>Checkboxes &amp; Radios</NbCardHeader>
            <NbCardBody className="checkbox-radio">
              <div className="demo-items">
                <NbCheckboxEl>Checkbox 1</NbCheckboxEl>
                <NbCheckboxEl defaultChecked>Checkbox 2</NbCheckboxEl>
              </div>
              <div className="demo-items">
                <NbRadioGroupEl value="This is value 2">
                  <NbRadioEl value="This is value 1">Radio 1</NbRadioEl>
                  <NbRadioEl value="This is value 2">Radio 2</NbRadioEl>
                  <NbRadioEl value="This is value 3">Radio 3</NbRadioEl>
                </NbRadioGroupEl>
              </div>
              <div className="demo-items">
                <NbCheckboxEl disabled>Disabled Checkbox</NbCheckboxEl>
                <NbRadioGroupEl disabled>
                  <NbRadioEl value="Disabled Value">Disabled Radio</NbRadioEl>
                </NbRadioGroupEl>
              </div>
            </NbCardBody>
          </NbCard>
        </div>
      </div>
    </ngx-form-inputs>
  );
}

function preventSubmit(event: { preventDefault: () => void }) {
  event.preventDefault();
}

export function FormsLayoutsPage() {
  return (
    <ngx-form-layouts className="ngx-scope-unknown-24" dir="ltr">
      <div className="row">
        <div className="col-md-12">
          <NbCard className="inline-form-card">
            <NbCardHeader>Inline form</NbCardHeader>
            <NbCardBody>
              <form className="form-inline" noValidate onSubmit={preventSubmit}>
                <input
                  type="text"
                  {...inputAttrs()}
                  placeholder="Jane Doe"
                  className={inputClass()}
                />
                <input
                  type="text"
                  {...inputAttrs()}
                  placeholder="Email"
                  className={inputClass()}
                />
                <NbCheckboxEl>Remember me</NbCheckboxEl>
                <NbBtn type="submit" status="primary">
                  Submit
                </NbBtn>
              </form>
            </NbCardBody>
          </NbCard>
        </div>
      </div>

      <div className="row">
        <div className="col-md-6">
          <NbCard>
            <NbCardHeader>Using the Grid</NbCardHeader>
            <NbCardBody>
              <form noValidate onSubmit={preventSubmit}>
                <div className="form-group row">
                  <label
                    htmlFor="inputEmail1"
                    className="label col-sm-3 col-form-label"
                  >
                    Email
                  </label>
                  <div className="col-sm-9">
                    <input
                      type="email"
                      {...inputAttrs()}
                      id="inputEmail1"
                      placeholder="Email"
                      className={inputClass()}
                    />
                  </div>
                </div>
                <div className="form-group row">
                  <label
                    htmlFor="inputPassword2"
                    className="label col-sm-3 col-form-label"
                  >
                    Password
                  </label>
                  <div className="col-sm-9">
                    <input
                      type="password"
                      {...inputAttrs()}
                      id="inputPassword2"
                      placeholder="Password"
                      className={inputClass()}
                    />
                  </div>
                </div>
                <div className="form-group row">
                  <label className="col-sm-3 label">Radios</label>
                  <div className="col-sm-9">
                    <NbRadioGroupEl>
                      <NbRadioEl>Option 1</NbRadioEl>
                      <NbRadioEl>Option 2</NbRadioEl>
                      <NbRadioEl disabled>Disabled Option</NbRadioEl>
                    </NbRadioGroupEl>
                  </div>
                </div>
                <div className="form-group row">
                  <div className="offset-sm-3 col-sm-9">
                    <NbBtn type="submit" status="primary">
                      Sign in
                    </NbBtn>
                  </div>
                </div>
              </form>
            </NbCardBody>
          </NbCard>

          <NbCard>
            <NbCardHeader>Form without labels</NbCardHeader>
            <NbCardBody>
              <form noValidate onSubmit={preventSubmit}>
                <div className="form-group">
                  <input
                    type="text"
                    {...inputAttrs()}
                    placeholder="Recipients"
                    className={inputClass()}
                  />
                </div>
                <div className="form-group">
                  <input
                    type="text"
                    {...inputAttrs()}
                    placeholder="Subject"
                    className={inputClass()}
                  />
                </div>
                <div className="form-group">
                  <textarea
                    {...inputAttrs(false)}
                    placeholder="Message"
                    className={inputClass({ fullWidth: false })}
                  ></textarea>
                </div>
                <NbBtn type="submit" status="success">
                  Send
                </NbBtn>
              </form>
            </NbCardBody>
          </NbCard>
        </div>

        <div className="col-md-6">
          <NbCard>
            <NbCardHeader>Basic form</NbCardHeader>
            <NbCardBody>
              <form noValidate onSubmit={preventSubmit}>
                <div className="form-group">
                  <label htmlFor="exampleInputEmail1" className="label">
                    Email address
                  </label>
                  <input
                    type="email"
                    {...inputAttrs()}
                    id="exampleInputEmail1"
                    placeholder="Email"
                    className={inputClass()}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="exampleInputPassword1" className="label">
                    Password
                  </label>
                  <input
                    type="password"
                    {...inputAttrs()}
                    id="exampleInputPassword1"
                    placeholder="Password"
                    className={inputClass()}
                  />
                </div>
                <div className="form-group">
                  <NbCheckboxEl>Check me out</NbCheckboxEl>
                </div>
                <NbBtn type="submit" status="danger">
                  Submit
                </NbBtn>
              </form>
            </NbCardBody>
          </NbCard>

          <NbCard>
            <NbCardHeader>Block form</NbCardHeader>
            <NbCardBody>
              <div className="row">
                <div className="col-sm-6">
                  <div className="form-group">
                    <label htmlFor="inputFirstName" className="label">
                      First Name
                    </label>
                    <input
                      type="text"
                      {...inputAttrs()}
                      id="inputFirstName"
                      placeholder="First Name"
                      className={inputClass()}
                    />
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="form-group">
                    <label htmlFor="inputLastName" className="label">
                      Last Name
                    </label>
                    <input
                      type="text"
                      {...inputAttrs()}
                      id="inputLastName"
                      placeholder="Last Name"
                      className={inputClass()}
                    />
                  </div>
                </div>
              </div>
              <div className="row">
                <div className="col-sm-6">
                  <div className="form-group">
                    <label htmlFor="inputEmail" className="label">
                      Email
                    </label>
                    <input
                      type="email"
                      {...inputAttrs()}
                      id="inputEmail"
                      placeholder="Email"
                      className={inputClass()}
                    />
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="form-group">
                    <label htmlFor="inputWebsite" className="label">
                      Website
                    </label>
                    <input
                      type="text"
                      {...inputAttrs()}
                      id="inputWebsite"
                      placeholder="Website"
                      className={inputClass()}
                    />
                  </div>
                </div>
              </div>
              <NbBtn type="submit">Submit</NbBtn>
            </NbCardBody>
          </NbCard>
        </div>
      </div>

      <div className="row">
        <div className="col-md-6">
          <NbCard>
            <NbCardHeader>Horizontal form</NbCardHeader>
            <NbCardBody>
              <form className="form-horizontal" noValidate onSubmit={preventSubmit}>
                <div className="form-group row">
                  <label
                    htmlFor="inputEmail3"
                    className="label col-sm-3 form-control-label"
                  >
                    Email
                  </label>
                  <div className="col-sm-9">
                    <input
                      type="email"
                      {...inputAttrs()}
                      id="inputEmail3"
                      placeholder="Email"
                      className={inputClass()}
                    />
                  </div>
                </div>
                <div className="form-group row">
                  <label
                    htmlFor="inputPassword3"
                    className="label col-sm-3 form-control-label"
                  >
                    Password
                  </label>
                  <div className="col-sm-9">
                    <input
                      type="password"
                      {...inputAttrs()}
                      id="inputPassword3"
                      placeholder="Password"
                      className={inputClass()}
                    />
                  </div>
                </div>
                <div className="form-group row">
                  <div className="offset-sm-3 col-sm-9">
                    <div className="checkbox">
                      <NbCheckboxEl>Remember me</NbCheckboxEl>
                    </div>
                  </div>
                </div>
                <div className="form-group row">
                  <div className="offset-sm-3 col-sm-9">
                    <NbBtn type="submit" status="warning">
                      Sign in
                    </NbBtn>
                  </div>
                </div>
              </form>
            </NbCardBody>
          </NbCard>
        </div>
      </div>
    </ngx-form-layouts>
  );
}

const statuses = ['primary', 'success', 'info', 'warning', 'danger'];
const shapes = ['rectangle', 'semi-round', 'round'];
const sizes = ['tiny', 'small', 'medium', 'large', 'giant'];

function ButtonRow({
  appearance,
}: {
  appearance: 'filled' | 'hero' | 'outline' | 'ghost';
}) {
  const isDisabledOutline = appearance === 'ghost' ? true : appearance === 'filled';
  // Original Ghost card keeps outline on its disabled button; Default/Hero disable directly.
  const disabledAppearance =
    appearance === 'ghost' ? 'outline' : appearance;
  const useOutlineOnDisabled =
    appearance === 'ghost' || appearance === 'outline';
  return (
    <div className="buttons-row">
      {statuses.map((status) => (
        <NbBtn
          key={status}
          appearance={appearance}
          status={status}
          type="button"
        >
          {status}
        </NbBtn>
      ))}
      <NbBtn
        disabled
        appearance={useOutlineOnDisabled ? 'outline' : disabledAppearance}
        type="button"
      >
        disabled
      </NbBtn>
    </div>
  );
}

function IconAction({
  icon,
  disabled = false,
}: {
  icon: string;
  disabled?: boolean;
}) {
  const attrs: Record<string, unknown> = { icon };
  if (disabled) attrs.disabled = '';
  return (
    <NbAction {...attrs} className={disabled ? 'disabled' : ''}>
      <a
        href="#"
        className="icon-container"
        title=""
        onClick={(e) => e.preventDefault()}
      >
        <NbIcon icon={icon} />
      </a>
    </NbAction>
  );
}

export function FormsButtonsPage() {
  return (
    <ngx-buttons className="ngx-scope-unknown-21" dir="ltr">
      <div className="row">
        <div className="col-lg-12">
          <NbCard>
            <NbCardHeader>Hero Buttons</NbCardHeader>
            <NbCardBody>
              <ButtonRow appearance="hero" />
            </NbCardBody>
          </NbCard>

          <NbCard>
            <NbCardHeader>Default Buttons</NbCardHeader>
            <NbCardBody>
              <ButtonRow appearance="filled" />
            </NbCardBody>
          </NbCard>

          <NbCard>
            <NbCardHeader>Outline Buttons</NbCardHeader>
            <NbCardBody>
              <ButtonRow appearance="outline" />
            </NbCardBody>
          </NbCard>

          <NbCard>
            <NbCardHeader>Ghost Buttons</NbCardHeader>
            <NbCardBody>
              <ButtonRow appearance="ghost" />
            </NbCardBody>
          </NbCard>
        </div>

        <div className="col-md-12 col-lg-12 col-xxxl-6">
          <NbCard>
            <NbCardHeader>Button shapes</NbCardHeader>
            <NbCardBody>
              <div className="buttons-row">
                {shapes.map((shape) => (
                  <NbBtn key={shape} shape={shape} type="button">
                    {shape}
                  </NbBtn>
                ))}
              </div>
            </NbCardBody>
          </NbCard>

          <NbCard>
            <NbCardHeader>Button sizes</NbCardHeader>
            <NbCardBody>
              <div className="buttons-row">
                {sizes.map((size) => (
                  <NbBtn key={size} size={size} type="button">
                    {size}
                  </NbBtn>
                ))}
              </div>
            </NbCardBody>
          </NbCard>
        </div>

        <div className="col-md-12 col-lg-12 col-xxxl-6">
          <NbCard className="actions-card">
            <NbCardHeader>Action Groups</NbCardHeader>
            <NbCardBody>
              <NbActions size="medium" className="size-medium">
                <IconAction icon="menu-outline" />
                <IconAction icon="search-outline" />
                <IconAction icon="email-outline" />
                <IconAction icon="bell-outline" disabled />
                <NbAction>
                  <NbUserEl name="Han Solo" />
                </NbAction>
                <IconAction icon="settings-2-outline" />
              </NbActions>
            </NbCardBody>
          </NbCard>

          <NbCard>
            <NbCardBody>
              <NbActions
                size="medium"
                fullwidth=""
                className="full-width size-medium"
              >
                <NbAction>
                  <NbIcon icon="pause-circle-outline" className="action-icon" />
                  <span>Pause</span>
                </NbAction>
                <NbAction>
                  <NbIcon icon="list-outline" className="action-icon" />
                  <span>Logs</span>
                </NbAction>
                <NbAction>
                  <NbIcon icon="search-outline" className="action-icon" />
                  <span>Search</span>
                </NbAction>
                <NbAction>
                  <NbIcon icon="settings-2-outline" className="action-icon" />
                  <span>Setup</span>
                </NbAction>
              </NbActions>
            </NbCardBody>
          </NbCard>
        </div>
      </div>
    </ngx-buttons>
  );
}

export function FormsDatepickerPage() {
  const { min, max } = demoMinMaxDates();
  return (
    <ngx-datepicker className="ngx-scope-ngx-datepicker" dir="ltr">
      <div className="row">
        <div className="col-md-12 col-lg-4 col-xxxl-4">
          <NbCard>
            <NbCardHeader>Common Datepicker</NbCardHeader>
            <NbCardBody>
              <DatepickerInput placeholder="Form Picker" />
            </NbCardBody>
          </NbCard>
        </div>

        <div className="col-md-12 col-lg-4 col-xxxl-4">
          <NbCard>
            <NbCardHeader>Datepicker With Range</NbCardHeader>
            <NbCardBody>
              <DatepickerInput placeholder="Range Picker" range />
            </NbCardBody>
          </NbCard>
        </div>

        <div className="col-md-12 col-lg-4 col-xxxl-4">
          <NbCard>
            <NbCardHeader>Datepicker With Disabled Min Max Values</NbCardHeader>
            <NbCardBody>
              <DatepickerInput placeholder="Min Max Picker" min={min} max={max} />
            </NbCardBody>
          </NbCard>
        </div>
      </div>
    </ngx-datepicker>
  );
}
