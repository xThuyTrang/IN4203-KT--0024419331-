import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, space } from '../theme';
import type { Homestay } from '../types';

interface HomestayCardProps {
  homestay: Homestay;
  marked?: boolean; // dùng cho TODO 8 nếu cần
}

// TODO 2: lay the card out as a row
export default function HomestayCard({ homestay, marked = false }: HomestayCardProps) {
  const initial = homestay.name.trim().charAt(0).toUpperCase() || '?';
  const formattedPrice = `${homestay.price.toLocaleString('vi-VN')} đ`;

  return (
    <View style={styles.card}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{initial}</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {homestay.name}
        </Text>
        <Text style={styles.area} numberOfLines={1}>
          {homestay.area}
        </Text>
      </View>

      <Text style={styles.price}>{formattedPrice}</Text>
      {/* TODO 8: show the heart on marked cards */}
      {marked && <Text style={styles.heart}>♥</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.card,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: radius.card ?? 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.bg ?? '#7a8aaa',
  },
  avatarText: {
    color: '#000000',
    fontWeight: '700',
    fontSize: 18,
  },
  info: {
    flex: 1,
    minWidth: 0,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.ink ?? '#111827',
  },
  area: {
    fontSize: 13,
    color: colors.mute ?? '#6b7280',
    marginTop: 2,
  },
  price: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.ink ?? '#111827',
  },
  heart: {
    fontSize: 16,
    color: '#e11d48',
  },
});