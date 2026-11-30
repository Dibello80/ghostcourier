import React from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import game from './generated/game';

const source = { html: game };
const localNavigation = ({ url }) => url === 'about:blank';

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.screen}>
        <StatusBar barStyle="light-content" />
        <View style={styles.screen}>
          <WebView
            accessibilityLabel="Ghost Courier"
            source={source}
            originWhitelist={['about:blank']}
            onShouldStartLoadWithRequest={localNavigation}
            javaScriptEnabled
            allowsInlineMediaPlayback
            scrollEnabled={false}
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
