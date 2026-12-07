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
  const playBossExplosion = useGameCue(require('./generated/boss-explosion.wav'), configured, muted);
  const playFinalLetterChime = useGameCue(require('./generated/final-letter-chime.wav'), configured, muted);
  const playFinalVictory = useGameCue(require('./generated/final-victory.wav'), configured, muted);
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
  const raceBeep=useGameCue(require('./generated/race-beep.wav'),configured,muted);
  const raceCrash=useGameCue(require("./generated/race-crash.wav"),configured,muted);
  const raceSkid=useGameCue(require("./generated/race-skid.wav"),configured,muted);
  const raceGo=useGameCue(require('./generated/race-go.wav'),configured,muted);
  const bossTheme = useAudioPlayer(require("./generated/route-8.wav"));
  const jazz = useAudioPlayer(require("./generated/spooky-jazz.wav"));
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
    [first, second, third, fourth, menuTheme, wallTheme, invasionTheme, jazz, bossTheme].forEach((player, index) => {
      if (index === route) {
        player.loop = true;
        player.volume = index === 8 ? .75 : index === 7 ? .55 : index === 3 ? .55 : index === 6 ? .70 : 1;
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
  }, [configured, first, second, third, fourth, menuTheme, wallTheme, invasionTheme, jazz, bossTheme, route, muted]);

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
    if(command?.type==='raceBeep')raceBeep();
    if(command?.type==='raceGo')raceGo();
    if(command?.type==='raceCrash')raceCrash();
    if(command?.type==='raceSkid')raceSkid();
    if (command?.type === 'bossExplosion') playBossExplosion();
    if (command?.type === 'finalLetterChime') playFinalLetterChime();
    if (command?.type === 'finalVictory') playFinalVictory();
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
    if (command?.type === 'stop') {setRoute(null);}
    if (command?.type === 'route' && [0, 1, 2, 3, 4, 5, 6, 7, 8].includes(command.value)) setRoute(command.value);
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
