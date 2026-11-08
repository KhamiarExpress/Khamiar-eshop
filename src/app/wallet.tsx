import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, Ionicons } from '@expo/vector-icons';
import { BrandColors, BorderRadius, Spacing, Shadows } from '@/constants/theme';
import { formatTSh } from '@/data/mockData';

interface Transaction {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  amount: number;
  type: 'credit' | 'debit';
  category: 'purchase' | 'topup' | 'cashback' | 'refund';
}

const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-1',
    title: 'Wallet Top-Up via M-Pesa',
    subtitle: 'Vodacom +255 754 ••• 456',
    date: 'Today, 2:45 PM',
    amount: 50000,
    type: 'credit',
    category: 'topup',
  },
  {
    id: 'tx-2',
    title: 'Order Payment #AVX-89240',
    subtitle: 'Sony Air 7 Pro Wireless Earbuds',
    date: 'Yesterday, 6:12 PM',
    amount: -35592,
    type: 'debit',
    category: 'purchase',
  },
  {
    id: 'tx-3',
    title: 'VIP Gold Cashback Reward',
    subtitle: '5% bonus on Order #AVX-89240',
    date: 'Yesterday, 6:15 PM',
    amount: 1780,
    type: 'credit',
    category: 'cashback',
  },
  {
    id: 'tx-4',
    title: 'Order Refund #AVX-71023',
    subtitle: 'Returned Item - Fast Refund',
    date: 'Nov 04, 2026',
    amount: 12000,
    type: 'credit',
    category: 'refund',
  },
  {
    id: 'tx-5',
    title: 'Order Payment #AVX-65412',
    subtitle: 'Smart Fitness Tracker Band',
    date: 'Nov 01, 2026',
    amount: -18500,
    type: 'debit',
    category: 'purchase',
  },
];

const PRESET_AMOUNTS = [10000, 25000, 50000, 100000];

export default function WalletScreen() {
  const router = useRouter();
  const [balance, setBalance] = useState(45000);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [filter, setFilter] = useState<'all' | 'credit' | 'debit'>('all');
  const [isTopUpVisible, setIsTopUpVisible] = useState(false);
  const [topUpAmount, setTopUpAmount] = useState('25000');
  const [selectedMethod, setSelectedMethod] = useState<'mpesa' | 'tigo' | 'card'>('mpesa');

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/(tabs)/profile');
    }
  };

  const filteredTransactions = transactions.filter((tx) => {
    if (filter === 'credit') return tx.type === 'credit';
    if (filter === 'debit') return tx.type === 'debit';
    return true;
  });

  const handleTopUpConfirm = () => {
    const numAmount = parseInt(topUpAmount, 10);
    if (isNaN(numAmount) || numAmount < 1000) {
      Alert.alert('Invalid Amount', 'Please enter a valid amount of at least TSh 1,000.');
      return;
    }

    const providerName =
      selectedMethod === 'mpesa'
        ? 'Vodacom M-Pesa'
        : selectedMethod === 'tigo'
        ? 'Tigo Pesa'
        : 'Visa Card';

    const newTx: Transaction = {
      id: `tx-${Date.now()}`,
      title: `Wallet Top-Up via ${providerName}`,
      subtitle: `Instant top-up added to balance`,
      date: 'Just now',
      amount: numAmount,
      type: 'credit',
      category: 'topup',
    };

    setBalance((prev) => prev + numAmount);
    setTransactions((prev) => [newTx, ...prev]);
    setIsTopUpVisible(false);

    Alert.alert(
      'Top-Up Successful! 💳',
      `${formatTSh(numAmount)} has been added to your Avex Wallet via ${providerName}.`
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

        <Text style={styles.headerTitle}>Avex Wallet</Text>

        <TouchableOpacity
          style={styles.helpButton}
          onPress={() =>
            Alert.alert(
              'Avex Wallet Guide',
              'Your Avex Wallet stores instant refunds, cashback, and pre-funded balances. You can use it to checkout instantly with 1-click!'
            )
          }
          activeOpacity={0.7}>
          <Feather name="help-circle" size={20} color={BrandColors.heading} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Wallet Balance Hero Card */}
        <View style={styles.balanceCard}>
          <View style={styles.cardHeader}>
            <View style={styles.cardHeaderLeft}>
              <View style={styles.walletIconCircle}>
                <Ionicons name="wallet" size={18} color="#FF5500" />
              </View>
              <Text style={styles.cardLabel}>Available Balance</Text>
            </View>
            <View style={styles.vipTag}>
              <Feather name="shield" size={11} color="#FFB800" />
              <Text style={styles.vipTagText}>VIP Gold Protected</Text>
            </View>
          </View>

          <Text style={styles.balanceAmount}>{formatTSh(balance)}</Text>

          {/* Virtual Card Number & Chip Row */}
          <View style={styles.cardChipRow}>
            <View style={styles.cardChipGraphic}>
              <View style={styles.cardChipLine} />
            </View>
            <Text style={styles.cardVirtualNumber}>•••• 8892 • AVEX WALLET</Text>
          </View>

          <View style={styles.balanceSubRow}>
            <View style={styles.subItem}>
              <Text style={styles.subLabel}>Pending Cashback</Text>
              <Text style={styles.subValue}>+TSh 3,500</Text>
            </View>
            <View style={styles.subDivider} />
            <View style={styles.subItem}>
              <Text style={styles.subLabel}>Monthly Savings</Text>
              <Text style={styles.subValue}>TSh 18,200</Text>
            </View>
          </View>

          {/* Quick Actions */}
          <View style={styles.actionButtonsRow}>
            <TouchableOpacity
              style={styles.primaryActionBtn}
              onPress={() => setIsTopUpVisible(true)}
              activeOpacity={0.85}>
              <Feather name="plus" size={16} color={BrandColors.white} />
              <Text style={styles.primaryActionText}>Top Up</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryActionBtn}
              onPress={() =>
                Alert.alert(
                  'Withdraw to Mobile Money',
                  'Withdrawals are processed directly to your registered M-Pesa or Tigo Pesa account within 15 minutes.'
                )
              }
              activeOpacity={0.85}>
              <Feather name="arrow-up-right" size={16} color={BrandColors.heading} />
              <Text style={styles.secondaryActionText}>Withdraw</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryActionBtn}
              onPress={() => router.push('/coupons')}
              activeOpacity={0.85}>
              <Feather name="tag" size={16} color={BrandColors.heading} />
              <Text style={styles.secondaryActionText}>Vouchers</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Saved Payment Methods Section */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Saved Payment Methods</Text>
          <TouchableOpacity
            onPress={() =>
              Alert.alert(
                'Add Payment Method',
                'Select your preferred payment provider during checkout or link your mobile wallet here.'
              )
            }>
            <Text style={styles.sectionActionText}>+ Add New</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.methodsContainer}>
          {/* M-Pesa */}
          <View style={styles.methodCard}>
            <View style={[styles.methodLogo, { backgroundColor: '#E11900' }]}>
              <Text style={styles.methodLogoText}>M</Text>
            </View>
            <View style={styles.methodDetails}>
              <View style={styles.methodNameRow}>
                <Text style={styles.methodName}>Vodacom M-Pesa</Text>
                <View style={styles.defaultBadge}>
                  <Text style={styles.defaultBadgeText}>Default</Text>
                </View>
              </View>
              <Text style={styles.methodNumber}>+255 754 ••• 456</Text>
            </View>
            <Feather name="check-circle" size={18} color="#FF5500" />
          </View>

          {/* Tigo Pesa */}
          <View style={styles.methodCard}>
            <View style={[styles.methodLogo, { backgroundColor: '#00377B' }]}>
              <Text style={styles.methodLogoText}>T</Text>
            </View>
            <View style={styles.methodDetails}>
              <Text style={styles.methodName}>Tigo Pesa</Text>
              <Text style={styles.methodNumber}>+255 714 ••• 789</Text>
            </View>
            <Feather name="more-vertical" size={18} color={BrandColors.secondaryText} />
          </View>

          {/* Visa Card */}
          <View style={styles.methodCard}>
            <View style={[styles.methodLogo, { backgroundColor: '#1A1F71' }]}>
              <Text style={styles.methodLogoText}>VISA</Text>
            </View>
            <View style={styles.methodDetails}>
              <Text style={styles.methodName}>CRDB Bank Visa</Text>
              <Text style={styles.methodNumber}>•••• •••• •••• 4829 (Exp 08/28)</Text>
            </View>
            <Feather name="more-vertical" size={18} color={BrandColors.secondaryText} />
          </View>
        </View>

        {/* Transactions Section */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Transaction History</Text>
          <View style={styles.filterPills}>
            <TouchableOpacity
              style={[styles.filterPill, filter === 'all' && styles.filterPillActive]}
              onPress={() => setFilter('all')}>
              <Text
                style={[
                  styles.filterPillText,
                  filter === 'all' && styles.filterPillTextActive,
                ]}>
                All
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.filterPill, filter === 'credit' && styles.filterPillActive]}
              onPress={() => setFilter('credit')}>
              <Text
                style={[
                  styles.filterPillText,
                  filter === 'credit' && styles.filterPillTextActive,
                ]}>
                In
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.filterPill, filter === 'debit' && styles.filterPillActive]}
              onPress={() => setFilter('debit')}>
              <Text
                style={[
                  styles.filterPillText,
                  filter === 'debit' && styles.filterPillTextActive,
                ]}>
                Out
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.transactionsContainer}>
          {filteredTransactions.map((tx) => {
            const isCredit = tx.type === 'credit';
            return (
              <View key={tx.id} style={styles.transactionCard}>
                <View
                  style={[
                    styles.txIconCircle,
                    { backgroundColor: isCredit ? '#ECFDF5' : '#F6F6F8' },
                  ]}>
                  {tx.category === 'topup' && (
                    <Feather name="plus-circle" size={18} color="#10B981" />
                  )}
                  {tx.category === 'cashback' && (
                    <Feather name="gift" size={18} color="#10B981" />
                  )}
                  {tx.category === 'refund' && (
                    <Feather name="corner-up-left" size={18} color="#10B981" />
                  )}
                  {tx.category === 'purchase' && (
                    <Feather name="shopping-bag" size={18} color={BrandColors.heading} />
                  )}
                </View>

                <View style={styles.txInfo}>
                  <Text style={styles.txTitle}>{tx.title}</Text>
                  <Text style={styles.txSubtitle}>{tx.subtitle}</Text>
                  <Text style={styles.txDate}>{tx.date}</Text>
                </View>

                <Text
                  style={[
                    styles.txAmount,
                    { color: isCredit ? '#10B981' : BrandColors.heading },
                  ]}>
                  {isCredit ? '+' : ''}
                  {formatTSh(tx.amount)}
                </Text>
              </View>
            );
          })}
        </View>
      </ScrollView>

      {/* Top-up Modal */}
      <Modal
        visible={isTopUpVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setIsTopUpVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Top Up Avex Wallet</Text>
              <TouchableOpacity
                onPress={() => setIsTopUpVisible(false)}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                <Feather name="x" size={20} color={BrandColors.heading} />
              </TouchableOpacity>
            </View>

            <Text style={styles.inputLabel}>Enter Amount (TSh)</Text>
            <View style={styles.amountInputWrapper}>
              <Text style={styles.currencyPrefix}>TSh</Text>
              <TextInput
                style={styles.amountInput}
                keyboardType="numeric"
                value={topUpAmount}
                onChangeText={setTopUpAmount}
                placeholder="25,000"
                placeholderTextColor="#A0A0A0"
              />
            </View>

            {/* Quick Presets */}
            <View style={styles.presetsRow}>
              {PRESET_AMOUNTS.map((amt) => (
                <TouchableOpacity
                  key={amt}
                  style={[
                    styles.presetBtn,
                    topUpAmount === amt.toString() && styles.presetBtnActive,
                  ]}
                  onPress={() => setTopUpAmount(amt.toString())}>
                  <Text
                    style={[
                      styles.presetBtnText,
                      topUpAmount === amt.toString() && styles.presetBtnTextActive,
                    ]}>
                    {amt >= 1000 ? `${amt / 1000}k` : amt}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.inputLabel}>Pay Via</Text>
            <View style={styles.methodsSelectRow}>
              <TouchableOpacity
                style={[
                  styles.selectMethodBtn,
                  selectedMethod === 'mpesa' && styles.selectMethodBtnActive,
                ]}
                onPress={() => setSelectedMethod('mpesa')}>
                <Text style={styles.selectMethodText}>M-Pesa</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.selectMethodBtn,
                  selectedMethod === 'tigo' && styles.selectMethodBtnActive,
                ]}
                onPress={() => setSelectedMethod('tigo')}>
                <Text style={styles.selectMethodText}>Tigo Pesa</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.selectMethodBtn,
                  selectedMethod === 'card' && styles.selectMethodBtnActive,
                ]}
                onPress={() => setSelectedMethod('card')}>
                <Text style={styles.selectMethodText}>Card</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={styles.modalSubmitBtn}
              onPress={handleTopUpConfirm}
              activeOpacity={0.88}>
              <Text style={styles.modalSubmitText}>
                Top Up {formatTSh(parseInt(topUpAmount, 10) || 0)}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
  balanceCard: {
    backgroundColor: '#1E1E24',
    borderRadius: BorderRadius.xl,
    padding: Spacing.large,
    marginBottom: Spacing.large,
    ...Shadows.primaryBtn,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  walletIconCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#FFF2EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardLabel: {
    color: '#A0A0AB',
    fontSize: 13,
    fontWeight: '600',
  },
  vipTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(255, 184, 0, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: 'rgba(255, 184, 0, 0.3)',
  },
  vipTagText: {
    color: '#FFB800',
    fontSize: 11,
    fontWeight: '700',
  },
  balanceAmount: {
    fontSize: 32,
    fontWeight: '900',
    color: BrandColors.white,
    marginTop: 14,
    letterSpacing: -0.5,
  },
  cardChipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 6,
  },
  cardChipGraphic: {
    width: 22,
    height: 16,
    borderRadius: 3,
    backgroundColor: '#D4AF37',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardChipLine: {
    width: 12,
    height: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  cardVirtualNumber: {
    fontSize: 11,
    color: '#8A8A93',
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  balanceSubRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 14,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#2D2D36',
  },
  subItem: {
    flex: 1,
  },
  subDivider: {
    width: 1,
    height: 24,
    backgroundColor: '#2D2D36',
    marginHorizontal: 12,
  },
  subLabel: {
    fontSize: 11,
    color: '#8A8A93',
    fontWeight: '500',
  },
  subValue: {
    fontSize: 13,
    color: '#10B981',
    fontWeight: '700',
    marginTop: 2,
  },
  actionButtonsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18,
  },
  primaryActionBtn: {
    flex: 1.2,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: BrandColors.primary,
    paddingVertical: 12,
    borderRadius: BorderRadius.full,
  },
  primaryActionText: {
    color: BrandColors.white,
    fontSize: 14,
    fontWeight: '700',
  },
  secondaryActionBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: '#2A2A33',
    paddingVertical: 12,
    borderRadius: BorderRadius.full,
  },
  secondaryActionText: {
    color: BrandColors.white,
    fontSize: 13,
    fontWeight: '600',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.small,
    marginTop: Spacing.small,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  sectionActionText: {
    fontSize: 13,
    fontWeight: '700',
    color: BrandColors.primary,
  },
  methodsContainer: {
    marginBottom: Spacing.large,
    gap: 10,
  },
  methodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BrandColors.cardGray,
    padding: Spacing.medium,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: '#ECECEC',
  },
  methodLogo: {
    width: 42,
    height: 42,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  methodLogoText: {
    color: BrandColors.white,
    fontWeight: '900',
    fontSize: 13,
    letterSpacing: 0.5,
  },
  methodDetails: {
    flex: 1,
    marginLeft: Spacing.medium,
  },
  methodNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  methodName: {
    fontSize: 14,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  defaultBadge: {
    backgroundColor: '#FFF2EB',
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 4,
  },
  defaultBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    color: BrandColors.primary,
  },
  methodNumber: {
    fontSize: 12,
    color: BrandColors.secondaryText,
    marginTop: 2,
  },
  filterPills: {
    flexDirection: 'row',
    gap: 6,
  },
  filterPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
    backgroundColor: BrandColors.cardGray,
  },
  filterPillActive: {
    backgroundColor: '#1E1E24',
  },
  filterPillText: {
    fontSize: 12,
    fontWeight: '600',
    color: BrandColors.secondaryText,
  },
  filterPillTextActive: {
    color: BrandColors.white,
  },
  transactionsContainer: {
    gap: 10,
  },
  transactionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BrandColors.cardGray,
    padding: Spacing.medium,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: '#ECECEC',
  },
  txIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  txInfo: {
    flex: 1,
    marginLeft: Spacing.medium,
  },
  txTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  txSubtitle: {
    fontSize: 12,
    color: BrandColors.secondaryText,
    marginTop: 1,
  },
  txDate: {
    fontSize: 11,
    color: '#9E9EA7',
    marginTop: 2,
  },
  txAmount: {
    fontSize: 14,
    fontWeight: '800',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: BrandColors.white,
    borderTopLeftRadius: BorderRadius.xxl,
    borderTopRightRadius: BorderRadius.xxl,
    padding: Spacing.large,
    paddingBottom: Spacing.extraLarge * 1.5,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.medium,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: BrandColors.secondaryText,
    marginTop: Spacing.small,
    marginBottom: 6,
  },
  amountInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BrandColors.cardGray,
    borderWidth: 1,
    borderColor: '#ECECEC',
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.medium,
    height: 52,
  },
  currencyPrefix: {
    fontSize: 16,
    fontWeight: '800',
    color: BrandColors.heading,
    marginRight: 8,
  },
  amountInput: {
    flex: 1,
    fontSize: 18,
    fontWeight: '800',
    color: BrandColors.heading,
  },
  presetsRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
    marginBottom: Spacing.small,
  },
  presetBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: BorderRadius.md,
    backgroundColor: BrandColors.cardGray,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ECECEC',
  },
  presetBtnActive: {
    borderColor: BrandColors.primary,
    backgroundColor: '#FFF2EB',
  },
  presetBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: BrandColors.secondaryText,
  },
  presetBtnTextActive: {
    color: BrandColors.primary,
  },
  methodsSelectRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: Spacing.large,
  },
  selectMethodBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: BorderRadius.lg,
    backgroundColor: BrandColors.cardGray,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ECECEC',
  },
  selectMethodBtnActive: {
    borderColor: BrandColors.primary,
    backgroundColor: '#FFF2EB',
  },
  selectMethodText: {
    fontSize: 13,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  modalSubmitBtn: {
    backgroundColor: BrandColors.primary,
    paddingVertical: 15,
    borderRadius: BorderRadius.full,
    alignItems: 'center',
    ...Shadows.primaryBtn,
  },
  modalSubmitText: {
    color: BrandColors.white,
    fontSize: 15,
    fontWeight: '700',
  },
});
