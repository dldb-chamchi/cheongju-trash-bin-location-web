import { StyleSheet, SafeAreaView, StatusBar } from 'react-native';
import { WebView } from 'react-native-webview';

export default function App() {
  // 👇 핸드폰이 접속할 웹사이트 주소 (IP 적용됨)
  const myWebsite = 'http://172.30.1.52:3000';

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <WebView
        source={{ uri: myWebsite }}
        style={{ flex: 1 }}
        // 👇 위치 기능 허용 (이거 없으면 위치 못 찾음)
        geolocationEnabled={true}
        javaScriptEnabled={true}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});
