import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Feather, Ionicons } from '@expo/vector-icons';
import { BrandColors, Spacing } from '@/constants/theme';
import { useSafeBack } from '@/hooks/useSafeBack';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    id: 1,
    question: 'How do I track my order delivery?',
    answer:
      'Once your order has shipped, you will receive a tracking number via notification and SMS. You can also view real-time updates directly in the Orders tab.',
  },
  {
    id: 2,
    question: 'What is the return and refund policy?',
    answer:
      'Avex offers a 30-day buyer protection window. If an item is defective, damaged, or not as described, you can initiate a hassle-free return for a full refund.',
  },
  {
    id: 3,
    question: 'How do Avex VIP member perks work?',
    answer:
      'Every completed purchase earns points towards your VIP tier. Gold members enjoy free expedited shipping, exclusive flash discount vouchers, and priority customer service.',
  },
  {
    id: 4,
    question: 'Which payment methods are accepted?',
    answer:
      'We support major credit/debit cards (Visa, MasterCard, Amex), Apple Pay, Google Pay, and localized mobile wallets with end-to-end encryption.',
  },
];

export default function HelpSupportScreen() {
  const router = useRouter();
  const goBack = useSafeBack('/settings');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<number | null>(1);

  const toggleExpand = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const filteredFaqs = FAQS.filter(
    (item) =>
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      {/* Dark Header */}
      <SafeAreaView edges={['top']} style={styles.headerSafeArea}>
        <View style={styles.headerRow}>
          <TouchableOpacity
            style={styles.headerCircleBtn}
            onPress={goBack}
            activeOpacity={0.8}
            accessibilityLabel="Go back">
            <Feather name="chevron-left" size={22} color={BrandColors.white} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Help & Support</Text>
          <View style={styles.headerSpacer} />
        </View>
      </SafeAreaView>

      {/* White Sheet */}
      <View style={styles.sheetContainer}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>
          {/* Quick Contact Hero Card */}
          <View style={styles.contactCard}>
            <View style={styles.contactLeft}>
              <Text style={styles.contactHeading}>How can we help you?</Text>
              <Text style={styles.contactSub}>Our support team is available 24/7</Text>
            </View>
            <TouchableOpacity style={styles.chatButton} activeOpacity={0.9}>
              <Ionicons name="chatbubbles" size={16} color={BrandColors.white} />
              <Text style={styles.chatButtonText}>Live Chat</Text>
            </TouchableOpacity>
          </View>

          {/* Search FAQ Input */}
          <View style={styles.searchBox}>
            <Feather name="search" size={18} color="#9CA3AF" />
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search help articles..."
              placeholderTextColor="#9CA3AF"
              style={styles.searchInput}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')}>
                <Feather name="x" size={16} color="#9CA3AF" />
              </TouchableOpacity>
            )}
          </View>

          {/* FAQ Accordion List */}
          <Text style={styles.sectionHeader}>Frequently Asked Questions</Text>
          <View style={styles.cardGroup}>
            {filteredFaqs.map((faq, index) => {
              const isExpanded = expandedId === faq.id;
              return (
                <React.Fragment key={faq.id}>
                  <TouchableOpacity
                    style={styles.faqRow}
                    onPress={() => toggleExpand(faq.id)}
                    activeOpacity={0.7}>
                    <Text style={styles.faqQuestion}>{faq.question}</Text>
                    <Feather
                      name={isExpanded ? 'chevron-up' : 'chevron-down'}
                      size={18}
                      color={BrandColors.primary}
                    />
                  </TouchableOpacity>

                  {isExpanded && (
                    <View style={styles.faqAnswerContainer}>
                      <Text style={styles.faqAnswer}>{faq.answer}</Text>
                    </View>
                  )}

                  {index < filteredFaqs.length - 1 && <View style={styles.divider} />}
                </React.Fragment>
              );
            })}
          </View>

          {/* Additional Contact Channels */}
          <Text style={styles.sectionHeader}>Direct Contact</Text>
          <View style={styles.cardGroup}>
            <TouchableOpacity style={styles.channelRow} activeOpacity={0.7}>
              <View style={styles.channelLeft}>
                <View style={styles.channelIcon}>
                  <Feather name="mail" size={18} color={BrandColors.primary} />
                </View>
                <View>
                  <Text style={styles.channelTitle}>Email Support</Text>
                  <Text style={styles.channelSub}>support@avex-shop.com</Text>
                </View>
              </View>
              <Feather name="chevron-right" size={18} color="#9CA3AF" />
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.channelRow} activeOpacity={0.7}>
              <View style={styles.channelLeft}>
                <View style={styles.channelIcon}>
                  <Feather name="phone-call" size={18} color={BrandColors.primary} />
                </View>
                <View>
                  <Text style={styles.channelTitle}>Customer Helpline</Text>
                  <Text style={styles.channelSub}>+1 (800) 555-AVEX (Toll Free)</Text>
                </View>
              </View>
              <Feather name="chevron-right" size={18} color="#9CA3AF" />
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121214',
  },
  headerSafeArea: {
    backgroundColor: '#121214',
    paddingBottom: Spacing.medium,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.regular,
    paddingTop: Spacing.small,
  },
  headerCircleBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1F1F24',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: BrandColors.white,
    letterSpacing: -0.2,
  },
  headerSpacer: {
    width: 40,
  },
  sheetContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    overflow: 'hidden',
  },
  scrollContent: {
    paddingHorizontal: Spacing.regular,
    paddingTop: Spacing.large,
    paddingBottom: Platform.select({ ios: 40, android: 50 }),
    gap: Spacing.small,
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: BrandColors.cardGray,
    borderRadius: 20,
    padding: Spacing.regular,
    marginBottom: Spacing.small,
  },
  contactLeft: {
    flex: 1,
    paddingRight: 10,
  },
  contactHeading: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1A1A1A',
  },
  contactSub: {
    fontSize: 12,
    color: '#767676',
    marginTop: 2,
  },
  chatButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: BrandColors.primary,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 18,
  },
  chatButtonText: {
    fontSize: 13,
    fontWeight: '800',
    color: BrandColors.white,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BrandColors.cardGray,
    borderRadius: 18,
    height: 48,
    paddingHorizontal: Spacing.regular,
    gap: 10,
    marginBottom: Spacing.small,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#1A1A1A',
    fontWeight: '600',
  },
  sectionHeader: {
    fontSize: 13,
    fontWeight: '700',
    color: '#9CA3AF',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginTop: Spacing.small,
    marginBottom: 4,
    paddingLeft: 4,
  },
  cardGroup: {
    backgroundColor: BrandColors.cardGray,
    borderRadius: 20,
    paddingHorizontal: Spacing.regular,
    overflow: 'hidden',
  },
  faqRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
  },
  faqQuestion: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A1A1A',
    flex: 1,
    paddingRight: 10,
  },
  faqAnswerContainer: {
    paddingBottom: 14,
    paddingRight: 10,
  },
  faqAnswer: {
    fontSize: 13,
    color: '#767676',
    lineHeight: 18,
  },
  channelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
  },
  channelLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  channelIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFF2EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  channelTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  channelSub: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 2,
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: '#EDEDF0',
  },
});