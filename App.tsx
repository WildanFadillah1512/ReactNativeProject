import React from 'react';
import {
  StatusBar,
  View,
  Text,
  ImageBackground,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';

export default function App() {
  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <StatusBar translucent backgroundColor="transparent" barStyle="light-content" />

      {/* Background Image */}
      <ImageBackground
        source={require('./assets/images/bg.jpg')}
        style={styles.bg}
        resizeMode="cover"
      >
        {/* Gradient biar teks tetap kebaca */}
        <LinearGradient
          colors={['rgba(0,0,0,0.3)', 'rgba(0,0,0,0.9)']}
          style={styles.overlay}
        />

        {/* Konten */}
        <View style={styles.content}>
          <Text style={styles.title}>Fall Into The Unknown</Text>
          <Text style={styles.subtitle}>
            In the endless city lights, sometimes falling is the only way to rise again.
          </Text>

          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Embrace the Fall</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#000' },
  bg: { flex: 1, justifyContent: 'flex-end' },
  overlay: { ...StyleSheet.absoluteFillObject },
  content: { position: 'absolute', left: 24, right: 24, bottom: 60 },
  title: {
    color: '#fff',
    fontSize: 36,
    fontWeight: '900',
    marginBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  subtitle: {
    color: 'rgba(255,255,255,0.75)',
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 28,
    fontStyle: 'italic',
  },
  button: {
    backgroundColor: '#ff003c', 
    paddingVertical: 14,
    borderRadius: 999,
    alignItems: 'center',
    shadowColor: '#ff003c',
    shadowOpacity: 0.6,
    shadowRadius: 10,
    elevation: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});
