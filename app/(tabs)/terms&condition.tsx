// app/terms.tsx
import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const TermsScreen = () => {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.push('/explore')}>
        <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Terms & Conditions</Text>
      </View>

      {/* Content */}
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.text}>
          Welcome to Swiggy Partner Onboarding! By continuing, you agree to the
          following terms and conditions:
        </Text>

        <Text style={styles.point}>
          1. All information provided must be accurate and valid.
        </Text>
        <Text style={styles.point}>
          2. Required documents like PAN, GST, Bank Details, and FSSAI must be
          genuine.
        </Text>
        <Text style={styles.point}>
          3. Swiggy reserves the right to verify and reject any incomplete or
          invalid applications.
        </Text>
        <Text style={styles.point}>
          4. Benefits like ₹40,000 credits are subject to eligibility and company
          policies.
        </Text>
        <Text style={styles.point}>
          5. By signing up, you consent to Swiggy contacting you for onboarding
          support and updates.
        </Text>

        <Text style={styles.text}>
          Please read the complete Terms & Conditions carefully before
          proceeding.
        </Text>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff',marginTop:30 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  headerTitle: { fontSize: 18, fontWeight: 'bold', marginLeft: 10 },
  content: { padding: 20 },
  text: { fontSize: 14, color: '#333', marginBottom: 15, lineHeight: 20 },
  point: { fontSize: 14, color: '#555', marginBottom: 10 },
});

export default TermsScreen;
