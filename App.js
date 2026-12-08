import React, { useEffect, useRef, useState } from 'react';
import { setAudioModeAsync, useAudioPlayer } from 'expo-audio';
import { AppState, StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { File, Paths } from 'expo-file-system';
import { WebView } from 'react-native-webview';
import game from './generated/game';
import { routeMix, cueMix } from './generated/audio-mix';
import { createPortalPlayback } from './game/portal-playback';

const saveFile = new File(Paths.document, "ghost-courier-progress-v1.json");
const localNavigation = ({ url }) => url === 'about:blank';

function useGameCue(source, configured, muted, gain = 1) {
  const player = useAudioPlayer(source);
  const [plays, setPlays] = useState(0);

  useEffect(() => { player.muted = muted; player.volume = gain; }, [player, muted, gain]);

  useEffect(() => {
    if (!configured || plays === 0) return;
    let current = true;
    // A failed seek must not silently discard the cue.
    player.seekTo(0).catch(error => {
      console.warn('Could not rewind game cue', error);
    }).then(() => {
      if (current) player.play();
    }).catch(error => console.warn('Could not play game cue', error));
    return () => { current = false; };
  }, [configured, plays, player]);

  return () => setPlays(count => count + 1);
}

export default function App() {
  const [route, setRoute] = useState(null);
  const [muted, setMuted] = useState(false);
  const [musicOn, setMusicOn] = useState(true);
  const [effectsOn, setEffectsOn] = useState(true);
  const [source, setSource] = useState(null);
  const fadeGeneration = useRef(0);
  useEffect(() => {let active=true;(async()=>{let saved=null;try{if(saveFile.exists)saved=JSON.parse(await saveFile.text());}catch(error){console.warn('Could not read campaign save',error);}if(!active)return;const script='<script>window.__GC_SAVE__='+JSON.stringify(saved).replace(/</g,'\\u003c')+';window.__GC_DEV__='+JSON.stringify(__DEV__||process.env.EXPO_PUBLIC_GC_TESTING==='1')+';</script>';setSource({html:game.replace('</head>',script+'</head>')});})();return()=>{active=false;};},[]);
  const [configured, setConfigured] = useState(false);
  const first = useAudioPlayer(require('./generated/route-1.wav'));
  const second = useAudioPlayer(require('./generated/route-2.wav'));
  const third = useAudioPlayer(require('./generated/route-3.wav'));
  const fourth = useAudioPlayer(require('./generated/route-4.wav'));
  const menuTheme = useAudioPlayer(require('./generated/route-5.wav'));
  const wallTheme = useAudioPlayer(require('./generated/route-6.wav'));
  const invasionTheme = useAudioPlayer(require('./generated/route-7.wav'));
  const playBossExplosion = useGameCue(require('./generated/boss-explosion.wav'), configured, muted || !effectsOn, cueMix.bossExplosion);
  const playFinalLetterChime = useGameCue(require('./generated/final-letter-chime.wav'), configured, muted || !effectsOn);
  const playFinalVictory = useGameCue(require('./generated/final-victory.wav'), configured, muted || !effectsOn);
  const playDelivery = useGameCue(require('./generated/delivery.wav'), configured, muted || !effectsOn);
  const playInvasionHit = useGameCue(require('./generated/invasion-hit.wav'), configured, muted || !effectsOn, cueMix.invasionHit);
  const playHit = useGameCue(require('./generated/hit.wav'), configured, muted || !effectsOn);
  const playPickup = useGameCue(require('./generated/pickup.wav'), configured, muted || !effectsOn);
  const playDefeat = useGameCue(require('./generated/defeat.wav'), configured, muted || !effectsOn);
  const playMazeDefeat = useGameCue(require('./generated/maze-defeat.wav'), configured, muted || !effectsOn);
  const playOrb = useGameCue(require('./generated/orb.wav'), configured, muted || !effectsOn);
  const playPop = useGameCue(require('./generated/pop.wav'), configured, muted || !effectsOn);
  const playShot = useGameCue(require('./generated/shot.wav'), configured, muted || !effectsOn);
  const shimmer = useAudioPlayer(require('./generated/slip.wav'));
  const [slipping, setSlipping] = useState(false);
  const portalPlayer = useAudioPlayer(require('./generated/portal.wav'));
  const portalController = useRef(null);
  const portalAllowed = useRef(false);
  portalAllowed.current = !muted && effectsOn;
  useEffect(() => {
    portalPlayer.muted = muted || !effectsOn;
    portalPlayer.volume = 1;
    if (!portalAllowed.current) portalController.current?.cancel();
  }, [portalPlayer, muted, effectsOn]);
  useEffect(() => {
    const controller = createPortalPlayback(portalPlayer, () => portalAllowed.current);
    portalController.current = controller;
    return () => { controller.cancel(); portalController.current = null; };
  }, [portalPlayer]);
  const raceBeep=useGameCue(require('./generated/race-beep.wav'),configured,muted || !effectsOn, cueMix.raceBeep);
  const raceCrash=useGameCue(require("./generated/race-crash.wav"),configured,muted || !effectsOn, cueMix.raceCrash);
  const raceSkid=useGameCue(require("./generated/race-skid.wav"),configured,muted || !effectsOn, cueMix.raceSkid);
  const raceGo=useGameCue(require('./generated/race-go.wav'),configured,muted || !effectsOn, cueMix.raceGo);
  const bossTheme = useAudioPlayer(require("./generated/route-8.wav"));
  const jazz = useAudioPlayer(require("./generated/spooky-jazz.wav"));
  const endingTheme = useAudioPlayer(require("./generated/route-9.wav"));
  const titleTheme = useAudioPlayer(require("./generated/route-10.wav"));
  const lastRoute = useRef(null);
  const routeGeneration = useRef(0);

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
    const generation = ++routeGeneration.current;fadeGeneration.current++;
    const players = [first, second, third, fourth, menuTheme, wallTheme, invasionTheme, jazz, bossTheme, endingTheme, titleTheme];
    players.forEach((player, index) => {
      player.muted = muted || !musicOn;
      if (index !== route) { player.pause(); return; }
      player.loop = true;
      player.volume = routeMix[index] ?? 1;
      if (lastRoute.current !== route || !player.playing) {
        // Start only after the asynchronous seek completes. A stale route
        // must never restart after the player has left the scene.
        player.seekTo(0).catch(() => {}).then(() => {
          if (routeGeneration.current === generation) player.play();
        }).catch(error => console.warn('Could not start route audio', error));
      }
    });
    lastRoute.current = route;
    return () => { if (routeGeneration.current === generation) routeGeneration.current++; };
  }, [configured, first, second, third, fourth, menuTheme, wallTheme, invasionTheme, jazz, bossTheme, endingTheme, titleTheme, route, muted, musicOn]);

  useEffect(() => { shimmer.muted = muted || !effectsOn; }, [shimmer, muted, effectsOn]);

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
    if(command?.type==='saveProgress' && command.value?.version===1){try{const data=JSON.stringify(command.value);if(data.length<16000){if(!saveFile.exists)saveFile.create({intermediates:true});saveFile.write(data);}}catch(error){console.warn('Could not save campaign',error);}return;}
    if(command?.type==='audioPreferences'){setMusicOn(command.value?.music!==false);setEffectsOn(command.value?.effects!==false);setMuted(command.value?.muted===true);return;}
    if(command?.type==='endingFade'){const token=++fadeGeneration.current;const startVolume=endingTheme.volume;let n=0;const step=()=>{if(token!==fadeGeneration.current)return;endingTheme.volume=Math.max(0,startVolume*(1-++n/9));if(n<9)setTimeout(step,50);};step();return;}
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
    if (command?.type === 'portal') {
      // Serialize the transition; invalidate any pending soundtrack seek.
      routeGeneration.current++;
      fadeGeneration.current++;
      [first, second, third, fourth, menuTheme, wallTheme, invasionTheme, jazz, bossTheme, endingTheme, titleTheme].forEach(player => player.pause());
      shimmer.pause();
      setSlipping(false);
      setRoute(null);
      portalController.current?.start();
      return;
    }
    if (command?.type === 'stop') {setRoute(null);}
    if (command?.type === 'route' && [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].includes(command.value)) { portalController.current?.cancel(); setRoute(command.value); }
    if (command?.type === 'mute' && typeof command.value === 'boolean') setMuted(command.value);
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.screen}>
        <StatusBar barStyle="light-content" />
        <View style={styles.screen}>
          {source && <WebView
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
          />}
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#120b1b' },
});
