import React from 'react';
import { Image, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/tokens';
import { AMENITY_ITEMS, DEFAULT_PHOTOS, HIGHLIGHT_ITEMS } from './wizard-constants';
import { WizardStepVideo } from './WizardStepVideo';

interface WizardStepsPhase2Props {
  step: number;
  category: string;
  amenities: string[];
  onToggleAmenity: (id: string) => void;
  photos: string[];
  setPhotos: (photos: string[]) => void;
  title: string;
  setTitle: (val: string) => void;
  highlights: string[];
  onToggleHighlight: (id: string) => void;
  description: string;
  setDescription: (val: string) => void;
  seoKeywords?: string[];
  setSeoKeywords?: (val: string[]) => void;
  onVideoReady?: () => void;
}

export const WizardStepsPhase2: React.FC<WizardStepsPhase2Props> = ({
  step,
  category,
  amenities,
  onToggleAmenity,
  photos,
  setPhotos,
  title,
  setTitle,
  highlights,
  onToggleHighlight,
  description,
  setDescription,
  seoKeywords = [],
  setSeoKeywords,
  onVideoReady,
}) => {
  return (
    <>
      {/* STEP 8: OVERVIEW - MAKE YOUR PLACE STAND OUT */}
      {step === 8 && (
        <View style={{ paddingTop: 12 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: '#171717' }}>Step 2</Text>
          <Text style={{ fontSize: 30, fontWeight: '700', color: '#171717', marginTop: 8, lineHeight: 36 }}>
            Make your place stand out
          </Text>
          <Text style={{ fontSize: 15, color: '#525252', marginTop: 12, lineHeight: 23 }}>
            In this step, you&apos;ll add some of the amenities your place offers, plus 5 or more photos. Then you&apos;ll create a title and description.
          </Text>
          <WizardStepVideo phase={2} onReady={onVideoReady} />
        </View>
      )}

      {/* STEP 9: AMENITIES (All 15 Web Amenities) */}
      {step === 9 && (
        <View>
          <Text style={{ fontSize: 24, fontWeight: '700', color: COLORS.textPrimary }}>
            Tell guests what your place has to offer
          </Text>
          <Text style={{ fontSize: 14, color: '#717171', marginTop: 6, marginBottom: 18 }}>
            Select all amenities available at your stay
          </Text>

          <View style={{ gap: 10 }}>
            {AMENITY_ITEMS.map((item) => {
              const selected = amenities.includes(item.id);
              return (
                <TouchableOpacity
                  key={item.id}
                  onPress={() => onToggleAmenity(item.id)}
                  style={{
                    paddingHorizontal: 18,
                    paddingVertical: 16,
                    borderRadius: 16,
                    borderWidth: selected ? 2 : 1,
                    borderColor: selected ? '#171717' : '#E5E5E5',
                    backgroundColor: selected ? '#FAFAFA' : '#FFFFFF',
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <Text style={{ fontSize: 15, fontWeight: '600', color: COLORS.textPrimary }}>
                    {item.label}
                  </Text>
                  {selected && <Ionicons name="checkmark" size={18} color={COLORS.textPrimary} />}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      )}

      {/* STEP 10: PHOTOS GALLERY */}
      {step === 10 && (
        <View>
          <Text style={{ fontSize: 24, fontWeight: '700', color: COLORS.textPrimary }}>
            Add some photos of your {category.toLowerCase()}
          </Text>
          <Text style={{ fontSize: 14, color: '#717171', marginTop: 6, marginBottom: 18 }}>
            You&apos;ll need at least 5 photos to get started. ({photos.length} added)
          </Text>

          {photos[0] && (
            <View style={{ borderRadius: 20, overflow: 'hidden', borderWidth: 2, borderColor: '#171717', marginBottom: 12, position: 'relative' }}>
              <Image source={{ uri: photos[0] }} style={{ width: '100%', height: 190 }} />
              <View style={{ position: 'absolute', top: 12, left: 12, backgroundColor: '#FFFFFF', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 }}>
                <Text style={{ fontSize: 11, fontWeight: '700', color: COLORS.textPrimary }}>Cover Photo</Text>
              </View>
              <TouchableOpacity
                onPress={() => setPhotos(photos.slice(1))}
                style={{ position: 'absolute', top: 12, right: 12, width: 32, height: 32, borderRadius: 16, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center' }}
              >
                <Ionicons name="trash-outline" size={16} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          )}

          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
            {photos.slice(1).map((url, idx) => (
              <View key={idx} style={{ width: '48%', height: 110, borderRadius: 14, overflow: 'hidden', position: 'relative' }}>
                <Image source={{ uri: url }} style={{ width: '100%', height: '100%' }} />
                <TouchableOpacity
                  onPress={() => setPhotos(photos.filter((_, i) => i !== idx + 1))}
                  style={{ position: 'absolute', top: 6, right: 6, width: 26, height: 26, borderRadius: 13, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center' }}
                >
                  <Ionicons name="trash-outline" size={13} color="#FFFFFF" />
                </TouchableOpacity>
              </View>
            ))}
            <TouchableOpacity
              onPress={() => setPhotos([...photos, DEFAULT_PHOTOS[photos.length % DEFAULT_PHOTOS.length]])}
              style={{
                width: '48%',
                height: 110,
                borderRadius: 14,
                borderWidth: 2,
                borderStyle: 'dashed',
                borderColor: '#D4D4D4',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Ionicons name="add" size={24} color="#717171" />
              <Text style={{ fontSize: 12, fontWeight: '600', color: '#717171', marginTop: 4 }}>Add more</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* STEP 11: TITLE */}
      {step === 11 && (
        <View>
          <Text style={{ fontSize: 24, fontWeight: '700', color: COLORS.textPrimary }}>
            Now, let&apos;s give your {category.toLowerCase()} a title
          </Text>
          <Text style={{ fontSize: 14, color: '#717171', marginTop: 6, marginBottom: 18 }}>
            Short titles work best. Have fun with it – you can always change it later.
          </Text>

          <TextInput
            style={{
              borderWidth: 1,
              borderColor: '#D4D4D4',
              borderRadius: 16,
              padding: 16,
              minHeight: 120,
              textAlignVertical: 'top',
              fontSize: 16,
              color: COLORS.textPrimary,
            }}
            multiline
            maxLength={50}
            value={title}
            onChangeText={setTitle}
            placeholder="e.g. Lakeside Heritage Villa with Private Pool"
            placeholderTextColor={COLORS.textMuted}
          />
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
            <Text style={{ fontSize: 12, color: '#717171' }}>Catchy and clear (min 5 chars)</Text>
            <Text style={{ fontSize: 12, color: '#717171' }}>{title.length}/50</Text>
          </View>
        </View>
      )}

      {/* STEP 12: HIGHLIGHTS (12 Web Highlights, Max 2) */}
      {step === 12 && (
        <View>
          <Text style={{ fontSize: 24, fontWeight: '700', color: COLORS.textPrimary }}>
            Next, let&apos;s describe your {category.toLowerCase()}
          </Text>
          <Text style={{ fontSize: 14, color: '#717171', marginTop: 6, marginBottom: 18 }}>
            Choose up to 2 highlights. We&apos;ll use these to get your description started.
          </Text>

          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
            {HIGHLIGHT_ITEMS.map((h) => {
              const selected = highlights.includes(h.id);
              return (
                <TouchableOpacity
                  key={h.id}
                  onPress={() => onToggleHighlight(h.id)}
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 8,
                    paddingHorizontal: 16,
                    paddingVertical: 11,
                    borderRadius: 999,
                    borderWidth: selected ? 2 : 1,
                    borderColor: selected ? '#171717' : '#D4D4D4',
                    backgroundColor: selected ? '#F5F5F5' : '#FFFFFF',
                  }}
                >
                  <Ionicons name={h.icon} size={18} color={COLORS.textPrimary} />
                  <Text style={{ fontSize: 14, fontWeight: selected ? '700' : '500', color: COLORS.textPrimary }}>
                    {h.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
          <Text style={{ fontSize: 12, color: '#717171', marginTop: 14 }}>
            Selected: {highlights.length}/2
          </Text>
        </View>
      )}

      {/* STEP 13: DESCRIPTION */}
      {step === 13 && (
        <View>
          <Text style={{ fontSize: 24, fontWeight: '700', color: COLORS.textPrimary }}>
            Create your description
          </Text>
          <Text style={{ fontSize: 14, color: '#717171', marginTop: 6, marginBottom: 18 }}>
            Share what makes your place special.
          </Text>

          <TextInput
            style={{
              borderWidth: 1,
              borderColor: '#D4D4D4',
              borderRadius: 16,
              padding: 16,
              minHeight: 180,
              textAlignVertical: 'top',
              fontSize: 15,
              color: COLORS.textPrimary,
            }}
            multiline
            maxLength={500}
            value={description}
            onChangeText={setDescription}
            placeholder="Reconnect with nature at this unforgettable escape."
            placeholderTextColor={COLORS.textMuted}
          />
          <Text style={{ fontSize: 12, color: '#717171', marginTop: 8 }}>
            {description.length}/500 (min 10 chars)
          </Text>

          {setSeoKeywords && (
            <View style={{ marginTop: 20 }}>
              <Text style={{ fontSize: 14, fontWeight: '600', color: COLORS.textPrimary }}>
                SEO Keywords (Required, min 1, max 10)
              </Text>
              <Text style={{ fontSize: 12, color: '#717171', marginTop: 4, marginBottom: 10 }}>
                Add keywords so guests can discover your place when searching.
              </Text>
              <TextInput
                style={{
                  borderWidth: 1,
                  borderColor: '#D4D4D4',
                  borderRadius: 12,
                  paddingHorizontal: 14,
                  paddingVertical: 10,
                  fontSize: 14,
                  color: COLORS.textPrimary,
                }}
                editable={seoKeywords.length < 10}
                placeholder="e.g. beachfront, pool, mountain view (press Enter)"
                placeholderTextColor={COLORS.textMuted}
                onSubmitEditing={(e) => {
                  const val = e.nativeEvent.text.trim();
                  if (val && seoKeywords.length < 10 && !seoKeywords.some((k) => k.toLowerCase() === val.toLowerCase())) {
                    setSeoKeywords([...seoKeywords, val]);
                  }
                }}
              />
              {seoKeywords.length > 0 && (
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
                  {seoKeywords.map((kw) => (
                    <TouchableOpacity
                      key={kw}
                      onPress={() => setSeoKeywords(seoKeywords.filter((item) => item !== kw))}
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        backgroundColor: '#F3F4F6',
                        paddingHorizontal: 12,
                        paddingVertical: 6,
                        borderRadius: 999,
                        borderWidth: 1,
                        borderColor: '#E5E7EB',
                      }}
                    >
                      <Text style={{ fontSize: 12, color: COLORS.textPrimary }}>{kw} ×</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
              <Text style={{ fontSize: 12, color: '#717171', marginTop: 6 }}>
                {seoKeywords.length}/10 keywords
              </Text>
            </View>
          )}
        </View>
      )}
    </>
  );
};
