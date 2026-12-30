import { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import HomestayCard from '../components/HomestayCard';
import { useFavorites } from '../context/FavoritesContext';
import { fetchHomestays } from '../services/api';
import { colors, space } from '../theme';
import type { Homestay, RootStackParamList } from '../types';

export default function HomeScreen() {
  const [homestays, setHomestays] = useState<Homestay[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');

  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const { favorites, toggleFavorite, isFavorite } = useFavorites();

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Pressable
          onPress={() => navigation.navigate('Favorites')}
          style={{ paddingHorizontal: 8, paddingVertical: 4 }}
        >
          <Text style={{ color: '#e11d48', fontWeight: '700' }}>
            ♥ ({favorites.length})
          </Text>
        </Pressable>
      ),
    });
  }, [navigation, favorites.length]);

  useEffect(() => {
    let active = true;

    (async () => {
      try {
        const data = await fetchHomestays();
        if (active) setHomestays(data);
      } finally {
        if (active) setLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  const filteredHomestays = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return homestays;
    return homestays.filter((item) => item.name.toLowerCase().includes(q));
  }, [homestays, query]);

  if (loading) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color={colors.bg ?? '#2563eb'} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* TODO 4: add the search box */}
      <TextInput
        value={query}
        onChangeText={setQuery}
        placeholder="Tìm theo tên homestay..."
        placeholderTextColor={colors.mute ?? '#6b7280'}
        style={styles.searchInput}
      />

      {/* TODO 3: replace this single card with the list from fetchHomestays() */}
      <FlatList
        data={filteredHomestays}
        keyExtractor={(item) => item.id}
        extraData={favorites}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => navigation.navigate('Detail', { homestay: item })}
            onLongPress={() => toggleFavorite(item.id)}
            delayLongPress={250}
          >
            <HomestayCard homestay={item} marked={isFavorite(item.id)} />
          </Pressable>
        )}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={{ height: space.md }} />}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Không tìm thấy</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: space.md,
    gap: space.md,
    backgroundColor: colors.bg,
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchInput: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#d1d5db',
    color: colors.ink ?? '#111827',
  },
  listContent: {
    paddingBottom: space.md,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 24,
    color: colors.mute ?? '#6b7280',
  },
});