import React, { useState, useEffect, useRef } from 'react';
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
import { Ionicons } from '@expo/vector-icons';

const OTPVerificationScreen = () => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(30);
  const inputs = useRef<(TextInput | null)[]>([]);
  const router = useRouter();

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleOTPChange = (text: string, index: number) => {
    if (text.length > 1) return;

    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < otp.length - 1) {
      inputs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const handleResend = () => {
    setTimer(30);
    console.log('OTP resent');
  };

  const handleContinue = () => {
    const enteredOtp = otp.join('');
    console.log('Entered OTP:', enteredOtp);
    // OTP success ஆனா finishonboard pageக்கு போகும்
    router.push('/finishonboard');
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
          {/* Back Arrow */}
          <TouchableOpacity onPress={() => router.push('/')}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>

          <Text style={styles.partnerText}>PARTNER WITH SWIGGY!</Text>
          <Text style={styles.heading}>Increase your online orders</Text>
        </View>
      </ImageBackground>

      <View style={styles.formContainer}>
        <Text style={styles.getStarted}>Enter OTP</Text>
        <Text style={styles.inputLabel}>Enter OTP sent on number XXXXXX3890</Text>

        <View style={styles.otpContainer}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => (inputs.current[index] = ref)}
              style={styles.otpInput}
              keyboardType="numeric"
              maxLength={1}
              value={digit}
              autoFocus={index === 0}
              onChangeText={(text) => handleOTPChange(text, index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
              returnKeyType="done"
            />
          ))}
        </View>

        <TouchableOpacity onPress={handleResend} disabled={timer > 0}>
          <Text style={[styles.resendText, timer > 0 && { color: '#aaa' }]}>
            {timer > 0
              ? `Resend OTP (00:${timer < 10 ? `0${timer}` : timer})`
              : 'Resend OTP'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.continueButton,
            { backgroundColor: otp.every((d) => d) ? '#C7E62B' : '#ccc' },
          ]}
          onPress={handleContinue}
          disabled={!otp.every((d) => d)}
        >
          <Text style={styles.continueButtonText}>Continue</Text>
        </TouchableOpacity>

        <Text style={styles.termsText}>
          By logging in, I agree to Swiggy's{' '}
          <Text
            style={styles.linkText}
            onPress={() => router.push('/terms&condition')}  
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
    backgroundColor: 'rgba(0,0,0,0.69)',
  },
  headerContent: { padding: 20 },
  partnerText: {
    color: '#C7E62B',
    fontSize: 10,
    letterSpacing: 1,
    marginTop: 20,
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
    marginTop: -40,
  },
  getStarted: { fontSize: 20, fontWeight: 'bold', marginBottom: 8, color: '#000' },
  inputLabel: { color: '#666', marginBottom: 16 },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  otpInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    width: 48,
    height: 48,
    textAlign: 'center',
    fontSize: 18,
    color: '#000',
  },
  resendText: {
    textAlign: 'center',
    color: '#C7E62B',
    marginBottom: 16,
    fontWeight: '500',
  },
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
  termsText: { fontSize: 12, color: '#666', textAlign: 'center' },
  linkText: { color: '#C7E62B', textDecorationLine: 'underline' },
});

export default OTPVerificationScreen;
