import { useEffect, useRef, useState } from 'react';
import { playlist, type Track } from '../../data/player';
import {
  NbCard,
  NbCardBody,
  NbCardFooter,
  NbCardHeader,
  NbIcon,
} from '../../lib/nb';
import { formatTime, NebButton, useStable } from './ui';

interface PlayerProps {
  collapsed: boolean;
}

export function Player({ collapsed }: PlayerProps) {
  const initialIndex = useStable(() => Math.floor(Math.random() * playlist.length));
  const [trackIndex, setTrackIndex] = useState(initialIndex);
  const trackIndexRef = useRef(initialIndex);
  trackIndexRef.current = trackIndex;

  const [shuffle, setShuffle] = useState(false);
  const shuffleRef = useRef(shuffle);
  shuffleRef.current = shuffle;

  const [loop, setLoop] = useState(false);
  const [paused, setPaused] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(100);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const nextRef = useRef<() => void>(() => {});

  const track: Track = playlist[trackIndex];

  const loadTrack = (index: number, autoPlay: boolean) => {
    trackIndexRef.current = index;
    setTrackIndex(index);
    const audio = audioRef.current;
    if (!audio) return;
    audio.src = playlist[index].url;
    audio.load();
    if (autoPlay) {
      const result = audio.play();
      if (result && typeof result.catch === 'function') {
        result.catch(() => {
          // Playback can be blocked by the browser until user interaction.
        });
      }
    }
  };

  const prev = () => {
    const audio = audioRef.current;
    let index = trackIndexRef.current;
    if (audio && !audio.loop) {
      if (shuffleRef.current) {
        index = Math.floor(Math.random() * playlist.length);
      } else {
        index = index === 0 ? playlist.length - 1 : index - 1;
      }
    }
    loadTrack(index, true);
  };

  const next = () => {
    const audio = audioRef.current;
    let index = trackIndexRef.current;
    if (audio && !audio.loop) {
      if (shuffleRef.current) {
        index = Math.floor(Math.random() * playlist.length);
      } else {
        index = index === playlist.length - 1 ? 0 : index + 1;
      }
    }
    loadTrack(index, true);
  };
  nextRef.current = next;

  useEffect(() => {
    const audio = new Audio();
    audioRef.current = audio;

    const onLoadedMetadata = () => {
      setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    };
    const onTimeUpdate = () => {
      setCurrentTime(audio.currentTime || 0);
    };
    const onPlay = () => setPaused(false);
    const onPause = () => setPaused(true);
    const onVolumeChange = () => setVolume(audio.volume * 100);
    const onEnded = () => nextRef.current();

    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('durationchange', onLoadedMetadata);
    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('volumechange', onVolumeChange);
    audio.addEventListener('ended', onEnded);

    audio.src = playlist[trackIndexRef.current].url;
    audio.load();

    return () => {
      audio.pause();
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('durationchange', onLoadedMetadata);
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('volumechange', onVolumeChange);
      audio.removeEventListener('ended', onEnded);
      audio.src = '';
      audio.load();
      audioRef.current = null;
    };
  }, []);

  const playPause = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      const result = audio.play();
      if (result && typeof result.catch === 'function') {
        result.catch(() => {
          // Ignore blocked / unavailable preview.
        });
      }
    } else {
      audio.pause();
    }
  };

  const toggleShuffle = () => {
    setShuffle((value) => !value);
  };

  const toggleLoop = () => {
    const audio = audioRef.current;
    const nextLoop = !(audio ? audio.loop : loop);
    if (audio) audio.loop = nextLoop;
    setLoop(nextLoop);
  };

  const setPlayerVolume = (value: number) => {
    const audio = audioRef.current;
    if (audio) audio.volume = value / 100;
    setVolume(value);
  };

  const getVolume = () => {
    const audio = audioRef.current;
    return audio ? audio.volume * 100 : volume;
  };

  const setProgress = (value: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration) || audio.duration <= 0) return;
    audio.currentTime = (audio.duration * value) / 100;
    setCurrentTime(audio.currentTime);
  };

  const getProgress = () => {
    if (!duration || !Number.isFinite(duration)) return 0;
    return (currentTime / duration) * 100 || 0;
  };

  const progress = getProgress();
  const volumeValue = getVolume();

  return (
    <ngx-player className={`ngx-scope-unknown-49${collapsed ? ' collapsed' : ''}`}>
      <NbCard>
        <NbCardHeader className="header">My Playlist</NbCardHeader>

        <NbCardBody className="body">
          <div className="track-info">
            <div className="cover" style={{ backgroundImage: `url('${track.cover}')` }}></div>
            <div className="details">
              <h4 className={collapsed ? 'subtitle' : undefined}>{track.name}</h4>
              <span>{track.artist}</span>
            </div>
          </div>

          <div className="progress-wrap">
            <input
              dir="ltr"
              type="range"
              className="progress"
              value={progress}
              min="0"
              max="100"
              step="0.01"
              onChange={(event) => setProgress(Number(event.target.value))}
            />
            <div className="progress-foreground" style={{ width: `${progress}%` }}></div>
          </div>

          <div className="timing">
            <small className="current">{formatTime(currentTime)}</small>
            <small className="remaining">- {formatTime(duration - currentTime)}</small>
          </div>

          <div className="controls">
            <NebButton
              className={`control-button${shuffle ? ' on' : ''} appearance-ghost size-tiny shape-rectangle icon-start icon-end status-basic nb-transition`}
              type="button"
              onClick={toggleShuffle}
            >
              <NbIcon icon="shuffle-2-outline" pack="eva" />
            </NebButton>
            <NebButton
              className="control-button appearance-ghost size-medium shape-rectangle icon-start icon-end status-basic nb-transition"
              type="button"
              onClick={prev}
            >
              <NbIcon className="skip" icon="skip-back-outline" pack="eva" />
            </NebButton>
            <NebButton
              className="control-button play-button appearance-ghost size-medium shape-rectangle icon-start icon-end status-basic nb-transition"
              type="button"
              onClick={playPause}
            >
              <NbIcon
                className="play"
                icon={paused ? 'play-circle-outline' : 'pause-circle-outline'}
                pack="eva"
              />
            </NebButton>
            <NebButton
              className="control-button skip-forward-button appearance-ghost size-medium shape-rectangle icon-start icon-end status-basic nb-transition"
              type="button"
              onClick={next}
            >
              <NbIcon className="skip" icon="skip-forward-outline" pack="eva" />
            </NebButton>
            <NebButton
              className={`control-button${loop ? ' on' : ''} appearance-ghost size-tiny shape-rectangle icon-start icon-end status-basic nb-transition`}
              type="button"
              onClick={toggleLoop}
            >
              <NbIcon icon="repeat-outline" pack="eva" />
            </NebButton>
          </div>
        </NbCardBody>

        <NbCardFooter className="footer">
          <div className="volume">
            <NebButton
              className="appearance-ghost size-small shape-rectangle icon-start icon-end status-basic nb-transition"
              type="button"
              onClick={() => setPlayerVolume(0)}
            >
              <NbIcon className="volume-icon" icon="volume-down-outline" pack="eva" />
            </NebButton>
            <div className="progress-wrap">
              <input
                type="range"
                className="progress"
                value={volumeValue}
                max="100"
                onChange={(event) => setPlayerVolume(Number(event.target.value))}
              />
              <div className="progress-foreground" style={{ width: `${volumeValue}%` }}></div>
            </div>
            <NebButton
              className="appearance-ghost size-small shape-rectangle icon-start icon-end status-basic nb-transition"
              type="button"
              onClick={() => setPlayerVolume(100)}
            >
              <NbIcon className="volume-icon" icon="volume-up-outline" pack="eva" />
            </NebButton>
          </div>
        </NbCardFooter>
      </NbCard>
    </ngx-player>
  );
}
