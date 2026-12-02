import React, { useRef, useState } from 'react';
import { Modal, Platform, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { COLORS, sharedStyles } from '../../theme/tokens';

interface DobFieldInputProps {
  dob: string;
  onChangeDob: (nextDob: string) => void;
}

export const DobFieldInput: React.FC<DobFieldInputProps> = ({ dob, onChangeDob }) => {
  const [dobDay, setDobDay] = useState('');
  const [dobMonth, setDobMonth] = useState('');
  const [dobYear, setDobYear] = useState('');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [iosPickerDate, setIosPickerDate] = useState<Date>(() => new Date(2000, 0, 1));
  const monthInputRef = useRef<any>(null);
  const yearInputRef = useRef<any>(null);

  const syncDobFromParts = (d: string, m: string, y: string) => {
    if (d.length === 2 && m.length === 2 && y.length === 4) {
      onChangeDob(`${y}-${m}-${d}`);
    } else {
      onChangeDob('');
    }
  };

  const applySelectedDate = (date: Date) => {
    const d = String(date.getDate()).padStart(2, '0');
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const y = String(date.getFullYear());
    setDobDay(d);
    setDobMonth(m);
    setDobYear(y);
    onChangeDob(`${y}-${m}-${d}`);
  };

  const getCurrentPickerDate = (): Date => {
    if (/^\d{4}-\d{2}-\d{2}$/.test(dob)) {
      const parsed = new Date(`${dob}T00:00:00`);
      if (!Number.isNaN(parsed.getTime())) return parsed;
    }
    return new Date(2000, 0, 1);
  };

  const handleOpenCalendar = () => {
    setIosPickerDate(getCurrentPickerDate());
    setShowDatePicker(true);
  };

  const handleDatePickerChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    if (Platform.OS === 'android') {
      setShowDatePicker(false);
      if (event.type === 'set' && selectedDate) {
        applySelectedDate(selectedDate);
      }
      return;
    }
    if (selectedDate) {
      setIosPickerDate(selectedDate);
    }
  };

  return (
    <>
      <Text style={sharedStyles.label}>Date of birth</Text>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          borderWidth: 1,
          borderColor: COLORS.border,
          borderRadius: 12,
          backgroundColor: COLORS.bg,
          minHeight: 48,
          marginBottom: 6,
          paddingLeft: 14,
          paddingRight: 4,
        }}
      >
        <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}>
          <TextInput
            style={{
              width: 30,
              fontSize: 15,
              color: COLORS.textPrimary,
              textAlign: 'center',
              paddingVertical: 10,
            }}
            value={dobDay}
            onChangeText={(val) => {
              const digits = val.replace(/[^0-9]/g, '').slice(0, 2);
              setDobDay(digits);
              syncDobFromParts(digits, dobMonth, dobYear);
              if (digits.length === 2) {
                monthInputRef.current?.focus();
              }
            }}
            placeholder="dd"
            placeholderTextColor={COLORS.textMuted}
            keyboardType="number-pad"
            maxLength={2}
          />
          <Text style={{ fontSize: 15, color: COLORS.textMuted, marginHorizontal: 2 }}>-</Text>
          <TextInput
            ref={monthInputRef}
            style={{
              width: 34,
              fontSize: 15,
              color: COLORS.textPrimary,
              textAlign: 'center',
              paddingVertical: 10,
            }}
            value={dobMonth}
            onChangeText={(val) => {
              const digits = val.replace(/[^0-9]/g, '').slice(0, 2);
              setDobMonth(digits);
              syncDobFromParts(dobDay, digits, dobYear);
              if (digits.length === 2) {
                yearInputRef.current?.focus();
              }
            }}
            placeholder="mm"
            placeholderTextColor={COLORS.textMuted}
            keyboardType="number-pad"
            maxLength={2}
          />
          <Text style={{ fontSize: 15, color: COLORS.textMuted, marginHorizontal: 2 }}>-</Text>
          <TextInput
            ref={yearInputRef}
            style={{
              width: 52,
              fontSize: 15,
              color: COLORS.textPrimary,
              textAlign: 'center',
              paddingVertical: 10,
            }}
            value={dobYear}
            onChangeText={(val) => {
              const digits = val.replace(/[^0-9]/g, '').slice(0, 4);
              setDobYear(digits);
              syncDobFromParts(dobDay, dobMonth, digits);
            }}
            placeholder="yyyy"
            placeholderTextColor={COLORS.textMuted}
            keyboardType="number-pad"
            maxLength={4}
          />
        </View>

        <TouchableOpacity
          onPress={handleOpenCalendar}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          activeOpacity={0.7}
          accessibilityLabel="Open date of birth calendar"
          style={{
            width: 44,
            height: 44,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Ionicons name="calendar-outline" size={20} color={COLORS.textSecondary} />
        </TouchableOpacity>
      </View>

      {showDatePicker && Platform.OS === 'android' && (
        <DateTimePicker
          value={getCurrentPickerDate()}
          mode="date"
          display="calendar"
          maximumDate={new Date()}
          minimumDate={new Date(1900, 0, 1)}
          onChange={handleDatePickerChange}
        />
      )}

      {Platform.OS === 'ios' && (
        <Modal visible={showDatePicker} transparent animationType="slide">
          <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.4)' }}>
            <View
              style={{
                backgroundColor: '#FFFFFF',
                borderTopLeftRadius: 20,
                borderTopRightRadius: 20,
                paddingBottom: 24,
              }}
            >
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingHorizontal: 18,
                  paddingVertical: 14,
                  borderBottomWidth: 1,
                  borderBottomColor: '#F3F4F6',
                }}
              >
                <TouchableOpacity onPress={() => setShowDatePicker(false)}>
                  <Text style={{ fontSize: 15, color: COLORS.textSecondary, fontWeight: '600' }}>
                    Cancel
                  </Text>
                </TouchableOpacity>
                <Text style={{ fontSize: 15, fontWeight: '700', color: COLORS.textPrimary }}>
                  Date of birth
                </Text>
                <TouchableOpacity
                  onPress={() => {
                    applySelectedDate(iosPickerDate);
                    setShowDatePicker(false);
                  }}
                >
                  <Text style={{ fontSize: 15, color: '#E51D53', fontWeight: '700' }}>Done</Text>
                </TouchableOpacity>
              </View>
              <DateTimePicker
                value={iosPickerDate}
                mode="date"
                display="spinner"
                maximumDate={new Date()}
                minimumDate={new Date(1900, 0, 1)}
                onChange={handleDatePickerChange}
              />
            </View>
          </View>
        </Modal>
      )}

      <Text style={{ fontSize: 11, lineHeight: 16, color: COLORS.textMuted, marginBottom: 14 }}>
        To sign up, you need to be at least 18. Your birthday won&apos;t be shared publicly.
      </Text>
    </>
  );
};
