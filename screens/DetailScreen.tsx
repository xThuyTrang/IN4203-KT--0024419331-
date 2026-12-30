import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useFavorites } from '../context/FavoritesContext';
import { colors, radius, space } from '../theme';
import type { RootStackParamList } from '../types';
import { distanceKm, SCHOOL } from '../utils/distance';

type DetailScreenProps = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export default function DetailScreen({ route, navigation }: DetailScreenProps) {
  const { homestay } = route.params;

  const { isFavorite, toggleFavorite } = useFavorites();
  const liked = isFavorite(homestay.id);

  const formattedPrice = `${homestay.price.toLocaleString('vi-VN')} đ`;
  const km = distanceKm(SCHOOL, { lat: homestay.lat, lng: homestay.lng }).toFixed(1);

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.name}>{homestay.name}</Text>
        <Text style={styles.area}>{homestay.area}</Text>
        <Text style={styles.price}>{formattedPrice} / đêm</Text>
        <Text style={styles.distance}>Cách Trường: {km} km</Text>
        <Text style={styles.description}>{homestay.desc ?? ''}</Text>
      </View>

      <View style={styles.actionRow}>
        <Pressable
          style={styles.button}
          onPress={() => navigation.navigate('Booking', { homestay })}
        >
          <Text style={styles.buttonText}>Đặt phòng</Text>
        </Pressable>

        <Pressable
          style={[styles.heartButton, liked && styles.heartButtonActive]}
          onPress={() => toggleFavorite(homestay.id)}
        >
          <Text style={[styles.heartText, liked && styles.heartTextActive]}>
            {liked ? '♥' : '♡'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: space.md,
    backgroundColor: colors.bg,
    gap: 12,
  },
  card: {
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.card,
    gap: 8,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
  },
  area: {
    fontSize: 15,
    color: '#3f495d',
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
  },
  distance: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: '#374151',
    marginTop: 4,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#2563eb',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  heartButton: {
    width: 48,
    height: 48,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#d1d5db',
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heartButtonActive: {
    borderColor: '#e11d48',
    backgroundColor: '#fff1f2',
  },
  heartText: {
    fontSize: 24,
    color: '#6b7280',
  },
  heartTextActive: {
    color: '#e11d48',
  },
});