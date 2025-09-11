import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Linking,
  ImageBackground,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const OnboardingScreen = () => {
  const router = useRouter();

  return (
    <ImageBackground
      source={require('@/assets/images/deliveryboy.jpg')}
      style={styles.background}
      resizeMode="cover"
      blurRadius={2}
    >
      <ScrollView contentContainerStyle={styles.content}>
        {/* Back Arrow */}
        <TouchableOpacity onPress={() => router.push('/finishonboard')}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.title}>Start your onboarding process</Text>
        <Text style={styles.subtitle}>
          <Text style={styles.bold}>Make your restaurant delivery-ready in 24hrs!</Text>
        </Text>

        <Text style={styles.offer}>
          <Text style={styles.highlight}>Fast track your growth with Swiggy Accelerator</Text>
          {'\n'}{'\n'}+ benefits upto ₹40,000
        </Text>

        <Text style={styles.link} onPress={() => Linking.openURL('https://swiggy.com')}>
          Click here to know more
        </Text>
        <Text style={styles.terms}>*Subject to T&C</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>For an easy form filling process,</Text>
          <Text style={styles.cardSubtitle}>you can keep the following handy.</Text>
          <View style={styles.list}>
            <Text style={styles.bullet}>• PAN Number</Text>
            <Text style={styles.bullet}>• GSTIN Number</Text>
            <Text style={styles.bullet}>• Bank Details (IFSC and Account Number)</Text>
            <Text style={styles.bullet}>• FSSAI Registration Number</Text>
            <Text style={styles.bullet}>• Your Restaurant Menu</Text>
          </View>
        </View>

        {/* Let's Begin Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push('/restauratname')}
        >
          <Text style={styles.buttonText}>Let’s Begin!</Text>
        </TouchableOpacity>

        <Text style={styles.faqText}>
          If you need any help, check out the{' '}
          <Text style={styles.faqLink} onPress={() => Linking.openURL('https://swiggy.com/faqs')}>
            FAQs
          </Text>
        </Text>
      </ScrollView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: { flex: 1 },
  content: {
    padding: 20,
    paddingBottom: 40,
    backgroundColor: 'rgba(0,0,0,0.69)',
    flexGrow: 1,
    marginTop: 5,
  },
  title: { color: '#888', fontSize: 14, marginTop: 20 },
  subtitle: { color: '#fff', fontSize: 13, marginTop: 5 },
  bold: { fontWeight: 'bold' },
  offer: { color: '#fff', fontSize: 13, marginTop: 20, fontWeight: '500' },
  highlight: { color: '#C7E62B', fontWeight: 'bold', fontSize: 14 },
  link: {
    color: '#C7E62B',
    marginTop: 10,
    textDecorationLine: 'underline',
    fontSize: 12,
  },
  terms: { color: '#fff', fontSize: 10, marginTop: -18, marginLeft: 260 },
  card: {
    backgroundColor: '#111',
    padding: 20,
    marginVertical: 30,
    borderRadius: 10,
    marginTop: 80,
  },
  cardTitle: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  cardSubtitle: { color: '#ccc', marginBottom: 15 },
  list: { marginLeft: 10 },
  bullet: { color: '#fff', fontSize: 14, marginVertical: 4 },
  button: {
    backgroundColor: '#C7E62B',
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: 'center',
  },
  buttonText: { color: '#000', fontSize: 16, fontWeight: 'bold' },
  faqText: { color: '#aaa', marginTop: 30, textAlign: 'center' },
  faqLink: { color: '#C7E62B', textDecorationLine: 'underline' },
});

export default OnboardingScreen;
