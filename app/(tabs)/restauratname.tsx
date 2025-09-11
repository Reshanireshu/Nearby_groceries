import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ImageBackground,
  StatusBar,
  Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const RestaurantNameScreen = () => {
  const [restaurantName, setRestaurantName] = useState('');
  const router = useRouter();

  const handleSave = () => {
    if (restaurantName.trim() !== '') {
      // ✅ Save logic (API/local storage/db) insert here
      console.log('Saved:', restaurantName);

      router.push({
        pathname: '/next',
        params: { restaurantName },
      });
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ImageBackground
        source={require('@/assets/images/deliveryboy.jpg')}
        style={styles.backgroundImage}
        resizeMode="cover"
        blurRadius={2}
      >
        <View style={styles.overlay} />

        {/* Back Button */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.push('/restauratname')} 
        >
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>

        {/* Title */}
        <View style={styles.titleContainer}>
          <Text style={styles.beforeText}>Before we start...</Text>
          <Text style={styles.headingText}>Let’s add your restaurant name</Text>
        </View>

        {/* Input Card */}
        <View style={styles.inputCard}>
          <TextInput
            placeholder="Restaurant Name"
            placeholderTextColor="#999"
            style={styles.input}
            value={restaurantName}
            onChangeText={setRestaurantName}
          />

          <Image
            source={require('@/assets/images/rest.jpg')}
            style={styles.restaurantIcon}
            resizeMode="contain"
          />

          {/* Underline */}
          <View style={styles.underline} />

          <Text style={styles.noteText}>
            <Text style={styles.noteBold}>Note: </Text>
            This is the name customers will see on the Swiggy app.
          </Text>
        </View>

        {/* Save Button */}
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save</Text>
        </TouchableOpacity>

        {/* FAQs */}
        <TouchableOpacity
          onPress={() => Linking.openURL('https://example.com/faqs')}
        >
          <Text style={styles.faqText}>
            If you need any help, check out the{' '}
            <Text style={styles.faqLink}>FAQs</Text>
          </Text>
        </TouchableOpacity>
      </ImageBackground>
    </View>
  );
};

export default RestaurantNameScreen;

const styles = StyleSheet.create({
  container: { flex: 1 },
  backgroundImage: { flex: 1, justifyContent: 'space-between' },
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.6)' },
  backButton: { position: 'absolute', top: 50, left: 20 },
  titleContainer: { paddingHorizontal: 24, marginTop: 120 },
  beforeText: { color: '#fff', fontSize: 13, marginBottom: 6 },
  headingText: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  inputCard: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 20,
    elevation: 5,
    height: 300,
    width: 330,
    marginLeft: 30,
  },
  input: { paddingVertical: 10, fontSize: 20, color: '#000' },
  restaurantIcon: { width: 100, height: 60, alignSelf: 'flex-end', marginTop: 10 },
  underline: { height: 1, backgroundColor: '#C7E62B', marginTop: 40 },
  noteText: { fontSize: 12, color: '#555', marginTop: 12 },
  noteBold: { color: '#C7E62B', fontWeight: 'bold' },
  saveButton: {
    backgroundColor: '#C7E62B',
    borderRadius: 10,
    paddingVertical: 12,
    marginTop: -132,
    alignItems: 'center',
    width: 350,
    marginLeft: 20,
  },
  saveButtonText: { fontSize: 16, fontWeight: '600', color: '#000' },
  faqText: {
    textAlign: 'center',
    color: '#ccc',
    fontSize: 12,
    marginTop: 20,
    backgroundColor: 'black',
    height: 60,
    padding: 18,
  },
  faqLink: { color: '#C7E62B', textDecorationLine: 'underline' },
});
