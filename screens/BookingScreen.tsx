import { useState } from 'react';
import {
  Alert,
  Modal,
  Pressable,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { colors, radius, space } from '../theme';
import type { RootStackParamList } from '../types';

// TODO 6: booking form and validation

type BookingNavProp = NativeStackNavigationProp<RootStackParamList, 'Booking'>;

export default function BookingScreen() {
  const navigation = useNavigation<BookingNavProp>();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [hasBreakfast, setHasBreakfast] = useState(false);

  const [nameError, setNameError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);

  const validateAndOpenConfirm = () => {
    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();

    let isValid = true;

    if (!trimmedName) {
      setNameError('Họ tên không được để trống');
      isValid = false;
    } else {
      setNameError('');
    }

    if (!/^0\d{9}$/.test(trimmedPhone)) {
      setPhoneError('Số điện thoại phải gồm 10 chữ số và bắt đầu bằng 0');
      isValid = false;
    } else {
      setPhoneError('');
    }

    if (isValid) {
      setShowConfirm(true);
    }
  };

  const handleConfirmSuccess = () => {
    setShowConfirm(false);
    Alert.alert('Thành công', 'Đặt phòng thành công.', [
      {
        text: 'OK',
        onPress: () =>
          navigation.reset({
            index: 0,
            routes: [{ name: 'Home' }],
          }),
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>Họ tên</Text>
        <TextInput
          value={fullName}
          onChangeText={(text) => {
            setFullName(text);
            if (nameError) setNameError('');
          }}
          placeholder="Nhập họ tên"
          placeholderTextColor="#9ca3af"
          style={[styles.input, nameError ? styles.inputError : null]}
        />
        {nameError ? <Text style={styles.errorText}>{nameError}</Text> : null}

        <Text style={styles.label}>Số điện thoại</Text>
        <TextInput
          value={phone}
          onChangeText={(text) => {
            setPhone(text);
            if (phoneError) setPhoneError('');
          }}
          placeholder="Nhập số điện thoại"
          placeholderTextColor="#9ca3af"
          keyboardType="phone-pad"
          maxLength={10}
          style={[styles.input, phoneError ? styles.inputError : null]}
        />
        {phoneError ? <Text style={styles.errorText}>{phoneError}</Text> : null}

        <View style={styles.switchRow}>
          <Text style={styles.label}>Có ăn sáng</Text>
          <Switch value={hasBreakfast} onValueChange={setHasBreakfast} />
        </View>
      </View>

      <View style={{ marginTop: 12 }}>
        <Pressable style={styles.button} onPress={validateAndOpenConfirm}>
          <Text style={styles.buttonText}>Xác nhận đặt phòng</Text>
        </Pressable>
      </View>

      {/* TODO 7: confirm dialog */}
      <Modal
        visible={showConfirm}
        transparent
        animationType="fade"
        onRequestClose={() => setShowConfirm(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Xác nhận thông tin</Text>
            <Text>Họ tên: {fullName.trim()}</Text>
            <Text>Số điện thoại: {phone.trim()}</Text>
            <Text>Có ăn sáng: {hasBreakfast ? 'Có' : 'Không'}</Text>

            <View style={styles.modalActions}>
              <Pressable
                style={[styles.modalBtn, styles.cancelBtn]}
                onPress={() => setShowConfirm(false)}
              >
                <Text style={styles.cancelText}>Huỷ</Text>
              </Pressable>
              <Pressable
                style={[styles.modalBtn, styles.confirmBtn]}
                onPress={handleConfirmSuccess}
              >
                <Text style={styles.buttonText}>Đồng ý</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: space.md,
    backgroundColor: colors.bg,
  },
  card: {
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.card,
    gap: 8,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: '#111827',
  },
  inputError: {
    borderColor: '#dc2626',
  },
  errorText: {
    fontSize: 13,
    color: '#dc2626',
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
    marginBottom: 8,
  },
  button: {
    backgroundColor: '#2563eb',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 4,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '700',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: space.md,
  },
  modalCard: {
    backgroundColor: '#ffffff',
    borderRadius: radius.card,
    padding: space.md,
    gap: 8,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 12,
  },
  modalBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  cancelBtn: {
    backgroundColor: '#e5e7eb',
  },
  cancelText: {
    color: '#111827',
    fontWeight: '600',
  },
  confirmBtn: {
    backgroundColor: '#2563eb',
  },
});