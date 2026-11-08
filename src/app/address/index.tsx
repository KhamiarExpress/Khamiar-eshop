import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, Ionicons } from '@expo/vector-icons';
import { BrandColors, BorderRadius, Spacing, Shadows } from '@/constants/theme';
import { useShop, ShippingAddress } from '@/context/ShopContext';
import { useSafeBack } from '@/hooks/useSafeBack';

export default function AddressListScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ fromCheckout?: string }>();
  const isFromCheckout = params.fromCheckout === 'true';
  const goBack = useSafeBack(isFromCheckout ? '/checkout' : '/settings/account-management');

  const { addresses, selectedAddress, selectAddress, deleteAddress } = useShop();

  const handleSelect = (addr: ShippingAddress) => {
    selectAddress(addr.id);
    if (isFromCheckout) {
      router.back();
    }
  };

  const handleDelete = (addr: ShippingAddress) => {
    if (addresses.length <= 1) {
      Alert.alert('Cannot Delete', 'You need at least one delivery address.');
      return;
    }
    Alert.alert(
      'Delete Address',
      `Are you sure you want to remove the address for ${addr.fullName}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteAddress(addr.id),
        },
      ]
    );
  };

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.iconCircle}
          onPress={goBack}
          activeOpacity={0.8}
          accessibilityLabel="Go back">
          <Feather name="arrow-left" size={20} color={BrandColors.heading} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {isFromCheckout ? 'Select Delivery Address' : 'Shipping Addresses'}
        </Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {addresses.map((addr) => {
          const isSelected = selectedAddress?.id === addr.id;

          return (
            <TouchableOpacity
              key={addr.id}
              style={[
                styles.addressCard,
                isSelected && isFromCheckout && styles.addressCardSelected,
              ]}
              onPress={() => handleSelect(addr)}
              activeOpacity={0.85}>
              <View style={styles.cardTopRow}>
                <View style={styles.nameRow}>
                  <Text style={styles.recipientName}>{addr.fullName}</Text>
                  {addr.isDefault && (
                    <View style={styles.defaultBadge}>
                      <Text style={styles.defaultBadgeText}>Default</Text>
                    </View>
                  )}
                </View>

                {isFromCheckout ? (
                  <View
                    style={[
                      styles.radioCircle,
                      isSelected && styles.radioCircleActive,
                    ]}>
                    {isSelected && <View style={styles.radioInner} />}
                  </View>
                ) : (
                  <TouchableOpacity
                    onPress={() => handleDelete(addr)}
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                    activeOpacity={0.7}>
                    <Feather name="trash-2" size={17} color={BrandColors.secondaryText} />
                  </TouchableOpacity>
                )}
              </View>

              <View style={styles.phoneRow}>
                <Feather name="phone" size={13} color={BrandColors.secondaryText} />
                <Text style={styles.phoneText}>{addr.phoneNumber}</Text>
              </View>

              <View style={styles.locationRow}>
                <Ionicons
                  name="location-outline"
                  size={15}
                  color={BrandColors.primary}
                  style={{ marginTop: 2 }}
                />
                <Text style={styles.locationText}>
                  {addr.street}, {addr.district}, {addr.region}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Add Address CTA */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() =>
            router.push({
              pathname: '/address/add',
              params: { fromCheckout: isFromCheckout ? 'true' : 'false' },
            })
          }
          activeOpacity={0.88}>
          <Feather name="plus" size={18} color={BrandColors.white} />
          <Text style={styles.addBtnText}>Add New Address</Text>
        </TouchableOpacity>
      </View>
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
  addressCard: {
    backgroundColor: BrandColors.cardGray,
    borderRadius: BorderRadius.xl,
    padding: Spacing.regular,
    marginBottom: Spacing.medium,
    borderWidth: 1.5,
    borderColor: '#ECECEC',
    ...Shadows.soft,
  },
  addressCardSelected: {
    borderColor: BrandColors.primary,
    backgroundColor: '#FFFBF9',
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  recipientName: {
    fontSize: 16,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  defaultBadge: {
    backgroundColor: '#FFF2EB',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: BorderRadius.xs,
  },
  defaultBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: BrandColors.primary,
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  phoneText: {
    fontSize: 13,
    color: BrandColors.secondaryText,
    fontWeight: '500',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
  },
  locationText: {
    fontSize: 13.5,
    color: BrandColors.heading,
    lineHeight: 19,
    flex: 1,
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioCircleActive: {
    borderColor: BrandColors.primary,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: BrandColors.primary,
  },
  bottomBar: {
    paddingHorizontal: Spacing.regular,
    paddingVertical: Spacing.small + 2,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F2',
    backgroundColor: BrandColors.white,
  },
  addBtn: {
    backgroundColor: BrandColors.primary,
    height: 48,
    borderRadius: BorderRadius.full,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    ...Shadows.primaryBtn,
  },
  addBtnText: {
    color: BrandColors.white,
    fontSize: 15,
    fontWeight: '700',
  },
});
