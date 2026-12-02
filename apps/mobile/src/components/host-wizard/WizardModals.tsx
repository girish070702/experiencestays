import React, { useState } from 'react';
import { Alert, Modal, Platform, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface WizardModalsProps {
  isPriceModalOpen: boolean;
  setIsPriceModalOpen: (open: boolean) => void;
  tempPriceInput: string;
  setTempPriceInput: (val: string) => void;
  onSaveBasePrice: (price: number) => void;
  isWeekendModalOpen: boolean;
  setIsWeekendModalOpen: (open: boolean) => void;
  tempWeekendInput: string;
  setTempWeekendInput: (val: string) => void;
  basePrice: number;
  onSaveWeekendRate: (rate: number) => void;
  onOpenSimilarModal: () => void;
}

export const WizardModals: React.FC<WizardModalsProps> = ({
  isPriceModalOpen,
  setIsPriceModalOpen,
  tempPriceInput,
  setTempPriceInput,
  onSaveBasePrice,
  isWeekendModalOpen,
  setIsWeekendModalOpen,
  tempWeekendInput,
  setTempWeekendInput,
  basePrice,
  onSaveWeekendRate,
  onOpenSimilarModal,
}) => {
  const [isPriceBreakdownOpen, setIsPriceBreakdownOpen] = useState(false);
  const [sliderWidth, setSliderWidth] = useState(260);

  const numericPrice = Math.max(0, Number(tempPriceInput) || 0);
  const hostFee = Math.round(numericPrice * 0.155);
  const hostEarn = Math.max(0, numericPrice - hostFee);

  const numericWeekend = Math.min(50, Math.max(0, Number(tempWeekendInput) || 0));
  const weekendPrice = Math.round(basePrice * (1 + numericWeekend / 100));

  return (
    <>

      {/* BASE PRICE MODAL (Web BasePriceModal Parity) */}
      <Modal visible={isPriceModalOpen} transparent animationType="fade">
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', padding: 20 }}>
          <View style={{ backgroundColor: '#FFFFFF', borderRadius: 28, padding: 22 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
              <TouchableOpacity
                onPress={() =>
                  Alert.alert('Base price', 'Base price is the nightly rate guests pay before taxes. You can change it anytime.')
                }
                style={{ width: 32, height: 32, borderRadius: 16, borderWidth: 1, borderColor: '#D4D4D4', alignItems: 'center', justifyContent: 'center' }}
              >
                <Ionicons name="help" size={16} color="#404040" />
              </TouchableOpacity>
              <Text style={{ fontSize: 16, fontWeight: '700', color: '#171717' }}>Base price</Text>
              <TouchableOpacity
                onPress={() => setIsPriceModalOpen(false)}
                style={{ width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' }}
              >
                <Ionicons name="close" size={20} color="#404040" />
              </TouchableOpacity>
            </View>

            <View style={{ alignItems: 'center', marginVertical: 14 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Text style={{ fontSize: 38, fontWeight: '800', color: '#171717' }}>₹</Text>
                <TextInput
                  style={{
                    fontSize: 38,
                    fontWeight: '800',
                    color: '#171717',
                    borderBottomWidth: 2,
                    borderBottomColor: '#171717',
                    minWidth: 120,
                    textAlign: 'center',
                    paddingVertical: 4,
                  }}
                  value={tempPriceInput}
                  onChangeText={(v) => setTempPriceInput(v.replace(/\D/g, ''))}
                  keyboardType="number-pad"
                  autoFocus
                />
              </View>

              <TouchableOpacity
                onPress={() => setIsPriceBreakdownOpen((p) => !p)}
                style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 12 }}
              >
                <Text style={{ fontSize: 14, fontWeight: '500', color: '#262626' }}>
                  You earn ₹{hostEarn.toLocaleString('en-IN')}
                </Text>
                <Ionicons name={isPriceBreakdownOpen ? 'chevron-up' : 'chevron-down'} size={16} color="#525252" />
              </TouchableOpacity>

              {isPriceBreakdownOpen && (
                <View style={{ width: '100%', marginTop: 12, borderRadius: 16, borderWidth: 1, borderColor: '#D4D4D4', padding: 14, gap: 8 }}>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <Text style={{ fontSize: 13, color: '#404040' }}>Guest price before taxes</Text>
                    <Text style={{ fontSize: 13, color: '#404040' }}>₹{numericPrice.toLocaleString('en-IN')}</Text>
                  </View>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <Text style={{ fontSize: 13, color: '#404040' }}>Host service fee</Text>
                    <Text style={{ fontSize: 13, color: '#404040' }}>-₹{hostFee.toLocaleString('en-IN')}</Text>
                  </View>
                  <View style={{ borderTopWidth: 1, borderTopColor: '#E5E5E5', paddingTop: 8, flexDirection: 'row', justifyContent: 'space-between' }}>
                    <Text style={{ fontSize: 13, fontWeight: '700', color: '#171717' }}>You earn</Text>
                    <Text style={{ fontSize: 13, fontWeight: '700', color: '#171717' }}>₹{hostEarn.toLocaleString('en-IN')}</Text>
                  </View>
                </View>
              )}
            </View>

            <View style={{ paddingTop: 14, borderTopWidth: 1, borderTopColor: '#F3F4F6', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <TouchableOpacity
                onPress={() => {
                  setIsPriceModalOpen(false);
                  onOpenSimilarModal();
                }}
              >
                <Text style={{ fontSize: 13, fontWeight: '600', color: '#171717', textDecorationLine: 'underline' }}>
                  Show similar listings
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  if (numericPrice > 0) onSaveBasePrice(numericPrice);
                  setIsPriceModalOpen(false);
                }}
                style={{ backgroundColor: '#171717', paddingHorizontal: 22, paddingVertical: 10, borderRadius: 12 }}
              >
                <Text style={{ color: '#FFFFFF', fontSize: 14, fontWeight: '600' }}>Done</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* WEEKEND ADJUSTMENT MODAL (Web WeekendAdjustmentModal Parity) */}
      <Modal visible={isWeekendModalOpen} transparent animationType="fade">
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', padding: 20 }}>
          <View style={{ backgroundColor: '#FFFFFF', borderRadius: 28, padding: 22 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
              <TouchableOpacity
                onPress={() =>
                  Alert.alert('Weekend adjustment', 'Weekend adjustment increases your nightly rate for Friday and Saturday reservations.')
                }
                style={{ width: 32, height: 32, borderRadius: 16, borderWidth: 1, borderColor: '#D4D4D4', alignItems: 'center', justifyContent: 'center' }}
              >
                <Ionicons name="help" size={16} color="#404040" />
              </TouchableOpacity>
              <Text style={{ fontSize: 16, fontWeight: '700', color: '#171717' }}>Weekend adjustment</Text>
              <TouchableOpacity
                onPress={() => setIsWeekendModalOpen(false)}
                style={{ width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' }}
              >
                <Ionicons name="close" size={20} color="#404040" />
              </TouchableOpacity>
            </View>

            <View style={{ alignItems: 'center', marginVertical: 14 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                <Text style={{ fontSize: 48, fontWeight: '800', color: '#171717', letterSpacing: -1 }}>
                  +{numericWeekend}%
                </Text>
                <View style={{ width: 2.5, height: 44, backgroundColor: '#737373', marginLeft: 8, borderRadius: 2 }} />
              </View>
              <Text style={{ fontSize: 13, color: '#737373', marginTop: 8 }}>
                ₹{weekendPrice.toLocaleString('en-IN')} for Fri and Sat
              </Text>

              {/* Web-Matched Range Slider (0% to +50%) */}
              <View style={{ width: '100%', paddingHorizontal: 12, marginTop: 28 }}>
                {Platform.OS === 'web' ? (
                  <input
                    type="range"
                    min={0}
                    max={50}
                    step={1}
                    value={numericWeekend}
                    onChange={(e) => setTempWeekendInput(e.target.value)}
                    style={{
                      width: '100%',
                      height: 6,
                      accentColor: '#171717',
                      cursor: 'pointer',
                    }}
                  />
                ) : (
                  <View
                    onLayout={(e) => setSliderWidth(e.nativeEvent.layout.width || 260)}
                    onStartShouldSetResponder={() => true}
                    onMoveShouldSetResponder={() => true}
                    onResponderGrant={(e) => {
                      const pct = Math.round(Math.min(50, Math.max(0, (e.nativeEvent.locationX / sliderWidth) * 50)));
                      setTempWeekendInput(String(pct));
                    }}
                    onResponderMove={(e) => {
                      const pct = Math.round(Math.min(50, Math.max(0, (e.nativeEvent.locationX / sliderWidth) * 50)));
                      setTempWeekendInput(String(pct));
                    }}
                    style={{ height: 28, justifyContent: 'center' }}
                  >
                    <View style={{ height: 6, borderRadius: 3, backgroundColor: '#E5E5E5', overflow: 'hidden' }}>
                      <View style={{ height: 6, backgroundColor: '#171717', width: `${(numericWeekend / 50) * 100}%` }} />
                    </View>
                    <View
                      style={{
                        position: 'absolute',
                        left: `${(numericWeekend / 50) * 100}%`,
                        marginLeft: -10,
                        width: 20,
                        height: 20,
                        borderRadius: 10,
                        backgroundColor: '#171717',
                      }}
                    />
                  </View>
                )}
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 }}>
                  <Text style={{ fontSize: 12, color: '#A3A3A3', fontWeight: '500' }}>0%</Text>
                  <Text style={{ fontSize: 12, color: '#A3A3A3', fontWeight: '500' }}>+25%</Text>
                  <Text style={{ fontSize: 12, color: '#A3A3A3', fontWeight: '500' }}>+50%</Text>
                </View>
              </View>
            </View>

            <View style={{ paddingTop: 14, borderTopWidth: 1, borderTopColor: '#F3F4F6', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 12 }}>
              <TouchableOpacity
                onPress={() => {
                  setIsWeekendModalOpen(false);
                  onOpenSimilarModal();
                }}
              >
                <Text style={{ fontSize: 13, fontWeight: '600', color: '#171717', textDecorationLine: 'underline' }}>
                  Show similar listings
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  onSaveWeekendRate(numericWeekend);
                  setIsWeekendModalOpen(false);
                }}
                style={{ backgroundColor: '#171717', paddingHorizontal: 22, paddingVertical: 10, borderRadius: 12 }}
              >
                <Text style={{ color: '#FFFFFF', fontSize: 14, fontWeight: '600' }}>Done</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
};
