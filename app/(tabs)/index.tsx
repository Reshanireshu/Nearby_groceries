import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ImageBackground,
  StatusBar,
  Linking,
} from 'react-native';
import { useRouter } from 'expo-router';

const PartnerWithSwiggyScreen = () => {
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleContinue = () => {
    if (input.trim() === '') {
      setError('Please enter a mobile number or restaurant ID');
    } else {
      setError('');
      // Explore.tsxக்கு navigate
      router.push('/explore');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ImageBackground
        source={require('@/assets/images/deliveryboy.jpg')}
        style={styles.imageBackground}
        resizeMode="cover"
      >
        <View style={styles.overlay} />
        <View style={styles.headerContent}>
          <Text style={styles.partnerText}>PARTNER WITH SWIGGY!</Text>
          <Text style={styles.heading}>Reach customers far away from you</Text>
        </View>
      </ImageBackground>

      <View style={styles.formContainer}>
        <Text style={styles.getStarted}>Get Started</Text>
        <Text style={styles.inputLabel}>
          Enter a mobile number or restaurant ID to continue
        </Text>

        <TextInput
          placeholder="Enter Restaurant ID / Mobile number"
          placeholderTextColor="#888"
          style={styles.input}
          keyboardType="numeric"
          value={input}
          onChangeText={setInput}
        />

        {/* Error message */}
        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <TouchableOpacity
          style={[
            styles.continueButton,
            { backgroundColor: input.trim() ? '#C7E62B' : '#ccc' },
          ]}
          onPress={handleContinue}
        >
          <Text style={styles.continueButtonText}>Continue</Text>
        </TouchableOpacity>

        <Text style={styles.termsText}>
          By logging in, I agree to Swiggy's{' '}
          <Text
            style={styles.linkText}
            onPress={() => Linking.openURL('https://www.swiggy.com/terms')}
          >
            terms & conditions
          </Text>
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  imageBackground: { flex: 1.8, justifyContent: 'flex-end' },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
  },
  headerContent: { padding: 20 },
  partnerText: {
    color: '#C7E62B',
    fontSize: 10,
    letterSpacing: 1,
    marginBottom: 30,
  },
  heading: {
    color: '#fff',
    fontSize: 27,
    fontWeight: 'bold',
    marginBottom: 20,
    letterSpacing: 2,
    textShadowColor: 'black',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 6,
  },
  formContainer: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    marginTop: -20,
  },
  getStarted: { fontSize: 20, fontWeight: 'bold', marginBottom: 8, color: '#000' },
  inputLabel: { color: '#666', marginBottom: 12 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 10,
  },
  errorText: { color: 'red', fontSize: 13, marginBottom: 10 },
  continueButton: {
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 12,
  },
  continueButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '600',
  },
  termsText: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  linkText: {
    color: '#C7E62B',
    textDecorationLine: 'underline',
  },
});

export default PartnerWithSwiggyScreen;
