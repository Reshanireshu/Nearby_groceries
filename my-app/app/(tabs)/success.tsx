import React from 'react';
import { View, Text, Image, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function SuccessScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      {/* Header with Back Arrow */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.push('/map')}>
          <Ionicons name="arrow-back" size={28} color="black" />
        </TouchableOpacity>
        <Text style={styles.title}>Success</Text>
        <View style={{ width: 28 }} /> {/* spacing balance */}
      </View>

      {/* Status Bar */}
      <View style={styles.statusBar}>
        <Text style={styles.time}>9:30</Text>
        <View style={styles.statusIcons}>
          <Image source={require('@/assets/images/wifi.png')} style={styles.statusIcon} />
          <Image source={require('@/assets/images/signal.png')} style={styles.statusIcon} />
          <Image source={require('@/assets/images/charge.png')} style={styles.statusIcon} />
        </View>
      </View>

      {/* Success Image */}
      <Image
        source={require('@/assets/images/success.jpg')}
        style={styles.image}
        resizeMode="contain"
      />

      {/* Success Text */}
      <Text style={styles.success}>Success!</Text>
      <Text style={styles.message}>
        Congratulation! you have been{'\n'}successfully authenticated
      </Text>

      {/* Continue Button */}
      <TouchableOpacity
        style={[styles.option, styles.continue]}
        onPress={() => router.push('/categories')}  // ✅ go to categories.tsx
      >
        <Text style={styles.optionsText}>Continue</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 25,
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    alignItems: 'center',
    marginTop: 20,
    paddingHorizontal: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#C7E62B',
  },
  statusBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 10,
    marginTop: 10,
    alignItems: 'center',
  },
  time: {
    fontSize: 13,
    fontWeight: 'bold',
    color: 'black',
    marginTop: 20,
  },
  statusIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusIcon: {
    width: 18,
    height: 18,
    marginLeft: 6,
    marginTop: 20,
    resizeMode: 'contain',
  },
  image: {
    width: '200%',
    height: 300,
    marginVertical: 90,
    marginTop: 30,
  },
  success: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#C7E62B',
    marginBottom: 20,
    marginTop: -90,
  },
  message: {
    fontSize: 16,
    color: 'black',
    textAlign: 'center',
    lineHeight: 22,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ccc',
    padding: 20,
    borderRadius: 20,
    width: '100%',
    height: 90,
    marginTop: 15,
  },
  continue: {
    backgroundColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 100,
  },
  optionsText: {
    color: '#C7E62B',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    width: '100%',
  },
});
