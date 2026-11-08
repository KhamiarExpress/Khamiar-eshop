import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
  Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { BrandColors, BorderRadius, Spacing, Shadows } from '@/constants/theme';
import { PRODUCTS, Product } from '@/data/mockData';
import { addProductReview } from '@/data/mockReviews';
import { useShop } from '@/context/ShopContext';

const QUICK_TAGS = [
  'Fast Delivery',
  'True to Size',
  'Premium Quality',
  'Value for Money',
  'Great Packaging',
  'Highly Recommended',
];

const RATING_LABELS: Record<number, string> = {
  1: '😞 Poor - Needs Improvement',
  2: '😐 Fair - Could Be Better',
  3: '🙂 Good - Met Expectations',
  4: '😊 Very Good - Highly Satisfied',
  5: '🤩 Outstanding - Exceeded Expectations!',
};

export default function WriteReviewScreen() {
  const router = useRouter();
  const { productId } = useLocalSearchParams<{ productId: string }>();
  const { user } = useShop();

  const product: Product =
    PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>(['Fast Delivery', 'Premium Quality']);
  const [photos, setPhotos] = useState<string[]>([]);
  const [recommend, setRecommend] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace(`/product/${product.id}`);
    }
  };

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags((prev) => prev.filter((t) => t !== tag));
    } else {
      setSelectedTags((prev) => [...prev, tag]);
    }
  };

  const handlePickPhoto = async () => {
    if (photos.length >= 4) {
      Alert.alert('Limit Reached', 'You can upload up to 4 photos per review.');
      return;
    }

    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Denied', 'Please enable photo gallery access to upload photos.');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setPhotos((prev) => [...prev, result.assets[0].uri]);
      }
    } catch {
      Alert.alert('Error', 'Unable to pick photo. Please try again.');
    }
  };

  const handleRemovePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    if (!comment.trim()) {
      Alert.alert('Review Required', 'Please share a few words about your experience with this item.');
      return;
    }

    setIsSubmitting(true);

    addProductReview({
      productId: product.id,
      userName: user?.name || 'Avex Customer',
      userAvatar: user?.avatar,
      rating,
      isVerified: true,
      variant: 'Verified Avex Purchase',
      comment: comment.trim(),
      tags: selectedTags,
      photos: photos.length > 0 ? photos : undefined,
    });

    setTimeout(() => {
      setIsSubmitting(false);
      Alert.alert(
        'Review Submitted! 🎉',
        'Thank you for your feedback! You have earned +50 VIP points.',
        [
          {
            text: 'View Reviews',
            onPress: () => router.back(),
          },
        ]
      );
    }, 600);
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

        <Text style={styles.headerTitle}>Write a Review</Text>

        <View style={{ width: 44 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        {/* Product Mini Preview */}
        <View style={styles.productBanner}>
          <Image
            source={{ uri: product.image }}
            style={styles.productThumb}
            resizeMode="cover"
          />
          <View style={styles.productInfo}>
            <Text style={styles.productName} numberOfLines={1}>
              {product.name}
            </Text>
            <Text style={styles.productCategory}>{product.category}</Text>
          </View>
        </View>

        {/* Rating Section */}
        <View style={styles.cardSection}>
          <Text style={styles.sectionLabel}>Overall Rating</Text>
          <View style={styles.starsSelectorRow}>
            {[1, 2, 3, 4, 5].map((star) => (
              <TouchableOpacity
                key={star}
                onPress={() => setRating(star)}
                activeOpacity={0.7}
                style={styles.starTouch}>
                <Ionicons
                  name={star <= rating ? 'star' : 'star-outline'}
                  size={36}
                  color="#FFB800"
                />
              </TouchableOpacity>
            ))}
          </View>
          <Text style={styles.ratingDescriptor}>{RATING_LABELS[rating]}</Text>
        </View>

        {/* Quick Tags Section */}
        <View style={styles.cardSection}>
          <Text style={styles.sectionLabel}>What did you like most?</Text>
          <View style={styles.tagsContainer}>
            {QUICK_TAGS.map((tag) => {
              const isSelected = selectedTags.includes(tag);
              return (
                <TouchableOpacity
                  key={tag}
                  style={[styles.tagChip, isSelected && styles.tagChipActive]}
                  onPress={() => toggleTag(tag)}
                  activeOpacity={0.8}>
                  {isSelected && (
                    <Ionicons
                      name="checkmark"
                      size={14}
                      color={BrandColors.white}
                      style={{ marginRight: 4 }}
                    />
                  )}
                  <Text
                    style={[
                      styles.tagChipText,
                      isSelected && styles.tagChipTextActive,
                    ]}>
                    {tag}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Written Review Input */}
        <View style={styles.cardSection}>
          <Text style={styles.sectionLabel}>Your Detailed Review</Text>
          <View style={styles.textInputWrapper}>
            <TextInput
              style={styles.textInput}
              placeholder="What made you love this product? How was the fit, material quality, or sound performance?"
              placeholderTextColor="#9E9EA7"
              multiline
              textAlignVertical="top"
              value={comment}
              onChangeText={setComment}
              maxLength={500}
            />
            <Text style={styles.charCount}>{comment.length}/500</Text>
          </View>
        </View>

        {/* Photos Upload Section */}
        <View style={styles.cardSection}>
          <View style={styles.photoHeader}>
            <Text style={styles.sectionLabel}>Add Photos ({photos.length}/4)</Text>
            <Text style={styles.photoOptional}>Optional</Text>
          </View>

          <View style={styles.photosRow}>
            {photos.map((photoUri, index) => (
              <View key={index} style={styles.photoThumbWrapper}>
                <Image source={{ uri: photoUri }} style={styles.photoThumb} />
                <TouchableOpacity
                  style={styles.removePhotoBtn}
                  onPress={() => handleRemovePhoto(index)}>
                  <Feather name="x" size={12} color={BrandColors.white} />
                </TouchableOpacity>
              </View>
            ))}

            {photos.length < 4 && (
              <TouchableOpacity
                style={styles.addPhotoBtn}
                onPress={handlePickPhoto}
                activeOpacity={0.8}>
                <Feather name="camera" size={20} color={BrandColors.primary} />
                <Text style={styles.addPhotoText}>Upload</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Would Recommend Toggle */}
        <View style={styles.recommendRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.recommendTitle}>Recommend this product?</Text>
            <Text style={styles.recommendSubtitle}>Help other Avex buyers choose</Text>
          </View>

          <View style={styles.recommendButtons}>
            <TouchableOpacity
              style={[
                styles.recBtn,
                recommend === true && styles.recBtnActive,
              ]}
              onPress={() => setRecommend(true)}>
              <Feather
                name="thumbs-up"
                size={14}
                color={recommend === true ? BrandColors.white : BrandColors.heading}
              />
              <Text
                style={[
                  styles.recBtnText,
                  recommend === true && styles.recBtnTextActive,
                ]}>
                Yes
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.recBtn,
                recommend === false && styles.recBtnActive,
              ]}
              onPress={() => setRecommend(false)}>
              <Feather
                name="thumbs-down"
                size={14}
                color={recommend === false ? BrandColors.white : BrandColors.heading}
              />
              <Text
                style={[
                  styles.recBtnText,
                  recommend === false && styles.recBtnTextActive,
                ]}>
                No
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* VIP Points Banner */}
        <View style={styles.vipBanner}>
          <Ionicons name="sparkles" size={18} color="#D97706" />
          <Text style={styles.vipBannerText}>
            You will earn <Text style={{ fontWeight: '800' }}>+50 VIP Points</Text> instantly
            when you submit this verified review.
          </Text>
        </View>

        {/* Submit Button */}
        <TouchableOpacity
          style={[styles.submitButton, isSubmitting && styles.submitButtonDisabled]}
          onPress={handleSubmit}
          disabled={isSubmitting}
          activeOpacity={0.88}>
          <Text style={styles.submitButtonText}>
            {isSubmitting ? 'Submitting...' : 'Submit Review'}
          </Text>
        </TouchableOpacity>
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
  scrollContent: {
    paddingHorizontal: Spacing.regular,
    paddingVertical: Spacing.medium,
    paddingBottom: Spacing.extraLarge * 2,
    gap: Spacing.medium,
  },
  productBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: BrandColors.cardGray,
    borderRadius: BorderRadius.xl,
    padding: Spacing.medium,
    borderWidth: 1,
    borderColor: '#ECECEC',
  },
  productThumb: {
    width: 50,
    height: 50,
    borderRadius: BorderRadius.md,
    backgroundColor: '#EAEAEF',
  },
  productInfo: {
    flex: 1,
    marginLeft: Spacing.medium,
  },
  productName: {
    fontSize: 14,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  productCategory: {
    fontSize: 12,
    color: BrandColors.secondaryText,
    marginTop: 2,
    textTransform: 'uppercase',
  },
  cardSection: {
    backgroundColor: BrandColors.cardGray,
    borderRadius: BorderRadius.xl,
    padding: Spacing.medium,
    borderWidth: 1,
    borderColor: '#ECECEC',
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: BrandColors.heading,
    marginBottom: 8,
  },
  starsSelectorRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    paddingVertical: 8,
  },
  starTouch: {
    padding: 4,
  },
  ratingDescriptor: {
    textAlign: 'center',
    fontSize: 13,
    fontWeight: '700',
    color: BrandColors.primary,
    marginTop: 4,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 4,
  },
  tagChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: BorderRadius.full,
    backgroundColor: BrandColors.white,
    borderWidth: 1,
    borderColor: '#ECECEC',
  },
  tagChipActive: {
    backgroundColor: BrandColors.primary,
    borderColor: BrandColors.primary,
  },
  tagChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: BrandColors.heading,
  },
  tagChipTextActive: {
    color: BrandColors.white,
  },
  textInputWrapper: {
    backgroundColor: BrandColors.white,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: '#ECECEC',
    padding: 12,
    marginTop: 4,
  },
  textInput: {
    height: 110,
    fontSize: 13,
    color: BrandColors.heading,
    lineHeight: 18,
  },
  charCount: {
    textAlign: 'right',
    fontSize: 11,
    color: '#9E9EA7',
    marginTop: 4,
  },
  photoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  photoOptional: {
    fontSize: 11,
    color: BrandColors.secondaryText,
  },
  photosRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 8,
  },
  photoThumbWrapper: {
    position: 'relative',
    width: 65,
    height: 65,
    borderRadius: BorderRadius.md,
    overflow: 'hidden',
  },
  photoThumb: {
    width: '100%',
    height: '100%',
  },
  removePhotoBtn: {
    position: 'absolute',
    top: 4,
    right: 4,
    backgroundColor: 'rgba(0,0,0,0.6)',
    width: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addPhotoBtn: {
    width: 65,
    height: 65,
    borderRadius: BorderRadius.md,
    borderWidth: 1.5,
    borderColor: BrandColors.primary,
    borderStyle: 'dashed',
    backgroundColor: '#FFF2EB',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 2,
  },
  addPhotoText: {
    fontSize: 10,
    fontWeight: '700',
    color: BrandColors.primary,
  },
  recommendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: BrandColors.cardGray,
    borderRadius: BorderRadius.xl,
    padding: Spacing.medium,
    borderWidth: 1,
    borderColor: '#ECECEC',
  },
  recommendTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  recommendSubtitle: {
    fontSize: 12,
    color: BrandColors.secondaryText,
    marginTop: 2,
  },
  recommendButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  recBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: BorderRadius.full,
    backgroundColor: BrandColors.white,
    borderWidth: 1,
    borderColor: '#ECECEC',
  },
  recBtnActive: {
    backgroundColor: BrandColors.primary,
    borderColor: BrandColors.primary,
  },
  recBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: BrandColors.heading,
  },
  recBtnTextActive: {
    color: BrandColors.white,
  },
  vipBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#FEF3C7',
    padding: Spacing.medium,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: '#FDE68A',
  },
  vipBannerText: {
    flex: 1,
    fontSize: 12,
    color: '#92400E',
    lineHeight: 17,
  },
  submitButton: {
    backgroundColor: BrandColors.primary,
    paddingVertical: 15,
    borderRadius: BorderRadius.full,
    alignItems: 'center',
    marginTop: 6,
    ...Shadows.primaryBtn,
  },
  submitButtonDisabled: {
    opacity: 0.7,
  },
  submitButtonText: {
    color: BrandColors.white,
    fontSize: 15,
    fontWeight: '700',
  },
});
