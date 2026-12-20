import { useState } from 'react';
import { useTheme } from '../../app/ThemeContext';
import { NbCard, NbIcon } from '../../lib/nb';
import { Player } from './Player';
import { RoomSelector } from './RoomSelector';
import { NB_BREAKPOINTS_MAP, useNbBreakpoint } from './ui';

export function Rooms() {
  const { theme } = useTheme();
  const breakpoint = useNbBreakpoint();

  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<string | undefined>(undefined);

  const isDarkTheme = theme === 'cosmic' || theme === 'dark';
  const isCollapsed = () => !expanded;

  const select = (roomNumber: string) => {
    if (selected === roomNumber) {
      setExpanded(true);
    } else {
      setExpanded(false);
    }
    setSelected(roomNumber);
  };

  const collapse = () => {
    setExpanded(false);
  };

  const cardSizeClass = breakpoint.width >= NB_BREAKPOINTS_MAP.sm ? 'size-giant' : '';
  const playerCollapsed = isCollapsed() && breakpoint.width <= NB_BREAKPOINTS_MAP.md;

  return (
    <ngx-rooms className={`ngx-scope-ngx-rooms${expanded ? ' expanded' : ''}`}>
      <NbCard className={cardSizeClass} size={cardSizeClass ? 'giant' : undefined}>
        <NbIcon
          icon="arrow-ios-downward"
          pack="eva"
          className="collapse"
          onClick={collapse}
          hidden={!expanded}
        />
        <RoomSelector darkBackground={isDarkTheme} onSelect={select} />
        <Player collapsed={playerCollapsed} />
      </NbCard>
    </ngx-rooms>
  );
}
