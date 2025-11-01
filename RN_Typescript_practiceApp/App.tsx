import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import TypescriptComp from './src/components/TypescriptComp';

export default function App() {
  return (
    <View style={styles.container}>
      <TypescriptComp/>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292a',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
