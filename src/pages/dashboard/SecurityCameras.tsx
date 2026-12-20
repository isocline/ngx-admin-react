import { useState } from 'react';
import { getCamerasData } from '../../data';
import { NbAction, NbActions, NbCard, NbCardFooter, NbCardHeader, NbIcon } from '../../lib/nb';
import { NB_BREAKPOINTS_MAP, NebButton, useNbBreakpoint, useStable } from './ui';

export function SecurityCameras() {
  const cameras = useStable(() => getCamerasData());
  const [selectedCamera, setSelectedCamera] = useState<any>(() => cameras[0]);
  const [isSingleView, setIsSingleView] = useState(false);
  const breakpoint = useNbBreakpoint();
  const actionSize = breakpoint.width > NB_BREAKPOINTS_MAP.md ? 'medium' : 'small';

  const selectCamera = (camera: any) => {
    setSelectedCamera(camera);
    setIsSingleView(true);
  };

  return (
    <ngx-security-cameras className="ngx-scope-ngx-security-cameras">
      <NbCard className="size-giant" size="giant">
        <NbCardHeader>
          {' '}
          Security Cameras
          <NebButton
            className={`single-view-button appearance-${
              isSingleView ? 'filled' : 'outline'
            } size-small shape-rectangle status-basic nb-transition`}
            type="button"
            onClick={() => setIsSingleView(true)}
          >
            <i className="nb-square"></i>
          </NebButton>
          <NebButton
            className={`grid-view-button appearance-${
              isSingleView ? 'outline' : 'filled'
            } size-small shape-rectangle icon-start icon-end status-basic nb-transition`}
            type="button"
            onClick={() => setIsSingleView(false)}
          >
            <NbIcon icon="grid" pack="eva" />
          </NebButton>
        </NbCardHeader>

        <div className="grid-container">
          {isSingleView ? (
            <div className="single-view">
              <div
                className="camera"
                style={{ backgroundImage: `url(${selectedCamera?.source})` }}
              >
                <span className="camera-name">{selectedCamera?.title}</span>
              </div>
            </div>
          ) : (
            <div className="grid-view">
              {cameras.map((camera: any) => (
                <div
                  key={camera.title}
                  className="camera"
                  style={{ backgroundImage: `url(${camera.source})` }}
                  onClick={() => selectCamera(camera)}
                >
                  <span className="camera-name">{camera.title}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <NbCardFooter>
          <NbActions className={`full-width size-${actionSize}`}>
            <NbAction>
              <NbIcon icon="pause-circle-outline" pack="eva" />
              Pause
            </NbAction>
            <NbAction>
              <NbIcon icon="list-outline" pack="eva" />
              Logs
            </NbAction>
            <NbAction>
              <NbIcon icon="search-outline" pack="eva" />
              Search
            </NbAction>
            <NbAction>
              <NbIcon icon="settings-2-outline" pack="eva" />
              Setup
            </NbAction>
          </NbActions>
        </NbCardFooter>
      </NbCard>
    </ngx-security-cameras>
  );
}
