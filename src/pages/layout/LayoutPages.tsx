import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Link, Outlet, useLocation } from 'react-router';
import {
  NbAccordion,
  NbCard,
  NbCardBody,
  NbCardHeader,
  NbList,
  NbListItem,
  NbRouteTabs,
} from '../../lib/nb';
import { loadNews, type NewsPost } from '../../data/news';
import {
  AccordionItem,
  NbBtn,
  NbUserEl,
  StepperEl,
  Tabset,
  type StepDef,
  type TabDef,
} from './layoutHelpers';
import './layout-pages.css';

const fruits: string[] = [
  'Lemons',
  'Raspberries',
  'Strawberries',
  'Blackberries',
  'Kiwis',
  'Grapefruit',
  'Avocado',
  'Watermelon',
  'Cantaloupe',
  'Oranges',
  'Peaches',
];

const users: { name: string; title: string }[] = [
  { name: 'Carla Espinosa', title: 'Nurse' },
  { name: 'Bob Kelso', title: 'Doctor of Medicine' },
  { name: 'Janitor', title: 'Janitor' },
  { name: 'Perry Cox', title: 'Doctor of Medicine' },
  { name: 'Ben Sullivan', title: 'Carpenter and photographer' },
];

export function LayoutStepperPage() {
  const [first, setFirst] = useState('');
  const [second, setSecond] = useState('');
  const [third, setThird] = useState('');
  const [dirty, setDirty] = useState<boolean[]>([false, false, false]);
  const [touched, setTouched] = useState<boolean[]>([false, false, false]);

  const setDirtyAt = (index: number, value = true) => {
    setDirty((prev) => prev.map((item, i) => (i === index ? value : item)));
  };
  const setTouchedAt = (index: number) => {
    setTouched((prev) => prev.map((item, i) => (i === index ? true : item)));
  };
  const resetWizard = () => {
    setFirst('');
    setSecond('');
    setThird('');
    setDirty([false, false, false]);
    setTouched([false, false, false]);
  };

  const simpleSteps: StepDef[] = [
    {
      label: 'First step',
      labelIsTemplate: true,
      content: ({ next }) => (
        <>
          <h3>Step content #1</h3>
          <NbBtn disabled type="submit">
            prev
          </NbBtn>
          <NbBtn type="submit" onClick={next}>
            next
          </NbBtn>
        </>
      ),
    },
    {
      label: 'Second step',
      labelIsTemplate: true,
      content: ({ next, prev }) => (
        <>
          <h3>Step content #2</h3>
          <NbBtn type="button" onClick={prev}>
            prev
          </NbBtn>
          <NbBtn type="submit" onClick={next}>
            next
          </NbBtn>
        </>
      ),
    },
    {
      label: 'Third step',
      content: ({ next, prev }) => (
        <>
          <h3>Step content #3</h3>
          <NbBtn type="button" onClick={prev}>
            prev
          </NbBtn>
          <NbBtn type="submit" onClick={next}>
            next
          </NbBtn>
        </>
      ),
    },
    {
      label: 'Fourth step',
      labelIsTemplate: true,
      content: ({ prev }) => (
        <>
          <h3>Step content #4</h3>
          <NbBtn type="button" onClick={prev}>
            prev
          </NbBtn>
          <NbBtn disabled type="submit">
            next
          </NbBtn>
        </>
      ),
    },
  ];

  const wizardSteps: StepDef[] = [
    {
      label: 'First step',
      isValid: () => first.trim().length > 0,
      content: ({ next }) => (
        <form
          className="step-container"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            setDirtyAt(0);
            next();
          }}
        >
          <p className="lorem">
            Lorizzle ipsum dolizzle stuff fizzle, consectetuer adipiscing break it
            down. Nullizzle sapien velizzle, my shizz pimpin', shizzle my nizzle
            crocodizzle shut the shizzle up, gravida vizzle, dang.
          </p>
          <div className="input-group">
            <input
              type="text"
              placeholder="Enter your name"
              className={`form-control${
                first.trim().length === 0 && (dirty[0] || touched[0])
                  ? ' form-control-danger'
                  : ''
              }`}
              value={first}
              onChange={(e) => {
                setFirst(e.target.value);
                if (e.target.value) setDirtyAt(0);
              }}
              onBlur={() => setTouchedAt(0)}
            />
          </div>
          <NbBtn type="submit">next</NbBtn>
        </form>
      ),
    },
    {
      label: 'Second step',
      isValid: () => second.trim().length > 0,
      content: ({ next, prev }) => (
        <form
          className="step-container"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            setDirtyAt(1);
            next();
          }}
        >
          <p className="lorem">
            Pellentesque we gonna chung tortor. Sizzle pizzle. Fizzle izzle dolor
            dapibus fo shizzle mah nizzle fo rizzle, mah home g-dizzle tempus
            tempor. Maurizzle cool nibh owned turpizzle. My shizz fo shizzle
            tortor.
          </p>
          <div className="input-group">
            <input
              type="text"
              placeholder="Enter favorite movie"
              className={`form-control${
                second.trim().length === 0 && (dirty[1] || touched[1])
                  ? ' form-control-danger'
                  : ''
              }`}
              value={second}
              onChange={(e) => {
                setSecond(e.target.value);
                if (e.target.value) setDirtyAt(1);
              }}
              onBlur={() => setTouchedAt(1)}
            />
          </div>
          <NbBtn type="button" onClick={prev}>
            prev
          </NbBtn>
          <NbBtn type="submit">next</NbBtn>
        </form>
      ),
    },
    {
      label: 'Third step',
      isValid: () => third.trim().length > 0,
      content: ({ next, prev }) => (
        <form
          className="step-container"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            setDirtyAt(2);
            next();
          }}
        >
          <p className="lorem">
            Things boom shackalack rhoncus yo. In fo shizzle my nizzle gangsta
            platea dictumst. Check it out pot.
          </p>
          <div className="input-group">
            <input
              type="text"
              placeholder="Enter something"
              className={`form-control${
                third.trim().length === 0 && (dirty[2] || touched[2])
                  ? ' form-control-danger'
                  : ''
              }`}
              value={third}
              onChange={(e) => {
                setThird(e.target.value);
                if (e.target.value) setDirtyAt(2);
              }}
              onBlur={() => setTouchedAt(2)}
            />
          </div>
          <NbBtn type="button" onClick={prev}>
            prev
          </NbBtn>
          <NbBtn type="submit">Confirm</NbBtn>
        </form>
      ),
    },
    {
      label: 'Third step',
      hidden: true,
      isValid: () => third.trim().length > 0,
      content: ({ reset }) => (
        <div className="step-container">
          <h3>Wizard completed!</h3>
          <NbBtn type="button" onClick={reset}>
            Try again
          </NbBtn>
        </div>
      ),
    },
  ];

  const verticalSteps: StepDef[] = [
    {
      label: 'First step',
      content: ({ next }) => (
        <>
          <h3>Step content #1</h3>
          <p className="lorem">
            Proin varius accumsan semper. Praesent consequat tincidunt sagittis.
            Curabitur egestas sem a ipsum bibendum, sit amet fringilla orci
            efficitur. Nam bibendum lectus ut viverra tristique. Fusce eu pulvinar
            magna, quis viverra ex. Lorem ipsum dolor sit amet, consectetur
            adipiscing elit. Praesent metus turpis, commodo vel placerat quis,
            lobortis in ligula.
          </p>
          <NbBtn disabled type="submit">
            prev
          </NbBtn>
          <NbBtn type="submit" onClick={next}>
            next
          </NbBtn>
        </>
      ),
    },
    {
      label: 'Second step',
      content: ({ next, prev }) => (
        <>
          <h3>Step content #2</h3>
          <p className="lorem">
            Curabitur luctus mattis risus nec condimentum. Donec at dui turpis.
            Sed vehicula fringilla rutrum. Nullam sed ornare magna. Mauris vitae
            laoreet diam. Mauris fermentum ligula at lacinia semper. Nulla
            placerat dui eu sapien pellentesque, eu placerat leo luctus. Cras
            pharetra blandit fermentum.
          </p>
          <NbBtn type="button" onClick={prev}>
            prev
          </NbBtn>
          <NbBtn type="submit" onClick={next}>
            next
          </NbBtn>
        </>
      ),
    },
    {
      label: 'Third step',
      content: ({ next, prev }) => (
        <>
          <h3>Step content #3</h3>
          <p className="lorem">
            Proin varius accumsan semper. Praesent consequat tincidunt sagittis.
            Curabitur egestas sem a ipsum bibendum, sit amet fringilla orci
            efficitur. Nam bibendum lectus ut viverra tristique. Fusce eu pulvinar
            magna, quis viverra ex. Lorem ipsum dolor sit amet, consectetur
            adipiscing elit. Praesent metus turpis, commodo vel placerat quis,
            lobortis in ligula.
          </p>
          <p className="lorem">
            Curabitur luctus mattis risus nec condimentum. Donec at dui turpis.
            Sed vehicula fringilla rutrum. Nullam sed ornare magna. Mauris vitae
            laoreet diam. Mauris fermentum ligula at lacinia semper. Nulla
            placerat dui eu sapien pellentesque, eu placerat leo luctus. Cras
            pharetra blandit fermentum.
          </p>
          <NbBtn type="button" onClick={prev}>
            prev
          </NbBtn>
          <NbBtn type="submit" onClick={next}>
            next
          </NbBtn>
        </>
      ),
    },
    {
      label: 'Fourth step',
      content: ({ prev }) => (
        <>
          <h3>Step content #4</h3>
          <p className="lorem">
            Proin varius accumsan semper. Praesent consequat tincidunt sagittis.
            Curabitur egestas sem a ipsum bibendum, sit amet fringilla orci
            efficitur. Nam bibendum lectus ut viverra tristique. Fusce eu pulvinar
            magna, quis viverra ex.
          </p>
          <NbBtn type="button" onClick={prev}>
            prev
          </NbBtn>
          <NbBtn disabled type="submit">
            next
          </NbBtn>
        </>
      ),
    },
  ];

  return (
    <ngx-stepper className="ngx-scope-unknown-29" dir="ltr">
      <NbCard className="col-md-12 col-lg-12 col-xxxl-12">
        <NbCardBody>
          <StepperEl orientation="horizontal" steps={simpleSteps} />
        </NbCardBody>
      </NbCard>

      <div className="steppers-container row">
        <div className="col-md-12 col-lg-6 col-xxxl-6">
          <NbCard>
            <NbCardBody>
              <StepperEl
                orientation="horizontal"
                steps={wizardSteps}
                onReset={resetWizard}
              />
            </NbCardBody>
          </NbCard>
        </div>

        <div className="col-md-12 col-lg-6 col-xxxl-6">
          <NbCard size="medium" className="size-medium">
            <NbCardBody>
              <StepperEl orientation="vertical" steps={verticalSteps} />
            </NbCardBody>
          </NbCard>
        </div>
      </div>
    </ngx-stepper>
  );
}

export function LayoutListPage() {
  return (
    <ngx-list className="ngx-scope-ngx-list" dir="ltr">
      <div className="lists row">
        <div className="col-md-12 col-lg-6 col-xxxl-6">
          <NbCard className="list-card">
            <NbCardHeader>Some Fruits</NbCardHeader>
            <NbCardBody>
              <NbList role="list">
                {fruits.map((fruit) => (
                  <NbListItem key={fruit} role="listitem">
                    {fruit}
                  </NbListItem>
                ))}
              </NbList>
            </NbCardBody>
          </NbCard>
        </div>

        <div className="col-md-12 col-lg-6 col-xxxl-6">
          <NbCard size="small" className="list-card size-small">
            <NbCardHeader>Users</NbCardHeader>
            <NbList role="list">
              {users.map((user) => (
                <NbListItem key={user.name} role="listitem">
                  <NbUserEl name={user.name} title={user.title} />
                </NbListItem>
              ))}
            </NbList>
          </NbCard>
        </div>
      </div>
    </ngx-list>
  );
}

function NewsPostPlaceholder() {
  return (
    <ngx-news-post-placeholder
      className="ngx-scope-ngx-news-post-placeholder"
      aria-label="Loading"
    >
      <div className="title-placeholder"></div>
      <div className="text-placeholder"></div>
      <div className="link-placeholder"></div>
    </ngx-news-post-placeholder>
  );
}

function NewsPostItem({ post }: { post: NewsPost }) {
  return (
    <ngx-news-post>
      <article>
        <h2>{post.title}</h2>
        <p>{post.text}</p>
        <a href={post.link}>Read full article</a>
      </article>
    </ngx-news-post>
  );
}

const PAGE_SIZE = 10;
const THRESHOLD = 500;

function InfiniteCard({
  title,
  ownScroll,
}: {
  title: string;
  ownScroll?: boolean;
}) {
  const [news, setNews] = useState<NewsPost[]>([]);
  const [placeholders, setPlaceholders] = useState<number[]>([]);
  const loadingRef = useRef(false);
  const pageRef = useRef(1);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const loadNext = useCallback(() => {
    if (loadingRef.current) return;
    loadingRef.current = true;
    setPlaceholders(Array.from({ length: PAGE_SIZE }, (_, index) => index));
    const page = pageRef.current;
    loadNews(page, PAGE_SIZE).then((nextNews) => {
      loadingRef.current = false;
      pageRef.current = page + 1;
      if (!mountedRef.current) return;
      setPlaceholders([]);
      setNews((prev) => [...prev, ...nextNews]);
    });
  }, []);

  useEffect(() => {
    // Angular's infinite list performs an initial bottom-threshold check.
    loadNext();
  }, [loadNext]);

  useEffect(() => {
    if (ownScroll) return;
    const checkWindow = () => {
      const doc = document.documentElement;
      const distance = doc.scrollHeight - window.scrollY - window.innerHeight;
      if (distance <= THRESHOLD) {
        loadNext();
      }
    };
    window.addEventListener('scroll', checkWindow);
    return () => window.removeEventListener('scroll', checkWindow);
  }, [ownScroll, loadNext]);

  const handleElementScroll = (event: React.UIEvent<HTMLElement>) => {
    const el = event.currentTarget;
    const distance = el.scrollHeight - el.scrollTop - el.clientHeight;
    if (distance <= THRESHOLD) {
      loadNext();
    }
  };

  const attrs: Record<string, unknown> = { nbinfinitelist: '' };
  if (!ownScroll) attrs.listenwindowscroll = '';

  return (
    <div className="col-md-12 col-lg-6 col-xxxl-6">
      <NbCard className={ownScroll ? 'own-scroll' : ''}>
        <NbCardHeader>{title}</NbCardHeader>
        <NbList
          {...attrs}
          role="list"
          onScroll={ownScroll ? handleElementScroll : undefined}
        >
          {news.map((post, index) => (
            <NbListItem key={`news-${index}`} role="listitem">
              <NewsPostItem post={post} />
            </NbListItem>
          ))}
          {placeholders.map((_, index) => (
            <NbListItem key={`placeholder-${index}`} role="listitem">
              <NewsPostPlaceholder />
            </NbListItem>
          ))}
        </NbList>
      </NbCard>
    </div>
  );
}

export function LayoutInfiniteListPage() {
  return (
    <ngx-infinite-list className="ngx-scope-ngx-infinite-list" dir="ltr">
      <div className="infinite-cards row">
        <InfiniteCard title="Own Scroll" ownScroll />
        <InfiniteCard title="Window Scroll" />
      </div>
    </ngx-infinite-list>
  );
}

const ACCORDION_BODY =
  'A nebula is an interstellar cloud of dust, hydrogen, helium and other ionized gases. Originally, nebula was a name for any diffuse astronomical object, including galaxies beyond the Milky Way.';

export function LayoutAccordionPage() {
  const [singleOpen, setSingleOpen] = useState<number | null>(null);
  const [multiOpen, setMultiOpen] = useState<boolean[]>([false, false, false]);

  const headers = ['Product Details', 'Reviews', 'Edit'];

  return (
    <ngx-accordion className="ngx-scope-ngx-accordion" dir="ltr">
      <div className="accordions-container row">
        <div className="accordion-container col-md-12 col-lg-6 col-xxxl-6">
          <NbCard>
            <NbCardHeader>Toggle Accordion By Button</NbCardHeader>
            <NbCardBody>
              <NbBtn
                onClick={() =>
                  setSingleOpen((prev) => (prev === 0 ? null : 0))
                }
              >
                Toggle First Item
              </NbBtn>
            </NbCardBody>
          </NbCard>

          <NbAccordion>
            {headers.map((header, index) => (
              <AccordionItem
                key={`single-${header}`}
                header={header}
                body={ACCORDION_BODY}
                expanded={singleOpen === index}
                onToggle={() =>
                  setSingleOpen((prev) => (prev === index ? null : index))
                }
              />
            ))}
          </NbAccordion>
        </div>

        <div className="accordion-container col-md-12 col-lg-6 col-xxxl-6">
          <NbAccordion multi="">
            {headers.map((header, index) => (
              <AccordionItem
                key={`multi-${header}`}
                header={header}
                body={ACCORDION_BODY}
                expanded={multiOpen[index]}
                onToggle={() =>
                  setMultiOpen((prev) =>
                    prev.map((value, i) => (i === index ? !value : value)),
                  )
                }
              />
            ))}
          </NbAccordion>
        </div>
      </div>
    </ngx-accordion>
  );
}

const simpleTabOne = (
  <p>
    In 1975, the first general purpose home automation network technology,{' '}
    <a
      target="_blank"
      href="https://en.wikipedia.org/wiki/X10_(industry_standard)"
      title="X10 (industry standard)"
      rel="noreferrer"
    >
      X10
    </a>
    , was developed. It is a communication protocol for electronic devices. It
    primarily uses{' '}
    <a
      target="_blank"
      href="https://en.wikipedia.org/wiki/Electric_power_transmission"
      title="Electric power transmission"
      rel="noreferrer"
    >
      electric power transmission
    </a>{' '}
    wiring for signalling and control, where the signals involve brief{' '}
    <a
      target="_blank"
      href="https://en.wikipedia.org/wiki/Radio_frequency"
      title="Radio frequency"
      rel="noreferrer"
    >
      radio frequency
    </a>{' '}
    bursts of{' '}
    <a
      target="_blank"
      href="https://en.wikipedia.org/wiki/Digital_data"
      title="Digital data"
      rel="noreferrer"
    >
      digital data
    </a>
    , and remains the most widely available.
    <sup id="cite_ref-8" className="reference">
      <a target="_blank" href="https://en.wikipedia.org#cite_note-8" rel="noreferrer">
        [8]
      </a>
    </sup>{' '}
    By 1978, X10 products included a 16 channel command console, a lamp module,
    and an appliance module. Soon after came the wall switch module and the first
    X10 timer.
  </p>
);

const fullWidthTabOne = (
  <>
    <p>
      <b>Home automation</b> or <b>smart home</b>
      <sup id="cite_ref-Smart_Home_1-0" className="reference">
        <a
          target="_blank"
          href="https://en.wikipedia.org#cite_note-Smart_Home-1"
          rel="noreferrer"
        >
          [1]
        </a>
      </sup>{' '}
      (also known as <b>domotics</b>
      <sup id="cite_ref-t3_2-0" className="reference">
        <a
          target="_blank"
          href="https://en.wikipedia.org#cite_note-t3-2"
          rel="noreferrer"
        >
          [2]
        </a>
      </sup>
      ) is{' '}
      <a
        target="_blank"
        href="https://en.wikipedia.org/wiki/Building_automation"
        title="Building automation"
        rel="noreferrer"
      >
        building automation
      </a>{' '}
      for the home. It involves the control and automation of lighting, heating
      (such as{' '}
      <a
        target="_blank"
        href="https://en.wikipedia.org/wiki/Smart_thermostat"
        title="Smart thermostat"
        rel="noreferrer"
      >
        smart thermostats
      </a>
      ), ventilation, air conditioning (
      <a
        target="_blank"
        href="https://en.wikipedia.org/wiki/HVAC"
        title="HVAC"
        rel="noreferrer"
      >
        HVAC
      </a>
      ), and security, as well as{' '}
      <a
        target="_blank"
        href="https://en.wikipedia.org/wiki/Home_appliance"
        title="Home appliance"
        rel="noreferrer"
      >
        home appliances
      </a>{' '}
      such as washer/dryers, ovens or refrigerators/freezers.{' '}
      <a
        target="_blank"
        href="https://en.wikipedia.org/wiki/Wi-Fi"
        title="Wi-Fi"
        rel="noreferrer"
      >
        Wi-Fi
      </a>{' '}
      is often used for remote monitoring and control. Home devices, when
      remotely monitored and controlled via the Internet, are an important
      constituent of the{' '}
      <a
        target="_blank"
        href="https://en.wikipedia.org/wiki/Internet_of_Things"
        className="mw-redirect"
        title="Internet of Things"
        rel="noreferrer"
      >
        Internet of Things
      </a>
      . Modern systems generally consist of switches and sensors connected to a
      central hub sometimes called a "gateway" from which the system is
      controlled with a{' '}
      <a
        target="_blank"
        href="https://en.wikipedia.org/wiki/User_interface"
        title="User interface"
        rel="noreferrer"
      >
        user interface
      </a>{' '}
      that is interacted either with a wall-mounted terminal, mobile phone
      software,{' '}
      <a
        target="_blank"
        href="https://en.wikipedia.org/wiki/Tablet_computer"
        title="Tablet computer"
        rel="noreferrer"
      >
        tablet computer
      </a>{' '}
      or a web interface, often but not always via Internet cloud services.
    </p>
    <p>
      While there are many competing vendors, there are very few worldwide
      accepted industry standards and the smart home space is heavily fragmented.
      <sup id="cite_ref-3" className="reference">
        <a target="_blank" href="https://en.wikipedia.org#cite_note-3" rel="noreferrer">
          [3]
        </a>
      </sup>{' '}
      Popular{' '}
      <a
        target="_blank"
        href="https://en.wikipedia.org/wiki/Communications_protocol"
        title="Communications protocol"
        rel="noreferrer"
      >
        communications protocol
      </a>{' '}
      for products include{' '}
      <a
        target="_blank"
        href="https://en.wikipedia.org/wiki/X10_(industry_standard)"
        title="X10 (industry standard)"
        rel="noreferrer"
      >
        X10
      </a>
      ,{' '}
      <a
        target="_blank"
        href="https://en.wikipedia.org/wiki/Ethernet"
        title="Ethernet"
        rel="noreferrer"
      >
        Ethernet
      </a>
      ,{' '}
      <a
        target="_blank"
        href="https://en.wikipedia.org/wiki/RS-485"
        title="RS-485"
        rel="noreferrer"
      >
        RS-485
      </a>
      ,{' '}
      <a
        target="_blank"
        href="https://en.wikipedia.org/wiki/6LoWPAN"
        title="6LoWPAN"
        rel="noreferrer"
      >
        6LoWPAN
      </a>
      ,{' '}
      <a
        target="_blank"
        href="https://en.wikipedia.org/wiki/Bluetooth_low_energy"
        className="mw-redirect"
        title="Bluetooth low energy"
        rel="noreferrer"
      >
        Bluetooth LE (BLE)
      </a>
      ,{' '}
      <a
        target="_blank"
        href="https://en.wikipedia.org/wiki/ZigBee"
        className="mw-redirect"
        title="ZigBee"
        rel="noreferrer"
      >
        ZigBee
      </a>{' '}
      and{' '}
      <a
        target="_blank"
        href="https://en.wikipedia.org/wiki/Z-Wave"
        title="Z-Wave"
        rel="noreferrer"
      >
        Z-Wave
      </a>
      , or other proprietary protocols all of which are incompatible with each
      other.
      <sup id="cite_ref-crhomephone_4-0" className="reference">
        <a
          target="_blank"
          href="https://en.wikipedia.org#cite_note-crhomephone-4"
          rel="noreferrer"
        >
          [4]
        </a>
      </sup>{' '}
      Manufacturers often prevent independent implementations by withholding
      documentation and by litigation.
      <sup id="cite_ref-5" className="reference">
        <a target="_blank" href="https://en.wikipedia.org#cite_note-5" rel="noreferrer">
          [5]
        </a>
      </sup>
    </p>
  </>
);

export function LayoutTabsPage() {
  const location = useLocation();
  const routeTabs = [
    { title: 'Route tab #1', route: '/pages/layout/tabs/tab1' },
    { title: 'Route tab #2', route: '/pages/layout/tabs/tab2' },
  ];

  const simpleTabs: TabDef[] = [
    { title: 'Simple Tab #1', content: simpleTabOne },
    { title: 'Simple Tab #2', content: <span>Content #2</span> },
    { title: 'Simple Tab #3', content: <span>Content #3</span> },
  ];

  const fullWidthTabs: TabDef[] = [
    { title: 'Full width tab #1', content: fullWidthTabOne },
    { title: 'Full width tab #2', content: <span>Content #2</span> },
    { title: 'Full width tab #3', content: <span>Content #3</span> },
  ];

  return (
    <ngx-tabs className="ngx-scope-unknown-30" dir="ltr">
      <div className="row">
        <div className="col-md-12 col-lg-6">
          <NbCard size="small" className="size-small">
            <Tabset tabs={simpleTabs} />
          </NbCard>
        </div>

        <div className="col-md-12 col-lg-6">
          <NbCard size="small" className="size-small">
            <NbRouteTabs>
              <ul className="route-tabset">
                {routeTabs.map((tab) => {
                  const active = location.pathname === tab.route;
                  return (
                    <li
                      key={tab.route}
                      className={`route-tab${active ? ' active' : ''}`}
                    >
                      <Link className="tab-link" to={tab.route}>
                        <span className="tab-text">{tab.title}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <Outlet />
            </NbRouteTabs>
          </NbCard>
        </div>

        <div className="col-12">
          <NbCard size="small" className="size-small">
            <Tabset fullWidth tabs={fullWidthTabs} />
          </NbCard>
        </div>
      </div>
    </ngx-tabs>
  );
}

export function LayoutTab1Page() {
  return (
    <ngx-tab1>
      <p>
        Early home automation began with labor-saving machines. Self-contained
        electric or gas powered{' '}
        <a
          target="_blank"
          href="https://en.wikipedia.org/wiki/Home_appliances"
          rel="noreferrer"
        >
          home appliances
        </a>{' '}
        became viable in the 1900s with the introduction of{' '}
        <a
          target="_blank"
          href="https://en.wikipedia.org/wiki/Electric_power_distribution"
          rel="noreferrer"
        >
          electric power distribution
        </a>{' '}
        and led to the introduction of washing machines (1904), water heaters
        (1889), refrigerators, sewing machines, dishwashers, and clothes dryers.
      </p>
    </ngx-tab1>
  );
}

export function LayoutTab2Page() {
  return (
    <ngx-tab2>
      <p>Tab 2 works!</p>
    </ngx-tab2>
  );
}
