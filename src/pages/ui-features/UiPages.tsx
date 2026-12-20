import { useEffect, useState } from 'react';
import {
  NbAlert,
  NbCard,
  NbCardBody,
  NbCardFooter,
  NbCardHeader,
  NbIcon,
} from '../../lib/nb';
import fillIcons from '../../icons/fill-icons.json';
import { SearchDemo } from './uiHelpers';
import './ui-pages.css';

export function UiGridPage() {
  return (
    <ngx-grid className="ngx-scope-unknown-144" dir="ltr">
      <div className="row">
        <div className="col-md-12">
          <NbCard>
            <NbCardHeader>Grid System</NbCardHeader>
            <NbCardBody>
              <h5 className="grid-h">Stacked to horizontal</h5>
              <div className="row show-grid">
                {Array.from({ length: 12 }).map((_, index) => (
                  <div className="col-md-1" key={`md1-${index}`}>
                    <div>.col-md-1</div>
                  </div>
                ))}
              </div>
              <div className="row show-grid">
                <div className="col-md-8">
                  <div>.col-md-8</div>
                </div>
                <div className="col-md-4">
                  <div>.col-md-4</div>
                </div>
              </div>
              <div className="row show-grid">
                <div className="col-md-4">
                  <div>.col-md-4</div>
                </div>
                <div className="col-md-4">
                  <div>.col-md-4</div>
                </div>
                <div className="col-md-4">
                  <div>.col-md-4</div>
                </div>
              </div>
              <div className="row show-grid">
                <div className="col-md-6">
                  <div>.col-md-6</div>
                </div>
                <div className="col-md-6">
                  <div>.col-md-6</div>
                </div>
              </div>

              <h5 className="grid-h">Mobile and desktop</h5>
              <div className="row show-grid">
                <div className="col-12 col-md-8">
                  <div>.col-12 .col-md-8</div>
                </div>
                <div className="col-6 col-md-4">
                  <div>.col-6 .col-md-4</div>
                </div>
              </div>
              <div className="row show-grid">
                <div className="col-6 col-md-4">
                  <div>.col-6 .col-md-4</div>
                </div>
                <div className="col-6 col-md-4">
                  <div>col-6 .col-md-4</div>
                </div>
                <div className="col-6 col-md-4">
                  <div>.col-6 .col-md-4</div>
                </div>
              </div>
              <div className="row show-grid">
                <div className="col-6">
                  <div>.col-6</div>
                </div>
                <div className="col-6">
                  <div>.col-6</div>
                </div>
              </div>

              <h5 className="grid-h">Mobile, tablet, desktop</h5>
              <div className="row show-grid">
                <div className="col-12 col-sm-6 col-md-8">
                  <div>.col-12 .col-sm-6 .col-md-8</div>
                </div>
                <div className="col-6 col-md-4">
                  <div>.col-6 .col-md-4</div>
                </div>
              </div>
              <div className="row show-grid">
                <div className="col-6 col-sm-4">
                  <div>.col-6 .col-sm-4</div>
                </div>
                <div className="col-6 col-sm-4">
                  <div>.col-6 .col-sm-4</div>
                </div>
                <div className="col-6 col-sm-4">
                  <div>.col-6 .col-sm-4</div>
                </div>
              </div>

              <h5 className="grid-h">Column wrapping</h5>
              <div className="row show-grid">
                <div className="col-9">
                  <div>.col-9</div>
                </div>
                <div className="col-4">
                  <div>
                    .col-4
                    <br />
                    Since 9 + 4 = 13 {String.fromCharCode(62)} 12, this
                    4-column-wide div gets wrapped onto a new line as one
                    contiguous unit.
                  </div>
                </div>
                <div className="col-6">
                  <div>
                    .col-6
                    <br />
                    Subsequent columns continue along the new line.
                  </div>
                </div>
              </div>

              <h5 className="grid-h">Responsive column resets</h5>
              <div className="row show-grid">
                <div className="col-6 col-sm-3">
                  <div>
                    .col-6 .col-sm-3
                    <p>
                      Resize your viewport or check it out on your phone for an
                      example.
                    </p>
                  </div>
                </div>
                <div className="col-6 col-sm-3">
                  <div>.col-6 .col-sm-3</div>
                </div>
                <div className="col-6 col-sm-3">
                  <div>.col-6 .col-sm-3</div>
                </div>
                <div className="col-6 col-sm-3">
                  <div>.col-6 .col-sm-3</div>
                </div>
              </div>

              <h5 className="grid-h">Offsetting columns</h5>
              <div className="row show-grid">
                <div className="col-md-4">
                  <div>.col-md-4</div>
                </div>
                <div className="col-md-4 offset-md-4">
                  <div>.col-md-4 .offset-md-4</div>
                </div>
              </div>
              <div className="row show-grid">
                <div className="col-md-3 offset-md-3">
                  <div>.col-md-3 .offset-md-3</div>
                </div>
                <div className="col-md-3 offset-md-3">
                  <div>.col-md-3 .offset-md-3</div>
                </div>
              </div>
              <div className="row show-grid">
                <div className="col-md-6 offset-md-3">
                  <div>.col-md-6 .offset-md-3</div>
                </div>
              </div>

              <h5 className="grid-h">Grid options</h5>
              <div className="table-responsive">
                <table className="table table-bordered table-striped">
                  <thead>
                    <tr>
                      <th></th>
                      <th>
                        {' '}
                        Extra small devices{' '}
                        <small>Phones (&lt;576px)</small>
                      </th>
                      <th>
                        {' '}
                        Small devices{' '}
                        <small>Tablets (≥576px)</small>
                      </th>
                      <th>
                        {' '}
                        Medium devices{' '}
                        <small>Desktops (≥768px)</small>
                      </th>
                      <th>
                        {' '}
                        Large devices{' '}
                        <small>Desktops (≥992px)</small>
                      </th>
                      <th>
                        {' '}
                        Large devices{' '}
                        <small>Desktops (≥1200px)</small>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th className="text-nowrap" scope="row">
                        Grid behavior
                      </th>
                      <td>Horizontal at all times</td>
                      <td colSpan={4}>
                        Collapsed to start, horizontal above breakpoints
                      </td>
                    </tr>
                    <tr>
                      <th className="text-nowrap" scope="row">
                        Container width
                      </th>
                      <td>None (auto)</td>
                      <td>540px</td>
                      <td>720px</td>
                      <td>960px</td>
                      <td>1140px</td>
                    </tr>
                    <tr>
                      <th className="text-nowrap" scope="row">
                        Class prefix
                      </th>
                      <td>
                        <code>.col-</code>
                      </td>
                      <td>
                        <code>.col-sm-</code>
                      </td>
                      <td>
                        <code>.col-md-</code>
                      </td>
                      <td>
                        <code>.col-lg-</code>
                      </td>
                      <td>
                        <code>.col-xl-</code>
                      </td>
                    </tr>
                    <tr>
                      <th className="text-nowrap" scope="row">
                        # of columns
                      </th>
                      <td colSpan={5}>12</td>
                    </tr>
                    <tr>
                      <th className="text-nowrap" scope="row">
                        Gutter width
                      </th>
                      <td colSpan={5}>
                        1.875rem / 30px (15px on each side of a column)
                      </td>
                    </tr>
                    <tr>
                      <th className="text-nowrap" scope="row">
                        Nestable
                      </th>
                      <td colSpan={5}>Yes</td>
                    </tr>
                    <tr>
                      <th className="text-nowrap" scope="row">
                        Offsets
                      </th>
                      <td colSpan={5}>Yes</td>
                    </tr>
                    <tr>
                      <th className="text-nowrap" scope="row">
                        Column ordering
                      </th>
                      <td colSpan={5}>Yes</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </NbCardBody>
          </NbCard>
        </div>
      </div>
    </ngx-grid>
  );
}

const evaIcons: string[] = Object.keys(fillIcons as Record<string, string>);

const ionicons: string[] = [
  'ionic',
  'arrow-right-b',
  'arrow-down-b',
  'arrow-left-b',
  'arrow-up-c',
  'arrow-right-c',
  'arrow-down-c',
  'arrow-left-c',
  'arrow-return-right',
  'arrow-return-left',
  'arrow-swap',
  'arrow-shrink',
  'arrow-expand',
  'arrow-move',
  'arrow-resize',
  'chevron-up',
  'chevron-right',
  'chevron-down',
  'chevron-left',
  'navicon-round',
  'navicon',
  'drag',
  'log-in',
  'log-out',
  'checkmark-round',
  'checkmark',
  'checkmark-circled',
  'close-round',
  'plus-round',
  'minus-round',
  'information',
  'help',
  'backspace-outline',
  'help-buoy',
  'asterisk',
  'alert',
  'alert-circled',
  'refresh',
  'loop',
  'shuffle',
  'home',
  'search',
  'flag',
  'star',
  'heart',
  'heart-broken',
  'gear-a',
  'gear-b',
  'toggle-filled',
  'toggle',
  'settings',
  'wrench',
  'hammer',
  'edit',
  'trash-a',
  'trash-b',
  'document',
  'document-text',
  'clipboard',
  'scissors',
  'funnel',
  'bookmark',
  'email',
  'email-unread',
  'folder',
  'filing',
  'archive',
  'reply',
  'reply-all',
  'forward',
];

const fontAwesome: string[] = [
  'adjust',
  'anchor',
  'archive',
  'chart-area',
  'arrows-alt',
  'arrows-alt-h',
  'arrows-alt-v',
  'asterisk',
  'at',
  'car',
  'ban',
  'university',
  'chart-bar',
  'barcode',
  'bars',
  'bed',
  'beer',
  'bell',
  'bell-slash',
  'bicycle',
  'binoculars',
  'birthday-cake',
  'bolt',
  'bomb',
  'book',
  'bookmark',
  'briefcase',
  'bug',
  'building',
  'bullhorn',
];

const fontAwesomeRegular: string[] = [
  'chart-bar',
  'bell',
  'bell-slash',
  'bookmark',
  'building',
];

export function UiIconsPage() {
  return (
    <ngx-icons className="ngx-scope-ngx-icons" dir="ltr">
      <div className="row">
        <div className="col-md-12 col-lg-6">
          <NbCard>
            <NbCardHeader>Eva Icons</NbCardHeader>
            <NbCardBody>
              {evaIcons.map((icon) => (
                <NbIcon key={icon} icon={icon} pack="eva" />
              ))}
            </NbCardBody>
            <NbCardFooter>
              <a
                href="https://akveo.github.io/eva-icons/?utm_campaign=eva_icons%20-%20home%20-%20ngx_admin%20code%20embed&utm_source=ngx_admin&utm_medium=embedded&utm_content=icons_eva_icons_card"
                target="_blank"
                rel="noreferrer"
              >
                See all Eva Icons
              </a>
            </NbCardFooter>
          </NbCard>
        </div>

        <div className="col-md-12 col-lg-6">
          <NbCard>
            <NbCardHeader>Font awesome icons</NbCardHeader>
            <NbCardBody>
              {fontAwesome.map((icon) => (
                <nb-icon
                  key={`fa-${icon}`}
                  className={`ngx-scope-nb-icon fa fa-${icon}`}
                ></nb-icon>
              ))}
              {fontAwesomeRegular.map((icon) => (
                <nb-icon
                  key={`far-${icon}`}
                  className={`ngx-scope-nb-icon far fa-${icon}`}
                ></nb-icon>
              ))}
            </NbCardBody>
            <NbCardFooter>
              <a
                href="http://fortawesome.github.io/Font-Awesome/icons/"
                target="_blank"
                rel="noreferrer"
              >
                See all Font Awesome icons
              </a>
            </NbCardFooter>
          </NbCard>

          <NbCard>
            <NbCardHeader>Ionicons</NbCardHeader>
            <NbCardBody>
              {ionicons.map((icon) => (
                <nb-icon
                  key={`ion-${icon}`}
                  className={`ngx-scope-nb-icon ion-${icon}`}
                ></nb-icon>
              ))}
            </NbCardBody>
            <NbCardFooter>
              <a href="http://ionicons.com/" target="_blank" rel="noreferrer">
                See all ionicons
              </a>
            </NbCardFooter>
          </NbCard>
        </div>
      </div>
    </ngx-icons>
  );
}

const colorItems = [
  { cls: 'heading', label: 'Heading Text', bg: 'bg-heading' },
  { cls: 'basic', label: 'Body Text', bg: 'bg-body' },
  { cls: 'hint', label: 'Hint Text', bg: 'bg-hint' },
  { cls: 'link', label: 'Link Text', bg: 'bg-link' },
  { cls: 'primary', label: 'Primary Text', bg: 'bg-status-primary' },
  { cls: 'success', label: 'Success Text', bg: 'bg-status-success' },
  { cls: 'info', label: 'Info Text', bg: 'bg-status-info' },
  { cls: 'warning', label: 'Warning Text', bg: 'bg-status-warning' },
  { cls: 'danger', label: 'Danger Text', bg: 'bg-status-danger' },
];

const listItems = [
  'Far far away, behind the word mountains',
  'Far from the countries Vokalia and Consonantia',
  'There live the blind texts.',
  'Right at the coast of the Semantics.',
  'A small river named Duden flows',
];

export function UiTypographyPage() {
  const [isXxxl, setIsXxxl] = useState(
    () => typeof window !== 'undefined' && window.innerWidth >= 1600,
  );

  useEffect(() => {
    const onResize = () => setIsXxxl(window.innerWidth >= 1600);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const articleCardSize = isXxxl ? 'medium' : 'large';

  return (
    <ngx-typography className="ngx-scope-unknown-146" dir="ltr">
      <div className="row">
        <div className="col-md-6 col-xxxl-4">
          <NbCard size="medium" className="size-medium">
            <NbCardHeader>Used Fonts</NbCardHeader>
            <NbCardBody>
              <div className="font-row">
                <div className="header">
                  <div className="name bold">Open Sans</div>
                </div>
                <p>
                  Far far away, behind the word mountains, far from the
                  countries Vokalia and Consonantia, there live the blind
                  texts. Separated they live in Bookmarksgrove right at the
                  coast of the Semantics, a large language ocean.
                </p>
              </div>
            </NbCardBody>
          </NbCard>
        </div>

        <div className="col-md-6 col-xxxl-4">
          <NbCard size="medium" className="headings-card size-medium">
            <NbCardHeader>Headings</NbCardHeader>
            <NbCardBody>
              <div className="header">
                <div>
                  <h1>H1. Heading</h1>
                </div>
                <div className="detail">800 2.25rem (36px)</div>
              </div>
              <div className="header">
                <div>
                  <h2>H2. Heading</h2>
                </div>
                <div className="detail">800 2rem (32px)</div>
              </div>
              <div className="header">
                <div>
                  <h3>H3. Heading</h3>
                </div>
                <div className="detail">800 1.875rem (30px)</div>
              </div>
              <div className="header">
                <div>
                  <h4>H4. Heading</h4>
                </div>
                <div className="detail">800 1.625rem (26px)</div>
              </div>
              <div className="header">
                <div>
                  <h5>H5. Heading</h5>
                </div>
                <div className="detail">800 1.375rem (22px)</div>
              </div>
              <div className="header">
                <div>
                  <h6>H6. Heading</h6>
                </div>
                <div className="detail">800 1.125rem (18px)</div>
              </div>
            </NbCardBody>
          </NbCard>
        </div>

        <div className="col-md-6 col-xxxl-4">
          <NbCard className={`size-${articleCardSize}`}>
            <NbCardHeader>Article Example</NbCardHeader>
            <NbCardBody>
              <h4>So what's About the grammar?</h4>
              <p>
                Far far away, behind the word mountains, far from the countries{' '}
                <strong>Vokalia</strong> and <strong>Consonantia</strong>,
                there live the blind texts. They live in{' '}
                <strong>Bookmarksgrove</strong>.
              </p>
              <p>
                A small <strong>river named Duden</strong> flows by their place
                and supplies it with the necessary regelialia. It is a
                paradisematic country, in which roasted parts of sentences fly
                into your mouth. Even the all-powerful Pointing has no control
                about the blind texts it is an almost unorthographic life One
                day however a small line of blind text by the name of{' '}
                <a href="http://google.com" target="_blank" rel="noreferrer">
                  Lorem Ipsum
                </a>{' '}
                decided to leave for the far <strong>World of Grammar</strong>.
              </p>
            </NbCardBody>
          </NbCard>
        </div>

        <div className="col-md-6 col-xxxl-4">
          <NbCard size="large" className="size-large">
            <NbCardHeader>Font Colors</NbCardHeader>
            <NbCardBody>
              <div className="colors">
                {colorItems.map((item) => (
                  <div className={`item text-${item.cls}`} key={item.cls}>
                    <div className={`color ${item.bg}`}></div>
                    <div>
                      <h5 className={`text-${item.cls}`}>{item.label}</h5>
                      Far far away, behind the your awesomeness.
                    </div>
                  </div>
                ))}
              </div>
            </NbCardBody>
          </NbCard>
        </div>

        <div className="col-md-6 col-xxxl-4">
          <NbCard size="large" className="size-large">
            <NbCardHeader>Alerts</NbCardHeader>
            <NbCardBody>
              <NbAlert className="status-basic">
                <strong>Heads up!</strong> This alert needs your attention, but
                it's not super important.
              </NbAlert>
              <NbAlert status="primary" className="status-primary">
                <strong>Oh snap!</strong> Change a few things up and try
                submitting again.
              </NbAlert>
              <NbAlert status="success" className="status-success">
                <strong>Well done!</strong> You successfully read this important
                alert message.
              </NbAlert>
              <NbAlert status="info" className="status-info">
                <strong>Heads up!</strong> This alert needs your attention, but
                it's not super important.
              </NbAlert>
              <NbAlert status="warning" className="status-warning">
                <strong>Warning!</strong> Better check yourself, you're not
                looking too good.
              </NbAlert>
              <NbAlert status="danger" className="status-danger">
                <strong>Oh snap!</strong> Change a few things up and try
                submitting again.
              </NbAlert>
            </NbCardBody>
          </NbCard>
        </div>

        <div className="col-md-6 col-xxxl-4">
          <NbCard size="large" className="size-large">
            <NbCardHeader>Lists</NbCardHeader>
            <NbCardBody>
              <h4>Ordered List</h4>
              <ol className="mb-5">
                {listItems.map((item) => (
                  <li key={`ol-${item}`}>{item}</li>
                ))}
              </ol>

              <h4>Unordered List</h4>
              <ul className="mb-5">
                {listItems.map((item) => (
                  <li key={`ul-${item}`}>{item}</li>
                ))}
              </ul>
            </NbCardBody>
          </NbCard>
        </div>
      </div>
    </ngx-typography>
  );
}

const searchDemos = [
  { title: 'Layout Rotate Search', type: 'rotate-layout' },
  { title: 'Modal Zoomin Search', type: 'modal-zoomin' },
  { title: 'Modal Move Search', type: 'modal-move' },
  { title: 'Modal Drop Search', type: 'modal-drop' },
  { title: 'Modal Half Search', type: 'modal-half' },
  { title: 'Curtain Search', type: 'curtain' },
  { title: 'Column Curtain Search', type: 'column-curtain' },
];

export function UiSearchFieldsPage() {
  return (
    <ngx-search-fields dir="ltr">
      <div className="row">
        {searchDemos.map((demo) => (
          <div className="col-md-6" key={demo.type}>
            <NbCard>
              <NbCardHeader>{demo.title}</NbCardHeader>
              <NbCardBody>
                <SearchDemo type={demo.type} tag={demo.type} />
              </NbCardBody>
            </NbCard>
          </div>
        ))}
      </div>
    </ngx-search-fields>
  );
}
