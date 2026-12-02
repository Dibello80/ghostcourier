import React, { useEffect, useRef, useState } from 'react';
import { setAudioModeAsync, useAudioPlayer } from 'expo-audio';
import { AppState, StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import game from './generated/game';

const source = { html: game };
const localNavigation = ({ url }) => url === 'about:blank';

function useGameCue(source, configured, muted) {
  const player = useAudioPlayer(source);
  const [plays, setPlays] = useState(0);

  useEffect(() => { player.muted = muted; }, [player, muted]);

  useEffect(() => {
    if (!configured || plays === 0) return;
    let current = true;
    player.seekTo(0).then(() => {
      if (current) player.play();
    }).catch(() => {});
    return () => { current = false; };
  }, [configured, plays, player]);

  return () => setPlays(count => count + 1);
}

export default function App() {
  const [route, setRoute] = useState(null);
  const [muted, setMuted] = useState(false);
  const [configured, setConfigured] = useState(false);
  const first = useAudioPlayer(require('./generated/route-1.wav'));
  const second = useAudioPlayer(require('./generated/route-2.wav'));
  const third = useAudioPlayer(require('./generated/route-3.wav'));
  const fourth = useAudioPlayer(require('./generated/route-4.wav'));
  const menuTheme = useAudioPlayer(require('./generated/route-5.wav'));
  const wallTheme = useAudioPlayer(require('./generated/route-6.wav'));
  const invasionTheme = useAudioPlayer(require('./generated/route-7.wav'));
  const playDelivery = useGameCue(require('./generated/delivery.wav'), configured, muted);
  const playInvasionHit = useGameCue(require('./generated/invasion-hit.wav'), configured, muted);
  const playHit = useGameCue(require('./generated/hit.wav'), configured, muted);
  const playPickup = useGameCue(require('./generated/pickup.wav'), configured, muted);
  const playDefeat = useGameCue(require('./generated/defeat.wav'), configured, muted);
  const playMazeDefeat = useGameCue(require('./generated/maze-defeat.wav'), configured, muted);
  const playOrb = useGameCue(require('./generated/orb.wav'), configured, muted);
  const playPop = useGameCue(require('./generated/pop.wav'), configured, muted);
  const playShot = useGameCue(require('./generated/shot.wav'), configured, muted);
  const shimmer = useAudioPlayer(require('./generated/slip.wav'));
  const [slipping, setSlipping] = useState(false);
  const playPortal = useGameCue(require('./generated/portal.wav'), configured, muted);
  const raceEngine=useAudioPlayer(require('./generated/race-engine.wav'));
  const raceRival=useAudioPlayer(require('./generated/race-rival.wav'));
  const raceBeep=useGameCue(require('./generated/race-beep.wav'),configured,muted);
  const raceGo=useGameCue(require('./generated/race-go.wav'),configured,muted);
  const [raceAudio,setRaceAudio]=useState(null);
  const raceActive=!!raceAudio;
  useEffect(()=>{if(!configured||!raceActive){raceEngine.pause();raceRival.pause();return;}raceEngine.loop=raceRival.loop=true;raceEngine.play();raceRival.play();return()=>{raceEngine.pause();raceRival.pause();};},[configured,raceActive,raceEngine,raceRival]);
  useEffect(()=>{raceEngine.muted=raceRival.muted=muted;if(raceAudio){raceEngine.volume=.43;raceRival.volume=.25*raceAudio[1];raceEngine.shouldCorrectPitch=false;raceRival.shouldCorrectPitch=false;raceEngine.setPlaybackRate(Math.max(.65,raceAudio[0]));}},[raceAudio,muted,raceEngine,raceRival]);
  const lastRoute = useRef(null);

  useEffect(() => {
    let active = true;
    let retry;
    let configuring = false;
    const configure = async () => {
      if (!active || configuring) return;
      configuring = true;
      try {
        await setAudioModeAsync({ playsInSilentMode: true, interruptionMode: 'mixWithOthers', allowsRecording: false });
        if (active) setConfigured(true);
      } catch (error) {
        console.warn('Could not configure playback', error);
        if (active) {
          setConfigured(false);
          clearTimeout(retry);
          retry = setTimeout(configure, 1000);
        }
      } finally {
        configuring = false;
      }
    };
    configure();
    const subscription = AppState.addEventListener('change', state => {
      if (state === 'active') { clearTimeout(retry); configure(); }
    });
    return () => {
      active = false;
      clearTimeout(retry);
      subscription.remove();
    };
  }, []);

  useEffect(() => {
    if (!configured) return;
    [first, second, third, fourth, menuTheme, wallTheme, invasionTheme].forEach((player, index) => {
      if (index === route) {
        player.loop = true;
        player.volume = index === 3 ? .55 : index === 6 ? .70 : 1;
        player.muted = muted;
        if (lastRoute.current !== route || !player.playing) {
          player.seekTo(0).catch(() => {});
          player.play();
        }
      } else if (index === lastRoute.current) {
        player.pause();
      }
    });
    lastRoute.current = route;
  }, [configured, first, second, third, fourth, menuTheme, wallTheme, invasionTheme, route, muted]);

  useEffect(() => { shimmer.muted = muted; }, [shimmer, muted]);

  useEffect(() => {
    if (!configured || !slipping) return;
    let active = true;
    shimmer.loop = true;
    shimmer.seekTo(0).then(() => {
      if (active) shimmer.play();
    }).catch(() => {});
    return () => {
      active = false;
      shimmer.pause();
    };
  }, [configured, slipping, shimmer]);

  function onMessage(event) {
    let command;
    try { command = JSON.parse(event.nativeEvent.data); } catch { return; }
    if(command?.type==='raceEngines')setRaceAudio(Array.isArray(command.value)?command.value:null);
    if(command?.type==='raceBeep')raceBeep();
    if(command?.type==='raceGo')raceGo();
    if (command?.type === 'delivery') playDelivery();
    if (command?.type === 'invasionHit') playInvasionHit();
    if (command?.type === 'hit') playHit();
    if (command?.type === 'pickup') playPickup();
    if (command?.type === 'defeat') playDefeat();
    if (command?.type === 'mazeDefeat') playMazeDefeat();
    if (command?.type === 'orb') playOrb();
    if (command?.type === 'shot') playShot();
    if (command?.type === 'pop') playPop();
    if (command?.type === 'slip' && typeof command.value === 'boolean') setSlipping(command.value);
    if (command?.type === 'portal') playPortal();
    if (command?.type === 'stop') {setRoute(null);setRaceAudio(null);}
    if (command?.type === 'route' && [0, 1, 2, 3, 4, 5, 6].includes(command.value)) setRoute(command.value);
    if (command?.type === 'mute' && typeof command.value === 'boolean') setMuted(command.value);
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.screen}>
        <StatusBar barStyle="light-content" />
        <View style={styles.screen}>
          <WebView
            accessibilityLabel="Ghost Courier"
            source={source}
            onMessage={onMessage}
            originWhitelist={['about:blank']}
            onShouldStartLoadWithRequest={localNavigation}
            javaScriptEnabled
            allowsInlineMediaPlayback
            scrollEnabled={false}
            scalesPageToFit={false}
            bouncesZoom={false}
            automaticallyAdjustContentInsets={false}
            bounces={false}
            overScrollMode="never"
            style={styles.screen}
          />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#120b1b' },
});
