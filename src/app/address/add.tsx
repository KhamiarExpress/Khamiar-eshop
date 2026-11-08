import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Switch,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { BrandColors, BorderRadius, Spacing, Shadows } from '@/constants/theme';
import { useShop } from '@/context/ShopContext';
import { useSafeBack } from '@/hooks/useSafeBack';

export default function AddAddressScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ fromCheckout?: string }>();
  const isFromCheckout = params.fromCheckout === 'true';
  const goBack = useSafeBack('/address/index');

  const { addAddress } = useShop();

  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [region, setRegion] = useState('Dar es Salaam');
  const [district, setDistrict] = useState('');
  const [street, setStreet] = useState('');
  const [isDefault, setIsDefault] = useState(true);

  const handleSave = () => {
    if (!fullName.trim()) {
      Alert.alert('Required Field', 'Please enter recipient name.');
      return;
    }
    if (!phoneNumber.trim()) {
      Alert.alert('Required Field', 'Please enter a valid phone number for courier delivery.');
      return;
    }
    if (!district.trim()) {
      Alert.alert('Required Field', 'Please enter the district (e.g. Kinondoni, Ilala).');
      return;
    }
    if (!street.trim()) {
      Alert.alert('Required Field', 'Please enter street, building, or landmark details.');
      return;
    }

    addAddress({
      fullName: fullName.trim(),
      phoneNumber: phoneNumber.trim(),
      region: region.trim(),
      district: district.trim(),
      street: street.trim(),
      isDefault,
    });

    if (isFromCheckout) {
      router.back();
    } else {
      router.back();
    }
  };

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={{ flex: 1 }}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.iconCircle}
            onPress={goBack}
            activeOpacity={0.8}
            accessibilityLabel="Go back">
            <Feather name="arrow-left" size={20} color={BrandColors.heading} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Add New Address</Text>
          <View style={{ width: 44 }} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {/* Recipient Details */}
          <Text style={styles.sectionTitle}>Contact Information</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Recipient Full Name</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. John Doe"
              placeholderTextColor="#9CA3AF"
              value={fullName}
              onChangeText={setFullName}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Phone Number</Text>
            <TextInput
              style={styles.input}
              placeholder="+255 754 123 456"
              placeholderTextColor="#9CA3AF"
              keyboardType="phone-pad"
              value={phoneNumber}
              onChangeText={setPhoneNumber}
            />
          </View>

          {/* Location Details */}
          <Text style={[styles.sectionTitle, { marginTop: Spacing.large }]}>
            Delivery Address
          </Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Region / City</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Dar es Salaam, Arusha, Mwanza"
              placeholderTextColor="#9CA3AF"
              value={region}
              onChangeText={setRegion}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>District</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Kinondoni, Ilala, Ubungo"
              placeholderTextColor="#9CA3AF"
              value={district}
              onChangeText={setDistrict}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Street / Landmark / House No.</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="e.g. Sam Nujoma Rd, near Mwenge Bus Terminal, House 22"
              placeholderTextColor="#9CA3AF"
              multiline
              numberOfLines={3}
              value={street}
              onChangeText={setStreet}
            />
          </View>

          {/* Default Switch */}
          <View style={styles.defaultRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.defaultLabel}>Set as Default Address</Text>
              <Text style={styles.defaultSub}>
                Use this address automatically for future checkouts
              </Text>
            </View>
            <Switch
              value={isDefault}
              onValueChange={setIsDefault}
              trackColor={{ false: '#E5E7EB', true: BrandColors.primary }}
              thumbColor={BrandColors.white}
            />
          </View>
        </ScrollView>

        {/* Save Button */}
        <View style={styles.bottomBar}>
          <TouchableOpacity
            style={styles.saveBtn}
            onPress={handleSave}
            activeOpacity={0.88}>
            <Text style={styles.saveBtnText}>Save Delivery Address</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BrandColors.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.regular,
    paddingVertical: Spacing.small,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F2',
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: BrandColors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  scrollContent: {
    paddingHorizontal: Spacing.regular,
    paddingVertical: Spacing.medium,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: BrandColors.heading,
    marginBottom: Spacing.medium,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  inputGroup: {
    marginBottom: Spacing.medium,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: BrandColors.heading,
    marginBottom: 6,
  },
  input: {
    backgroundColor: BrandColors.cardGray,
    borderRadius: BorderRadius.md,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: BrandColors.heading,
    borderWidth: 1,
    borderColor: '#ECECEC',
  },
  textArea: {
    minHeight: 70,
    textAlignVertical: 'top',
  },
  defaultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: BrandColors.cardGray,
    borderRadius: BorderRadius.lg,
    padding: Spacing.regular,
    marginTop: Spacing.small,
    marginBottom: Spacing.large,
    borderWidth: 1,
    borderColor: '#ECECEC',
  },
  defaultLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  defaultSub: {
    fontSize: 12,
    color: BrandColors.secondaryText,
    marginTop: 2,
    maxWidth: 240,
  },
  bottomBar: {
    paddingHorizontal: Spacing.regular,
    paddingVertical: Spacing.small + 2,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F2',
    backgroundColor: BrandColors.white,
  },
  saveBtn: {
    backgroundColor: BrandColors.primary,
    height: 48,
    borderRadius: BorderRadius.full,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.primaryBtn,
  },
  saveBtnText: {
    color: BrandColors.white,
    fontSize: 15,
    fontWeight: '700',
  },
});
