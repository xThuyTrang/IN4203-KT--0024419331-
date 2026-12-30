import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import HomestayCard from '../components/HomestayCard';
import { useFavorites } from '../context/FavoritesContext';
import { HOMESTAYS } from '../data/homestays';
import { colors, space } from '../theme';
import type { RootStackParamList } from '../types';

type FavoritesNavProp = NativeStackNavigationProp<RootStackParamList, 'Favorites'>;

export default function FavoritesScreen() {
  const navigation = useNavigation<FavoritesNavProp>();
  const { favorites, toggleFavorite, isFavorite } = useFavorites();

  const favoriteHomestays = HOMESTAYS.filter((item) => favorites.includes(item.id));

  return (
    <View style={styles.container}>
      <FlatList
        data={favoriteHomestays}
        keyExtractor={(item) => item.id}
        extraData={favorites}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={{ height: space.md }} />}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => navigation.navigate('Detail', { homestay: item })}
            onLongPress={() => toggleFavorite(item.id)}
          >
            <HomestayCard homestay={item} marked={isFavorite(item.id)} />
          </Pressable>
        )}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>Chưa có homestay yêu thích nào.</Text>
            <Text style={styles.emptyHint}>
              Nhấn giữ thẻ ở Trang chủ hoặc bấm ♡ ở màn Chi tiết để lưu.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  listContent: {
    padding: space.md,
    flexGrow: 1,
  },
  emptyBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: space.md,
    gap: 6,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
  },
  emptyHint: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
  },
});