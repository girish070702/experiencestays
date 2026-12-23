import React, { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/tokens';
import { BookingType, DISCOUNT_OPTIONS, WizardDiscounts, WizardSafety } from './wizard-constants';
import { WizardStep19Regulatory } from './WizardStep19Regulatory';
import { WizardStepVideo } from './WizardStepVideo';

interface WizardStepsPhase3Props {
  step: number;
  bookingType: BookingType;
  setBookingType: (val: BookingType) => void;
  instantBookEnabled?: boolean;
  basePrice: number;
  weekendRate: number;
  onOpenPriceModal: () => void;
  onOpenWeekendModal: () => void;
  onOpenSimilarModal: () => void;
  discounts: WizardDiscounts;
  setDiscounts: React.Dispatch<React.SetStateAction<WizardDiscounts>>;
  safety: WizardSafety;
  setSafety: React.Dispatch<React.SetStateAction<WizardSafety>>;
  resParts: string[];
  setResParts: (parts: string[]) => void;
  isBusinessEntity: boolean;
  setIsBusinessEntity: (val: boolean) => void;
  applicantName: string;
  setApplicantName: (val: string) => void;
  applicantEmail: string;
  setApplicantEmail: (val: string) => void;
  applicantPhone: string;
  setApplicantPhone: (val: string) => void;
  alternatePhone: string;
  setAlternatePhone: (val: string) => void;
  onVideoReady?: () => void;
}

export const WizardStepsPhase3: React.FC<WizardStepsPhase3Props> = ({
  step,
  bookingType,
  setBookingType,
  instantBookEnabled = true,
  basePrice,
  weekendRate,
  onOpenPriceModal,
  onOpenWeekendModal,
  onOpenSimilarModal,
  discounts,
  setDiscounts,
  safety,
  setSafety,
  resParts,
  setResParts,
  isBusinessEntity,
  setIsBusinessEntity,
  applicantName,
  setApplicantName,
  applicantEmail,
  setApplicantEmail,
  applicantPhone,
  setApplicantPhone,
  alternatePhone,
  setAlternatePhone,
  onVideoReady,
}) => {
  const [isBreakdownOpen, setIsBreakdownOpen] = useState(false);
  const hostFee = Math.round(basePrice * 0.155);
  const hostEarn = Math.max(0, basePrice - hostFee);

  return (
    <>
      {/* STEP 14: OVERVIEW - FINISH UP AND PUBLISH */}
      {step === 14 && (
        <View style={{ paddingTop: 12 }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: '#171717' }}>Step 3</Text>
          <Text style={{ fontSize: 30, fontWeight: '700', color: '#171717', marginTop: 8, lineHeight: 36 }}>
            Finish up and publish
          </Text>
          <Text style={{ fontSize: 15, color: '#525252', marginTop: 12, lineHeight: 23 }}>
            Finally, you&apos;ll choose booking settings, set up pricing and publish your listing.
          </Text>
          <WizardStepVideo phase={3} onReady={onVideoReady} />
        </View>
      )}

      {/* STEP 15: BOOKING SETTINGS */}
      {step === 15 && (
        <View>
          <Text style={{ fontSize: 24, fontWeight: '700', color: COLORS.textPrimary }}>
            Pick your booking settings
          </Text>
          <Text style={{ fontSize: 14, color: '#717171', marginTop: 6, marginBottom: 18 }}>
            You can change this at any time.
          </Text>

          <TouchableOpacity
            onPress={() => setBookingType('REQUEST')}
            style={{
              padding: 18,
              borderRadius: 16,
              borderWidth: bookingType === 'REQUEST' ? 2 : 1,
              borderColor: bookingType === 'REQUEST' ? '#171717' : '#E5E5E5',
              backgroundColor: bookingType === 'REQUEST' ? '#FAFAFA' : '#FFFFFF',
              flexDirection: 'row',
              justifyContent: 'space-between',
              gap: 12,
              marginBottom: 12,
            }}
          >
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 16, fontWeight: '600', color: COLORS.textPrimary }}>
                Approve your first 5 bookings
              </Text>
              <Text style={{ fontSize: 12, fontWeight: '700', color: '#047857', marginTop: 2 }}>
                Recommended
              </Text>
              <Text style={{ fontSize: 13, color: '#717171', marginTop: 6, lineHeight: 18 }}>
                Start by reviewing reservation requests, then switch to Instant Book so guests can book automatically.
              </Text>
            </View>
            <Ionicons name="calendar-outline" size={26} color={COLORS.textPrimary} />
          </TouchableOpacity>

          {instantBookEnabled && (
          <TouchableOpacity
            onPress={() => setBookingType('INSTANT')}
            style={{
              padding: 18,
              borderRadius: 16,
              borderWidth: bookingType === 'INSTANT' ? 2 : 1,
              borderColor: bookingType === 'INSTANT' ? '#171717' : '#E5E5E5',
              backgroundColor: bookingType === 'INSTANT' ? '#FAFAFA' : '#FFFFFF',
              flexDirection: 'row',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 16, fontWeight: '600', color: COLORS.textPrimary }}>
                Use Instant Book
              </Text>
              <Text style={{ fontSize: 13, color: '#717171', marginTop: 6 }}>
                Let guests book automatically.
              </Text>
            </View>
            <Ionicons name="flash-outline" size={26} color={COLORS.textPrimary} />
          </TouchableOpacity>
          )}
        </View>
      )}

      {/* STEP 16: NIGHTLY PRICING (Web Parity) */}
      {step === 16 && (
        <View>
          <Text style={{ fontSize: 26, fontWeight: '700', color: '#171717' }}>
            Now, set a weekday base price
          </Text>
          <Text style={{ fontSize: 14, color: '#717171', marginTop: 6, marginBottom: 24 }}>
            Tip: ₹{basePrice.toLocaleString('en-IN')}. You&apos;ll set a weekend price next.
          </Text>

          {/* Center Large Price Display */}
          <View style={{ alignItems: 'center', marginBottom: 24 }}>
            <TouchableOpacity
              onPress={onOpenPriceModal}
              activeOpacity={0.75}
              style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}
            >
              <Text style={{ fontSize: 48, fontWeight: '800', color: '#171717', letterSpacing: -1 }}>
                ₹{basePrice.toLocaleString('en-IN')}
              </Text>
              <View
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 17,
                  borderWidth: 1,
                  borderColor: '#D4D4D4',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Ionicons name="pencil" size={16} color="#171717" />
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setIsBreakdownOpen((prev) => !prev)}
              style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 8, minHeight: 36 }}
            >
              <Text style={{ fontSize: 14, fontWeight: '500', color: '#525252' }}>
                You earn ₹{hostEarn.toLocaleString('en-IN')}
              </Text>
              <Ionicons
                name={isBreakdownOpen ? 'chevron-up' : 'chevron-down'}
                size={16}
                color="#525252"
              />
            </TouchableOpacity>

            {isBreakdownOpen && (
              <View
                style={{
                  width: '100%',
                  marginTop: 12,
                  borderRadius: 16,
                  borderWidth: 1,
                  borderColor: '#D4D4D4',
                  padding: 16,
                  backgroundColor: '#FFFFFF',
                  gap: 10,
                }}
              >
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={{ fontSize: 14, color: '#404040' }}>Guest price before taxes</Text>
                  <Text style={{ fontSize: 14, color: '#404040' }}>₹{basePrice.toLocaleString('en-IN')}</Text>
                </View>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={{ fontSize: 14, color: '#404040' }}>Host service fee</Text>
                  <Text style={{ fontSize: 14, color: '#404040' }}>-₹{hostFee.toLocaleString('en-IN')}</Text>
                </View>
                <View style={{ borderTopWidth: 1, borderTopColor: '#E5E5E5', paddingTop: 10, flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={{ fontSize: 14, fontWeight: '700', color: '#171717' }}>You earn</Text>
                  <Text style={{ fontSize: 14, fontWeight: '700', color: '#171717' }}>₹{hostEarn.toLocaleString('en-IN')}</Text>
                </View>
              </View>
            )}

            <TouchableOpacity
              onPress={onOpenSimilarModal}
              style={{
                marginTop: 16,
                flexDirection: 'row',
                alignItems: 'center',
                gap: 6,
                paddingHorizontal: 16,
                paddingVertical: 10,
                borderRadius: 999,
                borderWidth: 1,
                borderColor: '#D4D4D4',
                backgroundColor: '#FFFFFF',
              }}
            >
              <Ionicons name="location-outline" size={16} color="#E11D48" />
              <Text style={{ fontSize: 13, fontWeight: '600', color: '#171717' }}>
                Show similar listings
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            onPress={onOpenWeekendModal}
            style={{
              padding: 18,
              borderRadius: 16,
              borderWidth: 1,
              borderColor: '#E5E5E5',
              backgroundColor: '#FFFFFF',
            }}
          >
            <Text style={{ fontSize: 13, color: '#717171' }}>Weekend adjustment</Text>
            <View style={{ flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', marginTop: 4 }}>
              <Text style={{ fontSize: 24, fontWeight: '700', color: '#171717' }}>
                +{weekendRate}%
              </Text>
              <Text style={{ fontSize: 12, color: '#717171' }}>
                ₹{Math.round(basePrice * (1 + weekendRate / 100)).toLocaleString('en-IN')} for Fri and Sat
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      )}

      {/* STEP 17: DISCOUNTS */}
      {step === 17 && (
        <View>
          <Text style={{ fontSize: 24, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 18 }}>
            Add discounts
          </Text>

          <Text style={{ fontSize: 16, fontWeight: '600', color: COLORS.textPrimary, marginBottom: 10 }}>
            Attract top guests
          </Text>
          <TouchableOpacity
            onPress={() => setDiscounts((d) => ({ ...d, topRated: d.topRated ? 0 : 15 }))}
            style={{
              padding: 16,
              borderRadius: 16,
              borderWidth: 1,
              borderColor: '#E5E5E5',
              flexDirection: 'row',
              alignItems: 'center',
              gap: 12,
              marginBottom: 22,
            }}
          >
            <View style={{ width: 52, paddingVertical: 8, borderRadius: 10, borderWidth: 1, borderColor: '#E5E5E5', backgroundColor: '#FAFAFA', alignItems: 'center' }}>
              <Text style={{ fontWeight: '700', fontSize: 15 }}>15%</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 15, fontWeight: '600', color: COLORS.textPrimary }}>Top-rated guests discount</Text>
              <Text style={{ fontSize: 12, color: '#717171', marginTop: 2 }}>For guests rated 4.8+ with at least 3 reviews</Text>
            </View>
            <View style={{ width: 24, height: 24, borderRadius: 6, borderWidth: 1, borderColor: discounts.topRated ? '#171717' : '#D4D4D4', backgroundColor: discounts.topRated ? '#171717' : '#FFFFFF', alignItems: 'center', justifyContent: 'center' }}>
              {Boolean(discounts.topRated) && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
            </View>
          </TouchableOpacity>

          <Text style={{ fontSize: 16, fontWeight: '600', color: COLORS.textPrimary, marginBottom: 10 }}>
            Help get more bookings
          </Text>
          <View style={{ borderRadius: 16, borderWidth: 1, borderColor: '#E5E5E5', overflow: 'hidden' }}>
            {DISCOUNT_OPTIONS.map((item, idx) => {
              const checked = Boolean(discounts[item.key]);
              return (
                <TouchableOpacity
                  key={item.key}
                  onPress={() => setDiscounts((d) => ({ ...d, [item.key]: checked ? 0 : item.val }))}
                  style={{
                    padding: 16,
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 12,
                    borderTopWidth: idx > 0 ? 1 : 0,
                    borderTopColor: '#EBEBEB',
                  }}
                >
                  <View style={{ width: 52, paddingVertical: 8, borderRadius: 10, borderWidth: 1, borderColor: '#E5E5E5', backgroundColor: '#FAFAFA', alignItems: 'center' }}>
                    <Text style={{ fontWeight: '700', fontSize: 15 }}>{item.pct}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={{ fontSize: 15, fontWeight: '600', color: COLORS.textPrimary }}>{item.title}</Text>
                    <Text style={{ fontSize: 12, color: '#717171', marginTop: 2 }}>{item.desc}</Text>
                  </View>
                  <View style={{ width: 24, height: 24, borderRadius: 6, borderWidth: 1, borderColor: checked ? '#171717' : '#D4D4D4', backgroundColor: checked ? '#171717' : '#FFFFFF', alignItems: 'center', justifyContent: 'center' }}>
                    {checked && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      )}

      {/* STEP 18: SAFETY */}
      {step === 18 && (
        <View>
          <Text style={{ fontSize: 24, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 18 }}>
            Share safety details
          </Text>
          <Text style={{ fontSize: 16, fontWeight: '600', color: COLORS.textPrimary, marginBottom: 12 }}>
            Does your place have any of these?
          </Text>
          {(
            [
              { key: 'exteriorCamera' as const, label: 'Exterior security camera present' },
              { key: 'noiseDecibel' as const, label: 'Noise decibel monitor present' },
              { key: 'weaponsPresent' as const, label: 'Weapon(s) on the property' },
            ] as const
          ).map((item) => {
            const checked = safety[item.key];
            return (
              <TouchableOpacity
                key={item.key}
                onPress={() => setSafety((s) => ({ ...s, [item.key]: !checked }))}
                style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 14 }}
              >
                <Text style={{ fontSize: 15, color: COLORS.textPrimary }}>{item.label}</Text>
                <View style={{ width: 24, height: 24, borderRadius: 6, borderWidth: 1, borderColor: checked ? '#171717' : '#D4D4D4', backgroundColor: checked ? '#171717' : '#FFFFFF', alignItems: 'center', justifyContent: 'center' }}>
                  {checked && <Ionicons name="checkmark" size={16} color="#FFFFFF" />}
                </View>
              </TouchableOpacity>
            );
          })}

          <View style={{ height: 1, backgroundColor: '#EBEBEB', marginVertical: 18 }} />
          <Text style={{ fontSize: 16, fontWeight: '600', color: COLORS.textPrimary, marginBottom: 8 }}>
            Important things to know
          </Text>
          <Text style={{ fontSize: 13, color: '#525252', lineHeight: 20 }}>
            Security cameras that monitor indoor spaces are not allowed even if they&apos;re turned off. All exterior security cameras must be disclosed.
          </Text>
        </View>
      )}

      {/* STEP 19: REGULATORY DETAILS & SUBMIT */}
      {step === 19 && (
        <WizardStep19Regulatory
          resParts={resParts} setResParts={setResParts}
          isBusinessEntity={isBusinessEntity} setIsBusinessEntity={setIsBusinessEntity}
          applicantName={applicantName} setApplicantName={setApplicantName}
          applicantEmail={applicantEmail} setApplicantEmail={setApplicantEmail}
          applicantPhone={applicantPhone} setApplicantPhone={setApplicantPhone}
          alternatePhone={alternatePhone} setAlternatePhone={setAlternatePhone}
        />
      )}
    </>
  );
};
