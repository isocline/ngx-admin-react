import { useMemo, useState } from 'react';
import { useTheme } from '../../app/ThemeContext';
import { NbCard, NbCardHeader } from '../../lib/nb';

const PATTERN_LINES: Array<[number, number, number, number]> = [
  [-113.26, 123.26, 3.26, 6.74],
  [-103.26, 133.26, 13.26, 16.74],
  [-93.26, 143.26, 23.26, 26.74],
  [-83.26, 153.26, 33.26, 36.74],
  [-73.26, 163.26, 43.26, 46.74],
  [-63.26, 173.26, 53.26, 56.74],
  [-53.26, 123.26, 63.26, 6.74],
  [-43.26, 133.26, 73.26, 16.74],
  [-33.26, 143.26, 83.26, 26.74],
  [-23.26, 153.26, 93.26, 36.74],
  [-13.26, 163.26, 103.26, 46.74],
  [-3.26, 173.26, 113.26, 56.74],
  [6.74, 123.26, 123.26, 6.74],
  [16.74, 133.26, 133.26, 16.74],
  [26.74, 143.26, 143.26, 26.74],
  [36.74, 153.26, 153.26, 36.74],
  [46.74, 163.26, 163.26, 46.74],
  [56.74, 173.26, 173.26, 56.74],
  [-113.26, 63.26, 3.26, -53.26],
  [-103.26, 73.26, 13.26, -43.26],
  [-93.26, 83.26, 23.26, -33.26],
  [-83.26, 93.26, 33.26, -23.26],
  [-73.26, 103.26, 43.26, -13.26],
  [-63.26, 113.26, 53.26, -3.26],
  [-53.26, 63.26, 63.26, -53.26],
  [-43.26, 73.26, 73.26, -43.26],
  [-33.26, 83.26, 83.26, -33.26],
  [-23.26, 93.26, 93.26, -23.26],
  [-13.26, 103.26, 103.26, -13.26],
  [-3.26, 113.26, 113.26, -3.26],
  [6.74, 63.26, 123.26, -53.26],
  [16.74, 73.26, 133.26, -43.26],
  [26.74, 83.26, 143.26, -33.26],
  [36.74, 93.26, 153.26, -23.26],
  [46.74, 103.26, 163.26, -13.26],
  [56.74, 113.26, 173.26, -3.26],
  [-113.26, 3.26, 3.26, -113.26],
  [-103.26, 13.26, 13.26, -103.26],
  [-93.26, 23.26, 23.26, -93.26],
  [-83.26, 33.26, 33.26, -83.26],
  [-73.26, 43.26, 43.26, -73.26],
  [-63.26, 53.26, 53.26, -63.26],
  [-53.26, 3.26, 63.26, -113.26],
  [-43.26, 13.26, 73.26, -103.26],
  [-33.26, 23.26, 83.26, -93.26],
  [-23.26, 33.26, 93.26, -83.26],
  [-13.26, 43.26, 103.26, -73.26],
  [-3.26, 53.26, 113.26, -63.26],
  [6.74, 3.26, 123.26, -113.26],
  [16.74, 13.26, 133.26, -103.26],
  [26.74, 23.26, 143.26, -93.26],
  [36.74, 33.26, 153.26, -83.26],
  [46.74, 43.26, 163.26, -73.26],
  [56.74, 53.26, 173.26, -63.26],
];

const ROOM_SVG = {
  borders: [{ d: 'M186.21,130.05H216.37V160H186.21Z' }],
  stokedAreas: [
    { d: 'M562.71,225V354h-290V319H418.37a6.09,6.09,0,0,0,6.09-6.09V225Z' },
    { d: 'M8.09,130V347.91A6.09,6.09,0,0,0,14.18,354h54V130Z' },
    { d: 'M216.37,49.82H358.8V92.5H216.37Z' },
  ],
  rooms: [
    {
      id: '0',
      name: { text: 'Kitchen', x: 142, y: 240.8 },
      area: {
        d: 'M68.18,130V359.9A6.09,6.09,0,0,0,74.27,366h136a6.09,6.09,0,0,0,6.09-6.09V160H186.21V130Z',
      },
      border: {
        d:
          'M96,130H68.18V359.9A6.09,6.09,0,0,0,74.27,366h136a6.09,6.09,0,0,0,6.09-6.09V225 M152.71,' +
          '130H186.21V160H218.5',
      },
    },
    {
      id: '1',
      name: { text: 'Bedroom', x: 109, y: 66 },
      area: {
        d:
          'M152.71,130h63.66V8.09A6.09,6.09,0,0,0,210.27,2H8.09A6.09,6.09,0,0,0,2,8.09V123.95A6.09,' +
          '6.09,0,0,0,8.09,130H96Z',
      },
      border: {
        d:
          'M152.71,130h63.66V8.09A6.09,6.09,0,0,0,210.27,2H8.09A6.09,6.09,0,0,0,2,8.09V123.95A6.09' +
          ',6.09,0,0,0,8.09,130H96',
      },
    },
    {
      id: '2',
      name: { text: 'Living Room', x: 468, y: 134 },
      area: {
        d:
          'M358.8,160V49.82a6.09,6.09,0,0,1,6.09-6.09H570.78a6.09,6.09,0,0,1,6.09,6.09V218.9a6.09' +
          ',6.09,0,0,1-6.09,6.09h-212Z',
      },
      border: {
        d:
          'M358.8,160V49.82a6.09,6.09,0,0,1,6.09-6.09H570.78a6.09,6.09,0,0,1,6.09,6.09V218.9a6.09' +
          ',6.09,0,0,1-6.09,6.09h-212',
      },
    },
    {
      id: '3',
      name: { text: 'Hallway', x: 320, y: 273 },
      area: { d: 'M216.37,354V92.5H358.8V225H424.39V319H272.71V354Z' },
      border: {
        d:
          'M216.37,225V356 M216.21,162V92.5H358.8V160 M358.8,225H424.39V312.91a6.09,' +
          '6.09,0,0,1,-6.09,6.09H272.71V356',
      },
    },
  ],
};

interface RoomSelectorProps {
  darkBackground?: boolean;
  onSelect: (roomNumber: string) => void;
}

export function RoomSelector({ darkBackground = false, onSelect }: RoomSelectorProps) {
  const { theme } = useTheme();
  const [selectedRoom, setSelectedRoom] = useState<string>('2');
  const hideGrid = theme === 'corporate';
  const isIE =
    typeof navigator !== 'undefined' &&
    !!(navigator.userAgent.match(/Trident/) || navigator.userAgent.match(/MSIE/) || navigator.userAgent.match(/Edge/));
  const isFirefox =
    typeof navigator !== 'undefined' && navigator.userAgent.toLowerCase().indexOf('firefox') >= 0;

  const sortedRooms = useMemo(() => {
    return ROOM_SVG.rooms.slice(0).sort((a, b) => {
      if (a.id === selectedRoom) return 1;
      if (b.id === selectedRoom) return -1;
      return 0;
    });
  }, [selectedRoom]);

  const getUrlPath = (id: string) => {
    const baseEl = document.querySelector('base');
    const baseHref = (baseEl?.getAttribute('href') || '/').replace(/\/$/, '');
    const path = window.location.pathname.replace(/\/$/, '');
    return `url(${baseHref}${path}${id})`;
  };

  const selectRoom = (roomNumber: string) => {
    onSelect(roomNumber);
    setSelectedRoom(roomNumber);
  };

  const backgroundStyle = hideGrid
    ? { background: 'none' }
    : {
        backgroundImage: `url('/${darkBackground ? 'square_pattern_cosmic.svg' : 'square_pattern.svg'}')`,
      };

  return (
    <ngx-room-selector
      className={`ngx-scope-unknown-50${darkBackground ? ' dark-background' : ''}`}
      style={backgroundStyle}
    >
      <NbCard>
        <NbCardHeader>Room Management</NbCardHeader>
        <div className="room-selector">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            xmlnsXlink="http://www.w3.org/1999/xlink"
            viewBox="-20 -20 618.88 407.99"
            preserveAspectRatio="xMidYMid"
          >
            <defs>
              <filter id="f2" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur result="blurOut" in="StrokePaint" stdDeviation="3" />
              </filter>

              <pattern
                id="New_Pattern_Swatch_1"
                data-name="New Pattern Swatch 1"
                width="60"
                height="60"
                patternUnits="userSpaceOnUse"
                viewBox="0 0 60 60"
              >
                {PATTERN_LINES.map(([x1, y1, x2, y2], index) => (
                  <line
                    key={index}
                    className="stroke-pattern"
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                  />
                ))}
              </pattern>
            </defs>

            <g>
              {ROOM_SVG.borders.map((border, index) => (
                <path key={index} className="room-border" d={border.d} />
              ))}
            </g>

            <g>
              {ROOM_SVG.stokedAreas.map((strokedArea, index) => (
                <path
                  key={index}
                  className="stroked-element"
                  fill={getUrlPath('#New_Pattern_Swatch_1')}
                  d={strokedArea.d}
                />
              ))}
            </g>

            {sortedRooms.map((room) => (
              <g
                key={room.id}
                id={room.id}
                className={selectedRoom === room.id ? 'selected-room' : undefined}
              >
                <path
                  className="room-bg"
                  onClick={() => selectRoom(room.id)}
                  d={room.area.d}
                  style={{ filter: isIE || isFirefox ? 'inherit' : undefined }}
                />
                <path className="room-border" d={room.border.d} />
                <path
                  className="room-border room-border-glow"
                  d={room.border.d}
                  style={{ filter: isIE || isFirefox ? 'inherit' : undefined }}
                />
                <text
                  className="room-text"
                  onClick={() => selectRoom(room.id)}
                  textAnchor="middle"
                  x={room.name.x}
                  y={room.name.y}
                >
                  {room.name.text}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </NbCard>
    </ngx-room-selector>
  );
}
