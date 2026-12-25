import React, { useRef } from 'react';
import { StyleSheet, useColorScheme } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';
import * as Speech from 'expo-speech';
import html from './html';

// 웹앱의 "읽어주기(TTS)"가 앱의 기기 음성(expo-speech)으로 동작하도록 연결합니다.
const TTS_SHIM = `
(function () {
  var seq = 0, cur = null;
  function post(m) { window.ReactNativeWebView.postMessage(JSON.stringify(m)); }
  window.SpeechSynthesisUtterance = function (text) { this.text = text; this.lang = 'ko-KR'; this.rate = 1; };
  window.speechSynthesis = {
    speak: function (u) { u.__id = ++seq; cur = u; post({ t: 'speak', id: u.__id, text: u.text, lang: u.lang, rate: u.rate }); },
    cancel: function () { cur = null; post({ t: 'cancel' }); }
  };
  window.__ttsDone = function (id, ok) {
    var u = cur;
    if (!u || u.__id !== id) return;
    cur = null;
    if (ok) { if (u.onend) u.onend(); } else if (u.onerror) { u.onerror(); }
  };
})();
true;
`;

export default function App() {
  const web = useRef(null);
  const dark = useColorScheme() === 'dark';

  const done = (id, ok) =>
    web.current?.injectJavaScript(`window.__ttsDone && window.__ttsDone(${id}, ${ok}); true;`);

  const onMessage = (e) => {
    let m;
    try { m = JSON.parse(e.nativeEvent.data); } catch (err) { return; }
    if (m.t === 'speak') {
      Speech.speak(m.text, {
        language: m.lang || 'ko-KR',
        rate: m.rate || 1,
        onDone: () => done(m.id, true),
        onError: () => done(m.id, false),
      });
    } else if (m.t === 'cancel') {
      Speech.stop();
    }
  };

  return (
    <SafeAreaProvider>
      <StatusBar style={dark ? 'light' : 'dark'} />
      <SafeAreaView style={[styles.root, dark && styles.rootDark]}>
        <WebView
          ref={web}
          style={styles.web}
          originWhitelist={['*']}
          source={{ html, baseUrl: 'https://bible365.app.local/' }}
          injectedJavaScriptBeforeContentLoaded={TTS_SHIM}
          onMessage={onMessage}
          javaScriptEnabled
          domStorageEnabled
          bounces={false}
          overScrollMode="never"
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#f8f9fa' },
  rootDark: { backgroundColor: '#212529' },
  web: { flex: 1, backgroundColor: 'transparent' },
});
