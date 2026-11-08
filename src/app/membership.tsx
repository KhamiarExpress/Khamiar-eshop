import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { BrandColors, BorderRadius, Spacing, Shadows } from '@/constants/theme';
import { useShop } from '@/context/ShopContext';

interface Privilege {
  id: string;
  icon: keyof typeof Feather.glyphMap;
  title: string;
  description: string;
  badge?: string;
}

const VIP_PRIVILEGES: Privilege[] = [
  {
    id: 'p-1',
    icon: 'truck',
    title: 'Free Priority Express Shipping',
    description: 'Zero delivery fees on all orders across Tanzania with no minimum spend required.',
    badge: 'Unlimited',
  },
  {
    id: 'p-2',
    icon: 'percent',
    title: '5% Instant Wallet Cashback',
    description: 'Get 5% back automatically deposited into your Avex Wallet after every order.',
    badge: 'Cashback',
  },
  {
    id: 'p-3',
    icon: 'zap',
    title: '1-Hour Early Flash Sale Access',
    description: 'Access 11.11, Black Friday, and weekly flash drops before other shoppers.',
    badge: 'Exclusive',
  },
  {
    id: 'p-4',
    icon: 'headphones',
    title: '24/7 Dedicated VIP Support',
    description: 'Direct phone & chat line to Avex senior priority support advisors.',
  },
  {
    id: 'p-5',
    icon: 'gift',
    title: 'Birthday Gift Voucher',
    description: 'Receive a complimentary TSh 25,000 gift voucher during your birthday month.',
    badge: 'Annual',
  },
  {
    id: 'p-6',
    icon: 'rotate-ccw',
    title: '30-Day Extended Return Policy',
    description: 'Enjoy double the return window with instant no-hassle wallet refunds.',
  },
];

export default function MembershipScreen() {
  const router = useRouter();
  const { user } = useShop();
  const [points, setPoints] = useState(1840);
  const [hasCheckedIn, setHasCheckedIn] = useState(false);

  const nextTierPoints = 2500;
  const progressPercent = Math.min(100, Math.round((points / nextTierPoints) * 100));
  const pointsRemaining = nextTierPoints - points;

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)/profile');
    }
  };

  const handleDailyCheckIn = () => {
    if (hasCheckedIn) {
      Alert.alert('Already Checked In', 'You have already collected today’s check-in bonus! Come back tomorrow.');
      return;
    }

    setPoints((prev) => prev + 10);
    setHasCheckedIn(true);
    Alert.alert(
      'Daily Check-in Complete! 🎉',
      '+10 VIP Points added to your account! Total points: ' + (points + 10)
    );
  };

  return (
    <SafeAreaView edges={['top', 'bottom']} style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={handleBack}
          activeOpacity={0.7}
          accessibilityLabel="Go back">
          <Feather name="arrow-left" size={20} color={BrandColors.heading} />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>VIP Membership</Text>

        <TouchableOpacity
          style={styles.helpButton}
          onPress={() =>
            Alert.alert(
              'Avex VIP Tiers',
              'Silver Tier: 0 - 999 pts\nGold Tier: 1,000 - 2,499 pts\nPlatinum Tier: 2,500+ pts'
            )
          }
          activeOpacity={0.7}>
          <Feather name="info" size={20} color={BrandColors.heading} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* VIP Gold Card */}
        <View style={styles.vipCard}>
          <View style={styles.cardHeader}>
            <View style={styles.crownRow}>
              <View style={styles.crownCircle}>
                <MaterialCommunityIcons name="crown" size={22} color="#FFB800" />
              </View>
              <View>
                <Text style={styles.tierName}>GOLD VIP TIER</Text>
                <Text style={styles.tierStatus}>Active Member</Text>
              </View>
            </View>
            <View style={styles.cardChip}>
              <Text style={styles.cardChipText}>AVEX</Text>
            </View>
          </View>

          <View style={styles.cardCenter}>
            <Text style={styles.memberName}>{user?.name || 'Eliah Hango'}</Text>
            <Text style={styles.memberId}>AVX-VIP-882910</Text>
          </View>

          <View style={styles.cardFooter}>
            <View>
              <Text style={styles.cardFooterLabel}>Reward Balance</Text>
              <Text style={styles.cardFooterValue}>{points.toLocaleString()} PTS</Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.cardFooterLabel}>Valid Through</Text>
              <Text style={styles.cardFooterValue}>12 / 2027</Text>
            </View>
          </View>
        </View>

        {/* Tier Progress Card */}
        <View style={styles.progressCard}>
          <View style={styles.progressHeader}>
            <View>
              <Text style={styles.progressTitle}>Progress to Platinum Tier</Text>
              <Text style={styles.progressSubtitle}>
                {pointsRemaining} more points needed to level up
              </Text>
            </View>
            <Text style={styles.progressPercentText}>{progressPercent}%</Text>
          </View>

          {/* Progress Bar */}
          <View style={styles.progressBarTrack}>
            <View style={[styles.progressBarFill, { width: `${progressPercent}%` }]} />
          </View>

          <View style={styles.progressScaleRow}>
            <Text style={styles.scaleText}>Gold (1,000)</Text>
            <Text style={styles.scaleText}>Platinum (2,500)</Text>
          </View>

          {/* Daily check-in action */}
          <TouchableOpacity
            style={[styles.checkInBtn, hasCheckedIn && styles.checkInBtnDone]}
            onPress={handleDailyCheckIn}
            activeOpacity={0.85}>
            <Ionicons
              name={hasCheckedIn ? 'checkmark-circle' : 'gift-outline'}
              size={18}
              color={hasCheckedIn ? '#10B981' : BrandColors.primary}
            />
            <Text
              style={[styles.checkInBtnText, hasCheckedIn && styles.checkInBtnTextDone]}>
              {hasCheckedIn ? 'Today’s +10 Pts Claimed' : 'Daily Check-in (+10 Points)'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* VIP Privileges Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Your VIP Gold Privileges</Text>
          <Text style={styles.sectionSubtitle}>
            Enjoy top-tier shopping perks designed exclusively for you
          </Text>
        </View>

        <View style={styles.privilegesContainer}>
          {VIP_PRIVILEGES.map((privilege) => (
            <View key={privilege.id} style={styles.privilegeCard}>
              <View style={styles.privilegeIconCircle}>
                <Feather name={privilege.icon} size={20} color={BrandColors.primary} />
              </View>

              <View style={styles.privilegeDetails}>
                <View style={styles.privilegeTitleRow}>
                  <Text style={styles.privilegeTitle}>{privilege.title}</Text>
                  {privilege.badge && (
                    <View style={styles.privilegeBadge}>
                      <Text style={styles.privilegeBadgeText}>{privilege.badge}</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.privilegeDescription}>{privilege.description}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* How to Earn Points Section */}
        <View style={styles.earnPointsCard}>
          <Text style={styles.earnTitle}>How to Earn More VIP Points</Text>

          <View style={styles.earnRow}>
            <View style={styles.earnBullet}>
              <Text style={styles.earnBulletText}>1</Text>
            </View>
            <View style={styles.earnInfo}>
              <Text style={styles.earnItemTitle}>Shop Products</Text>
              <Text style={styles.earnItemDesc}>Earn 1 VIP point for every TSh 1,000 spent</Text>
            </View>
          </View>

          <View style={styles.earnRow}>
            <View style={styles.earnBullet}>
              <Text style={styles.earnBulletText}>2</Text>
            </View>
            <View style={styles.earnInfo}>
              <Text style={styles.earnItemTitle}>Write Verified Reviews</Text>
              <Text style={styles.earnItemDesc}>Get 50 bonus points for each verified review</Text>
            </View>
          </View>

          <View style={styles.earnRow}>
            <View style={styles.earnBullet}>
              <Text style={styles.earnBulletText}>3</Text>
            </View>
            <View style={styles.earnInfo}>
              <Text style={styles.earnItemTitle}>Invite Friends to Avex</Text>
              <Text style={styles.earnItemDesc}>Receive 200 points when a friend places an order</Text>
            </View>
          </View>
        </View>
      </ScrollView>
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
    borderBottomColor: '#F0F0F0',
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: BrandColors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  helpButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: BrandColors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    paddingHorizontal: Spacing.regular,
    paddingVertical: Spacing.medium,
    paddingBottom: Spacing.extraLarge * 2,
  },
  vipCard: {
    backgroundColor: '#1C1917',
    borderRadius: BorderRadius.xxl,
    padding: Spacing.large,
    marginBottom: Spacing.large,
    borderWidth: 1,
    borderColor: '#382D20',
    ...Shadows.primaryBtn,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  crownRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  crownCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255, 184, 0, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 184, 0, 0.3)',
  },
  tierName: {
    color: '#FFB800',
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 1,
  },
  tierStatus: {
    color: '#A8A29E',
    fontSize: 11,
    fontWeight: '500',
    marginTop: 1,
  },
  cardChip: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  cardChipText: {
    color: '#E7E5E4',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
  },
  cardCenter: {
    marginVertical: Spacing.large,
  },
  memberName: {
    color: BrandColors.white,
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  memberId: {
    color: '#A8A29E',
    fontSize: 13,
    fontWeight: '600',
    marginTop: 4,
    letterSpacing: 0.5,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingTop: Spacing.medium,
    borderTopWidth: 1,
    borderTopColor: '#292524',
  },
  cardFooterLabel: {
    color: '#78716C',
    fontSize: 11,
    fontWeight: '500',
  },
  cardFooterValue: {
    color: '#FBBF24',
    fontSize: 14,
    fontWeight: '800',
    marginTop: 2,
  },
  progressCard: {
    backgroundColor: BrandColors.cardGray,
    borderRadius: BorderRadius.xl,
    padding: Spacing.medium,
    marginBottom: Spacing.large,
    borderWidth: 1,
    borderColor: '#ECECEC',
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  progressTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  progressSubtitle: {
    fontSize: 12,
    color: BrandColors.secondaryText,
    marginTop: 2,
  },
  progressPercentText: {
    fontSize: 16,
    fontWeight: '900',
    color: BrandColors.primary,
  },
  progressBarTrack: {
    height: 8,
    backgroundColor: '#E5E5EA',
    borderRadius: 4,
    overflow: 'hidden',
    marginVertical: 6,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: BrandColors.primary,
    borderRadius: 4,
  },
  progressScaleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  scaleText: {
    fontSize: 11,
    color: BrandColors.secondaryText,
    fontWeight: '600',
  },
  checkInBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#FFF2EB',
    paddingVertical: 10,
    borderRadius: BorderRadius.lg,
    marginTop: 14,
    borderWidth: 1,
    borderColor: '#FFD9C6',
  },
  checkInBtnDone: {
    backgroundColor: '#ECFDF5',
    borderColor: '#A7F3D0',
  },
  checkInBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: BrandColors.primary,
  },
  checkInBtnTextDone: {
    color: '#059669',
  },
  sectionHeader: {
    marginBottom: Spacing.medium,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: BrandColors.secondaryText,
    marginTop: 2,
  },
  privilegesContainer: {
    gap: 10,
    marginBottom: Spacing.large,
  },
  privilegeCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: BrandColors.cardGray,
    padding: Spacing.medium,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: '#ECECEC',
  },
  privilegeIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF2EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  privilegeDetails: {
    flex: 1,
    marginLeft: Spacing.medium,
  },
  privilegeTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  privilegeTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: BrandColors.heading,
    flex: 1,
  },
  privilegeBadge: {
    backgroundColor: '#FFF2EB',
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: BorderRadius.sm,
    marginLeft: 6,
  },
  privilegeBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: BrandColors.primary,
  },
  privilegeDescription: {
    fontSize: 12,
    color: BrandColors.secondaryText,
    lineHeight: 17,
    marginTop: 4,
  },
  earnPointsCard: {
    backgroundColor: '#F9F9FB',
    borderRadius: BorderRadius.xl,
    padding: Spacing.medium,
    borderWidth: 1,
    borderColor: '#ECECEC',
  },
  earnTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: BrandColors.heading,
    marginBottom: Spacing.medium,
  },
  earnRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  earnBullet: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: BrandColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },
  earnBulletText: {
    color: BrandColors.white,
    fontSize: 11,
    fontWeight: '800',
  },
  earnInfo: {
    flex: 1,
    marginLeft: 10,
  },
  earnItemTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  earnItemDesc: {
    fontSize: 12,
    color: BrandColors.secondaryText,
    marginTop: 1,
  },
});
