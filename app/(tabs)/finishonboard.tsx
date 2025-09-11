import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  ScrollView,
  StatusBar,
  Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const PartnerOnboardingScreen = () => {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ImageBackground
        source={require('@/assets/images/deliveryboy.jpg')}
        style={styles.imageBackground}
        resizeMode="cover"
      >
        <View style={styles.overlay} />

        {/* Back Button */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.push('/explore')}
        >
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>

        <View style={styles.overlayContent}>
          <Text style={styles.heading}>Let’s finish onboarding you!</Text>
          <Text style={styles.subHeading}>In less than 10 minutes</Text>
        </View>
      </ImageBackground>

      <View style={styles.stepsContainer}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View>
            {/* Step 1 */}
            <View style={styles.stepBox}>
              <View style={styles.stepHeader}>
                <View style={styles.activeDot} />
                <View>
                  <Text style={styles.stepNumber}>STEP 1</Text>
                  <Text style={styles.stepSubtitle}>Restaurant Information</Text>
                  <Text style={styles.stepDescription}>
                    Location, Owner details, Open & Close hrs.
                  </Text>
                </View>
              </View>

              <TouchableOpacity
                style={styles.proceedButton}
                onPress={() => router.push('/onboardscreen')}
              >
                <Text style={styles.proceedButtonText}>Proceed</Text>
                <Ionicons name="arrow-forward" size={20} color="#fff" />
              </TouchableOpacity>
            </View>

            {/* Step 2 */}
            <View style={styles.stepContainer}>
              <View style={styles.stepHeader}>
                <View style={styles.inactiveDot} />
                <View>
                  <Text style={styles.stepNumber}>STEP 2</Text>
                  <Text style={styles.stepSubtitle}>Restaurant Documents</Text>
                </View>
              </View>
            </View>

            {/* Step 3 */}
            <View style={styles.stepContainer}>
              <View style={styles.stepHeader}>
                <View style={styles.inactiveDot} />
                <View>
                  <Text style={styles.stepNumber}>STEP 3</Text>
                  <Text style={styles.stepSubtitle}>Menu Setup</Text>
                </View>
              </View>
            </View>

            {/* Step 4 */}
            <View style={styles.stepContainer}>
              <View style={styles.stepHeader}>
                <View style={styles.inactiveDot} />
                <View>
                  <Text style={styles.stepNumber}>STEP 4</Text>
                  <Text style={styles.stepSubtitle}>Partner Contract</Text>
                </View>
              </View>
            </View>

            {/* FAQs */}
            <TouchableOpacity onPress={() => Linking.openURL('https://example.com/faqs')}>
              <Text style={styles.faqText}>
                If you need any help, check out the{' '}
                <Text style={styles.linkText}>FAQs</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

export default PartnerOnboardingScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  imageBackground: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.69)',
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 10,
  },
  overlayContent: {
    margin: 70,
  },
  heading: {
    color: '#fff',
    fontSize: 26,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginLeft: -40,
  },
  subHeading: {
    color: '#fff',
    fontSize: 14,
    marginTop: 12,
    marginLeft: -40,
  },
  stepsContainer: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    marginTop: -20,
    padding: 20,
  },
  stepBox: {
    backgroundColor: '#f9f9f9',
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10,
  },
  activeDot: {
    width: 12,
    height: 12,
    backgroundColor: '#C7E62B',
    borderRadius: 6,
  },
  inactiveDot: {
    width: 12,
    height: 12,
    backgroundColor: '#CFCFCF',
    borderRadius: 6,
  },
  stepNumber: {
    color: '#8A8A8A',
    fontSize: 12,
  },
  stepSubtitle: {
    color: '#222',
    fontSize: 16,
    fontWeight: 'bold',
  },
  stepDescription: {
    color: '#666',
    fontSize: 12,
    marginTop: 2,
  },
  proceedButton: {
    backgroundColor: '#C7E62B',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 6,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  proceedButtonText: {
    color: '#fff',
    fontSize: 14,
    marginRight: 6,
    width: 200,
  },
  stepContainer: {
    marginBottom: 25,
  },
  faqText: {
    textAlign: 'center',
    color: '#777',
    fontSize: 12,
    marginTop: 12,
  },
  linkText: {
    color: '#C7E62B',
    fontWeight: '500',
  },
});
