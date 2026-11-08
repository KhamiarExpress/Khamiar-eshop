import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  Modal,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, Ionicons } from '@expo/vector-icons';
import { BrandColors, BorderRadius, Spacing, Shadows } from '@/constants/theme';
import { PRODUCTS, Product } from '@/data/mockData';
import { getProductReviews } from '@/data/mockReviews';
import { EmptyState } from '@/components/EmptyState';

export default function ProductReviewsScreen() {
  const router = useRouter();
  const { productId } = useLocalSearchParams<{ productId: string }>();

  const product: Product =
    PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];

  const allReviews = getProductReviews(product.id);
  const [filter, setFilter] = useState<'all' | 'photos' | '5' | '4' | '3'>('all');
  const [helpfulVoted, setHelpfulVoted] = useState<Record<string, boolean>>({});
  const [previewPhoto, setPreviewPhoto] = useState<string | null>(null);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace(`/product/${product.id}`);
    }
  };

  const handleToggleHelpful = (id: string) => {
    setHelpfulVoted((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const filteredReviews = allReviews.filter((rev) => {
    if (filter === 'photos') return !!rev.photos && rev.photos.length > 0;
    if (filter === '5') return rev.rating === 5;
    if (filter === '4') return rev.rating === 4;
    if (filter === '3') return rev.rating <= 3;
    return true;
  });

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

        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Reviews & Ratings</Text>
          <Text style={styles.headerSubtitle} numberOfLines={1}>
            {product.name}
          </Text>
        </View>

        <View style={{ width: 44 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Rating Overview Card */}
        <View style={styles.scoreCard}>
          <View style={styles.scoreLeft}>
            <Text style={styles.bigRatingText}>{product.rating.toFixed(1)}</Text>
            <View style={styles.starsRow}>
              {[1, 2, 3, 4, 5].map((s) => (
                <Ionicons
                  key={s}
                  name={s <= Math.round(product.rating) ? 'star' : 'star-outline'}
                  size={16}
                  color="#FFB800"
                />
              ))}
            </View>
            <Text style={styles.totalRatingsText}>
              {product.reviewsCount} verified ratings
            </Text>
          </View>

          <View style={styles.scoreDivider} />

          {/* Rating Distribution Bars */}
          <View style={styles.distributionCol}>
            {[
              { star: '5★', pct: 78 },
              { star: '4★', pct: 16 },
              { star: '3★', pct: 4 },
              { star: '2★', pct: 1 },
              { star: '1★', pct: 1 },
            ].map((item) => (
              <View key={item.star} style={styles.distRow}>
                <Text style={styles.distLabel}>{item.star}</Text>
                <View style={styles.distTrack}>
                  <View style={[styles.distFill, { width: `${item.pct}%` }]} />
                </View>
                <Text style={styles.distPctText}>{item.pct}%</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Filter Pills */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtersScroll}>
          <TouchableOpacity
            style={[styles.filterChip, filter === 'all' && styles.filterChipActive]}
            onPress={() => setFilter('all')}>
            <Text
              style={[
                styles.filterChipText,
                filter === 'all' && styles.filterChipTextActive,
              ]}>
              All ({allReviews.length})
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.filterChip, filter === 'photos' && styles.filterChipActive]}
            onPress={() => setFilter('photos')}>
            <Feather
              name="image"
              size={13}
              color={filter === 'photos' ? BrandColors.white : BrandColors.secondaryText}
            />
            <Text
              style={[
                styles.filterChipText,
                filter === 'photos' && styles.filterChipTextActive,
              ]}>
              With Photos
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.filterChip, filter === '5' && styles.filterChipActive]}
            onPress={() => setFilter('5')}>
            <Text
              style={[
                styles.filterChipText,
                filter === '5' && styles.filterChipTextActive,
              ]}>
              5 Stars
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.filterChip, filter === '4' && styles.filterChipActive]}
            onPress={() => setFilter('4')}>
            <Text
              style={[
                styles.filterChipText,
                filter === '4' && styles.filterChipTextActive,
              ]}>
              4 Stars
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.filterChip, filter === '3' && styles.filterChipActive]}
            onPress={() => setFilter('3')}>
            <Text
              style={[
                styles.filterChipText,
                filter === '3' && styles.filterChipTextActive,
              ]}>
              3 Stars & Below
            </Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Reviews List */}
        {filteredReviews.length === 0 ? (
          <EmptyState
            icon="message-circle"
            title="No Reviews Found"
            subtitle="Be the first to share your experience with this item!"
            actionText="Write a Review"
            onAction={() =>
              router.push({
                pathname: '/reviews/write',
                params: { productId: product.id },
              })
            }
            containerStyle={{ marginTop: 20 }}
          />
        ) : (
          <View style={styles.reviewsList}>
            {filteredReviews.map((rev) => {
              const hasVoted = helpfulVoted[rev.id];
              const displayHelpful = rev.helpfulCount + (hasVoted ? 1 : 0);

              return (
                <View key={rev.id} style={styles.reviewCard}>
                  {/* Top user row */}
                  <View style={styles.userRow}>
                    <View style={styles.userLeft}>
                      {rev.userAvatar ? (
                        <Image source={{ uri: rev.userAvatar }} style={styles.avatarImg} />
                      ) : (
                        <View style={styles.avatarPlaceholder}>
                          <Text style={styles.avatarInitials}>
                            {rev.userName.slice(0, 2).toUpperCase()}
                          </Text>
                        </View>
                      )}
                      <View>
                        <Text style={styles.userName}>{rev.userName}</Text>
                        {rev.isVerified && (
                          <View style={styles.verifiedRow}>
                            <Ionicons name="checkmark-circle" size={13} color="#10B981" />
                            <Text style={styles.verifiedText}>Verified Purchase</Text>
                          </View>
                        )}
                      </View>
                    </View>

                    <Text style={styles.reviewDate}>{rev.date}</Text>
                  </View>

                  {/* Rating stars & Variant */}
                  <View style={styles.ratingVariantRow}>
                    <View style={styles.miniStarsRow}>
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Ionicons
                          key={s}
                          name={s <= rev.rating ? 'star' : 'star-outline'}
                          size={14}
                          color="#FFB800"
                        />
                      ))}
                    </View>
                    <Text style={styles.variantText}>{rev.variant}</Text>
                  </View>

                  {/* Tags */}
                  {rev.tags && rev.tags.length > 0 && (
                    <View style={styles.tagsContainer}>
                      {rev.tags.map((tag) => (
                        <View key={tag} style={styles.tagBadge}>
                          <Text style={styles.tagBadgeText}>{tag}</Text>
                        </View>
                      ))}
                    </View>
                  )}

                  {/* Comment */}
                  <Text style={styles.commentText}>{rev.comment}</Text>

                  {/* Photos Grid */}
                  {rev.photos && rev.photos.length > 0 && (
                    <View style={styles.photosGrid}>
                      {rev.photos.map((photo, pIdx) => (
                        <TouchableOpacity
                          key={pIdx}
                          onPress={() => setPreviewPhoto(photo)}
                          activeOpacity={0.85}>
                          <Image
                            source={{ uri: photo }}
                            style={styles.reviewThumbnail}
                            resizeMode="cover"
                          />
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}

                  {/* Helpful Button */}
                  <View style={styles.helpfulRow}>
                    <TouchableOpacity
                      style={[styles.helpfulBtn, hasVoted && styles.helpfulBtnActive]}
                      onPress={() => handleToggleHelpful(rev.id)}
                      activeOpacity={0.75}>
                      <Feather
                        name="thumbs-up"
                        size={13}
                        color={hasVoted ? BrandColors.primary : BrandColors.secondaryText}
                      />
                      <Text
                        style={[
                          styles.helpfulText,
                          hasVoted && styles.helpfulTextActive,
                        ]}>
                        Helpful ({displayHelpful})
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>

      {/* Floating Bottom Sticky Bar */}
      <View style={styles.bottomBar}>
        <View style={styles.rewardPill}>
          <Feather name="gift" size={13} color="#FFB800" />
          <Text style={styles.rewardPillText}>+50 VIP Points for reviewing</Text>
        </View>

        <TouchableOpacity
          style={styles.writeButton}
          onPress={() =>
            router.push({
              pathname: '/reviews/write',
              params: { productId: product.id },
            })
          }
          activeOpacity={0.88}>
          <Feather name="edit-3" size={16} color={BrandColors.white} />
          <Text style={styles.writeButtonText}>Write a Review</Text>
        </TouchableOpacity>
      </View>

      {/* Photo Preview Modal */}
      <Modal
        visible={!!previewPhoto}
        transparent
        animationType="fade"
        onRequestClose={() => setPreviewPhoto(null)}>
        <View style={styles.previewOverlay}>
          <TouchableOpacity
            style={styles.closePreviewBtn}
            onPress={() => setPreviewPhoto(null)}>
            <Feather name="x" size={24} color={BrandColors.white} />
          </TouchableOpacity>
          {previewPhoto && (
            <Image
              source={{ uri: previewPhoto }}
              style={styles.fullPreviewImg}
              resizeMode="contain"
            />
          )}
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
  headerTitleContainer: {
    alignItems: 'center',
    flex: 1,
    paddingHorizontal: 8,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  headerSubtitle: {
    fontSize: 12,
    color: BrandColors.secondaryText,
    marginTop: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.regular,
    paddingVertical: Spacing.medium,
    paddingBottom: Spacing.extraLarge * 4,
  },
  scoreCard: {
    flexDirection: 'row',
    backgroundColor: BrandColors.cardGray,
    borderRadius: BorderRadius.xl,
    padding: Spacing.large,
    borderWidth: 1,
    borderColor: '#ECECEC',
    alignItems: 'center',
    marginBottom: Spacing.medium,
  },
  scoreLeft: {
    alignItems: 'center',
    paddingRight: Spacing.medium,
  },
  bigRatingText: {
    fontSize: 38,
    fontWeight: '900',
    color: BrandColors.heading,
    letterSpacing: -1,
  },
  starsRow: {
    flexDirection: 'row',
    gap: 2,
    marginVertical: 4,
  },
  totalRatingsText: {
    fontSize: 11,
    color: BrandColors.secondaryText,
    fontWeight: '600',
  },
  scoreDivider: {
    width: 1,
    height: 70,
    backgroundColor: '#E5E5EA',
    marginHorizontal: Spacing.medium,
  },
  distributionCol: {
    flex: 1,
    gap: 4,
  },
  distRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  distLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: BrandColors.heading,
    width: 20,
  },
  distTrack: {
    flex: 1,
    height: 6,
    backgroundColor: '#E5E5EA',
    borderRadius: 3,
    overflow: 'hidden',
  },
  distFill: {
    height: '100%',
    backgroundColor: '#FFB800',
    borderRadius: 3,
  },
  distPctText: {
    fontSize: 10,
    color: BrandColors.secondaryText,
    fontWeight: '600',
    width: 26,
    textAlign: 'right',
  },
  filtersScroll: {
    gap: 8,
    paddingVertical: Spacing.small,
    marginBottom: Spacing.medium,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: BorderRadius.full,
    backgroundColor: BrandColors.cardGray,
    borderWidth: 1,
    borderColor: '#ECECEC',
  },
  filterChipActive: {
    backgroundColor: BrandColors.heading,
    borderColor: BrandColors.heading,
  },
  filterChipText: {
    fontSize: 12,
    fontWeight: '700',
    color: BrandColors.secondaryText,
  },
  filterChipTextActive: {
    color: BrandColors.white,
  },
  reviewsList: {
    gap: Spacing.medium,
  },
  reviewCard: {
    backgroundColor: BrandColors.cardGray,
    borderRadius: BorderRadius.xl,
    padding: Spacing.medium,
    borderWidth: 1,
    borderColor: '#ECECEC',
  },
  userRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  userLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatarImg: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  avatarPlaceholder: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFF2EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarInitials: {
    fontSize: 13,
    fontWeight: '700',
    color: BrandColors.primary,
  },
  userName: {
    fontSize: 14,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  verifiedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 1,
  },
  verifiedText: {
    fontSize: 11,
    color: '#10B981',
    fontWeight: '600',
  },
  reviewDate: {
    fontSize: 11,
    color: '#9E9EA7',
  },
  ratingVariantRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  miniStarsRow: {
    flexDirection: 'row',
    gap: 2,
  },
  variantText: {
    fontSize: 11,
    color: BrandColors.secondaryText,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 8,
  },
  tagBadge: {
    backgroundColor: '#FFF2EB',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: BorderRadius.xs,
  },
  tagBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: BrandColors.primary,
  },
  commentText: {
    fontSize: 13,
    color: BrandColors.heading,
    lineHeight: 19,
    marginTop: 8,
  },
  photosGrid: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
  },
  reviewThumbnail: {
    width: 70,
    height: 70,
    borderRadius: BorderRadius.sm,
    backgroundColor: '#EAEAEF',
  },
  helpfulRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 10,
  },
  helpfulBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
    backgroundColor: BrandColors.white,
    borderWidth: 1,
    borderColor: '#ECECEC',
  },
  helpfulBtnActive: {
    borderColor: BrandColors.primary,
    backgroundColor: '#FFF2EB',
  },
  helpfulText: {
    fontSize: 11,
    fontWeight: '600',
    color: BrandColors.secondaryText,
  },
  helpfulTextActive: {
    color: BrandColors.primary,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: BrandColors.white,
    paddingHorizontal: Spacing.regular,
    paddingTop: 10,
    paddingBottom: Spacing.large,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    ...Shadows.card,
  },
  rewardPill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginBottom: 8,
  },
  rewardPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#B45309',
  },
  writeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: BrandColors.primary,
    paddingVertical: 14,
    borderRadius: BorderRadius.full,
    ...Shadows.primaryBtn,
  },
  writeButtonText: {
    color: BrandColors.white,
    fontSize: 15,
    fontWeight: '700',
  },
  previewOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.92)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closePreviewBtn: {
    position: 'absolute',
    top: 50,
    right: 20,
    padding: 10,
    zIndex: 10,
  },
  fullPreviewImg: {
    width: '90%',
    height: '75%',
  },
});
