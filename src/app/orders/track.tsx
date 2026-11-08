import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Linking,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, Ionicons } from '@expo/vector-icons';
import { BrandColors, BorderRadius, Spacing, Shadows } from '@/constants/theme';
import { useShop, PlacedOrder } from '@/context/ShopContext';
import { useSafeBack } from '@/hooks/useSafeBack';

export default function OrderTrackingScreen() {
  const params = useLocalSearchParams<{ orderId?: string }>();
  const goBack = useSafeBack('/orders/index');
  const { orders } = useShop();

  const order: PlacedOrder | undefined =
    orders.find((o) => o.id === params.orderId) || orders[0];

  const trackingCode = order?.trackingNumber || 'TZ-AVX-8930129';

  const handleCopyCode = () => {
    Alert.alert('Tracking Code Copied', `${trackingCode} copied to clipboard.`);
  };

  const handleCallRider = () => {
    Linking.openURL('tel:+255754892100').catch(() => {
      Alert.alert('Courier Phone', 'Avex Express Rider: +255 754 892 100');
    });
  };

  const timelineSteps = [
    {
      title: 'Order Placed & Verified',
      subtitle: 'Your payment was confirmed and order accepted',
      time: order?.date ? `${order.date}, 08:30 PM` : 'Nov 8, 08:30 PM',
      isCompleted: true,
      isActive: false,
    },
    {
      title: 'Packed at Avex Logistics Hub',
      subtitle: 'Quality inspected and safely packaged in Mwenge Hub',
      time: 'Nov 9, 09:15 AM',
      isCompleted: true,
      isActive: false,
    },
    {
      title: 'Dispatched with Courier',
      subtitle: 'Package handed over to Avex Express Fleet',
      time: 'Nov 10, 11:45 AM',
      isCompleted: order?.status === 'Shipped' || order?.status === 'Delivered',
      isActive: order?.status === 'Shipped',
    },
    {
      title: 'Out for Delivery',
      subtitle: 'Rider is on the way to your delivery destination',
      time: order?.estimatedDelivery || 'Nov 11, 09:00 AM',
      isCompleted: order?.status === 'Delivered',
      isActive: false,
    },
    {
      title: 'Delivered',
      subtitle: 'Delivered and signed by recipient',
      time: order?.status === 'Delivered' ? 'Completed' : 'Pending',
      isCompleted: order?.status === 'Delivered',
      isActive: false,
    },
  ];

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

        <Text style={styles.headerTitle}>Live Package Tracking</Text>

        <TouchableOpacity
          style={styles.iconCircle}
          onPress={handleCopyCode}
          activeOpacity={0.8}
          accessibilityLabel="Copy Tracking ID">
          <Feather name="copy" size={18} color={BrandColors.heading} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Tracking Card */}
        <View style={styles.trackingHeaderCard}>
          <View style={styles.trackingTopRow}>
            <View>
              <Text style={styles.carrierLabel}>Carrier: Avex Express</Text>
              <TouchableOpacity
                style={styles.trackingNumRow}
                onPress={handleCopyCode}
                activeOpacity={0.7}>
                <Text style={styles.trackingNumText}>{trackingCode}</Text>
                <Feather name="copy" size={13} color={BrandColors.primary} />
              </TouchableOpacity>
            </View>

            <View style={styles.statusPill}>
              <Text style={styles.statusPillText}>{order?.status || 'In Transit'}</Text>
            </View>
          </View>

          <View style={styles.etaRow}>
            <Ionicons name="time-outline" size={16} color={BrandColors.heading} />
            <Text style={styles.etaText}>
              Estimated Arrival: {order?.estimatedDelivery || 'Nov 12, 2026'}
            </Text>
          </View>
        </View>

        {/* Live Route Visualization Map Card */}
        <View style={styles.mapCard}>
          <View style={styles.mapHeaderRow}>
            <View style={styles.livePulseRow}>
              <View style={styles.liveGreenDot} />
              <Text style={styles.liveText}>LIVE TRANSIT</Text>
            </View>
            <Text style={styles.mapEtaBadge}>Est. 25-35 mins</Text>
          </View>

          {/* Visual Route Track */}
          <View style={styles.routeTrackContainer}>
            <View style={styles.routePointHub}>
              <Ionicons name="business" size={14} color="#6B7280" />
            </View>
            <View style={styles.routePathLine}>
              <View style={styles.routePathFill} />
              <View style={styles.riderVehiclePin}>
                <Ionicons name="bicycle" size={13} color={BrandColors.white} />
              </View>
            </View>
            <View style={styles.routePointDestination}>
              <Ionicons name="home" size={14} color={BrandColors.primary} />
            </View>
          </View>

          <View style={styles.routeLabelsRow}>
            <Text style={styles.routeHubText}>Mwenge Hub</Text>
            <Text style={styles.routeMidText}>Bagamoyo Rd</Text>
            <Text style={styles.routeDestText}>Your Doorstep</Text>
          </View>
        </View>

        {/* Delivery Courier / Rider Card */}
        <View style={styles.riderCard}>
          <View style={styles.riderAvatar}>
            <Text style={styles.riderInitials}>JR</Text>
          </View>

          <View style={styles.riderInfo}>
            <Text style={styles.riderName}>Juma Rashid</Text>
            <View style={styles.riderRatingRow}>
              <Ionicons name="star" size={12} color="#FFB800" />
              <Text style={styles.riderRatingText}>4.9 (1,240 deliveries)</Text>
            </View>
            <Text style={styles.vehicleText}>Avex Fleet • Motorcycle #MC-8921</Text>
          </View>

          <TouchableOpacity
            style={styles.callRiderBtn}
            onPress={handleCallRider}
            activeOpacity={0.85}>
            <Feather name="phone-call" size={16} color={BrandColors.white} />
          </TouchableOpacity>
        </View>

        {/* Step-by-Step Vertical Timeline */}
        <View style={styles.timelineCard}>
          <Text style={styles.timelineCardTitle}>Shipment Progress</Text>

          <View style={styles.timelineContainer}>
            {timelineSteps.map((step, index) => {
              const isLast = index === timelineSteps.length - 1;

              return (
                <View key={step.title} style={styles.stepRow}>
                  {/* Left Column: Icon and Vertical Line */}
                  <View style={styles.stepIndicatorColumn}>
                    <View
                      style={[
                        styles.stepDot,
                        step.isCompleted && styles.stepDotCompleted,
                        step.isActive && styles.stepDotActive,
                      ]}>
                      {step.isCompleted ? (
                        <Feather name="check" size={11} color={BrandColors.white} />
                      ) : step.isActive ? (
                        <View style={styles.stepDotPulse} />
                      ) : null}
                    </View>

                    {!isLast && (
                      <View
                        style={[
                          styles.timelineLine,
                          step.isCompleted && styles.timelineLineCompleted,
                        ]}
                      />
                    )}
                  </View>

                  {/* Right Column: Step Content */}
                  <View style={[styles.stepContent, !isLast && { paddingBottom: 22 }]}>
                    <Text
                      style={[
                        styles.stepTitle,
                        (step.isCompleted || step.isActive) && styles.stepTitleHighlighted,
                      ]}>
                      {step.title}
                    </Text>
                    <Text style={styles.stepSub}>{step.subtitle}</Text>
                    <Text style={styles.stepTime}>{step.time}</Text>
                  </View>
                </View>
              );
            })}
          </View>
        </View>

        {/* Delivery Address Card */}
        {order?.shippingAddress && (
          <View style={styles.destinationCard}>
            <View style={styles.destinationTitleRow}>
              <Ionicons name="location-sharp" size={16} color={BrandColors.primary} />
              <Text style={styles.destinationTitle}>Destination</Text>
            </View>
            <Text style={styles.destinationName}>{order.shippingAddress.fullName}</Text>
            <Text style={styles.destinationAddress}>
              {order.shippingAddress.street}, {order.shippingAddress.district},{' '}
              {order.shippingAddress.region}
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F6F8',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.regular,
    paddingVertical: Spacing.small,
    backgroundColor: BrandColors.white,
    borderBottomWidth: 1,
    borderBottomColor: '#EDEDF1',
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: BrandColors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  scrollContent: {
    padding: Spacing.regular,
    paddingBottom: Spacing.massive,
    gap: Spacing.medium,
  },
  trackingHeaderCard: {
    backgroundColor: BrandColors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.regular,
    borderWidth: 1,
    borderColor: '#ECECEC',
    ...Shadows.soft,
  },
  trackingTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  carrierLabel: {
    fontSize: 12,
    color: BrandColors.secondaryText,
    fontWeight: '500',
  },
  trackingNumRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 2,
  },
  trackingNumText: {
    fontSize: 16,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  statusPill: {
    backgroundColor: '#FFF2EB',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: BorderRadius.full,
  },
  statusPillText: {
    fontSize: 12,
    fontWeight: '800',
    color: BrandColors.primary,
  },
  etaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F3',
  },
  etaText: {
    fontSize: 13,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  mapCard: {
    backgroundColor: '#1E1E24',
    borderRadius: BorderRadius.xl,
    padding: Spacing.regular,
    ...Shadows.card,
  },
  mapHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  livePulseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  liveGreenDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10B981',
  },
  liveText: {
    fontSize: 11,
    fontWeight: '900',
    color: '#10B981',
    letterSpacing: 1,
  },
  mapEtaBadge: {
    fontSize: 12,
    fontWeight: '700',
    color: BrandColors.white,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
  },
  routeTrackContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  routePointHub: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#2A2A33',
    justifyContent: 'center',
    alignItems: 'center',
  },
  routePathLine: {
    flex: 1,
    height: 4,
    backgroundColor: '#2E2E3A',
    position: 'relative',
    marginHorizontal: 4,
  },
  routePathFill: {
    width: '60%',
    height: '100%',
    backgroundColor: BrandColors.primary,
  },
  riderVehiclePin: {
    position: 'absolute',
    top: -11,
    left: '55%',
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: BrandColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#1E1E24',
  },
  routePointDestination: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FFF2EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  routeLabelsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  routeHubText: {
    fontSize: 11,
    color: '#8A8A93',
    fontWeight: '500',
  },
  routeMidText: {
    fontSize: 11,
    color: BrandColors.primary,
    fontWeight: '700',
  },
  routeDestText: {
    fontSize: 11,
    color: BrandColors.white,
    fontWeight: '700',
  },
  riderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BrandColors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.regular,
    borderWidth: 1,
    borderColor: '#ECECEC',
    gap: 12,
    ...Shadows.soft,
  },
  riderAvatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: BrandColors.cardGray,
    borderWidth: 1.5,
    borderColor: '#ECECEC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  riderInitials: {
    fontSize: 16,
    fontWeight: '800',
    color: BrandColors.primary,
  },
  riderInfo: {
    flex: 1,
  },
  riderName: {
    fontSize: 14.5,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  riderRatingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 1,
  },
  riderRatingText: {
    fontSize: 11.5,
    color: BrandColors.secondaryText,
    fontWeight: '600',
  },
  vehicleText: {
    fontSize: 11.5,
    color: BrandColors.secondaryText,
    marginTop: 2,
  },
  callRiderBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: BrandColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.primaryBtn,
  },
  timelineCard: {
    backgroundColor: BrandColors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.regular,
    borderWidth: 1,
    borderColor: '#ECECEC',
    ...Shadows.soft,
  },
  timelineCardTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: BrandColors.heading,
    marginBottom: Spacing.medium,
  },
  timelineContainer: {
    paddingLeft: 4,
  },
  stepRow: {
    flexDirection: 'row',
  },
  stepIndicatorColumn: {
    alignItems: 'center',
    width: 24,
    marginRight: 12,
  },
  stepDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
  },
  stepDotCompleted: {
    backgroundColor: BrandColors.primary,
  },
  stepDotActive: {
    backgroundColor: BrandColors.primary,
  },
  stepDotPulse: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: BrandColors.white,
  },
  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: '#E5E7EB',
  },
  timelineLineCompleted: {
    backgroundColor: BrandColors.primary,
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: BrandColors.secondaryText,
  },
  stepTitleHighlighted: {
    color: BrandColors.heading,
    fontWeight: '800',
  },
  stepSub: {
    fontSize: 12,
    color: BrandColors.secondaryText,
    marginTop: 2,
    lineHeight: 16,
  },
  stepTime: {
    fontSize: 11,
    color: '#9CA3AF',
    marginTop: 3,
    fontWeight: '500',
  },
  destinationCard: {
    backgroundColor: BrandColors.white,
    borderRadius: BorderRadius.xl,
    padding: Spacing.regular,
    borderWidth: 1,
    borderColor: '#ECECEC',
    ...Shadows.soft,
  },
  destinationTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 6,
  },
  destinationTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  destinationName: {
    fontSize: 13.5,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  destinationAddress: {
    fontSize: 12.5,
    color: BrandColors.secondaryText,
    marginTop: 2,
    lineHeight: 18,
  },
});
