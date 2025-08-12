
const MOCK_RESTAURANTS = [
  {
    id: 1,
    name: 'Pizza Palace',
    description: 'Best pizza in town',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591',
    rating: 4.7,
    category: 'Pizza',
  },
  {
    id: 2,
    name: 'Burger House',
    description: 'Juicy burgers and fries',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349',
    rating: 4.5,
    category: 'Burgers',
  },
  {
    id: 3,
    name: 'Sushi World',
    description: 'Fresh sushi and rolls',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c',
    rating: 4.8,
    category: 'Sushi',
  },
];

export default function HomeScreen({ navigation }) {
  const { colors } = useTheme();
  const { user, logout } = useAuth();
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showError, setShowError] = useState(false);

  useEffect(() => {
    setLoading(true);
    console.log('[DEBUG] HomeScreen mounted');
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => {
        // Map fake store products to restaurant-like cards
        const mapped = data.map(item => ({
          id: item.id,
          name: item.title,
          description: item.description,
          image: item.image,
          rating: item.rating?.rate || 4.5,
          category: item.category,
        }));
        console.log('[DEBUG] API data loaded:', mapped.length, mapped);
        setRestaurants(mapped);
        setLoading(false);
      })
      .catch(err => {
        console.log('[DEBUG] API error:', err);
        setError('Failed to load food items. Showing sample data.');
        setShowError(true);
        setRestaurants(MOCK_RESTAURANTS);
        setLoading(false);
      });
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.userRow}>
        <Avatar.Text size={40} label={user?.email ? user.email[0].toUpperCase() : '?'} style={{ backgroundColor: colors.primary }} />
        <Text style={styles.userEmail}>{user?.email}</Text>
        <Button mode="text" onPress={logout} style={styles.logoutBtn}>Logout</Button>
      </View>
      <Text variant="headlineMedium" style={[styles.header, { color: colors.primary }]}>🍔 FoodieDelight</Text>
      <Text variant="titleLarge" style={styles.section}>Featured Restaurants</Text>
        {loading ? (
          <ActivityIndicator animating={true} color={colors.primary} style={{ marginTop: 40 }} />
        ) : (
          <FlatList
            return (
              <View style={styles.container}>
                {/* DEBUG: Show if HomeScreen is mounted and restaurants state */}
                <Text style={{ color: 'red', fontWeight: 'bold' }}>[DEBUG] HomeScreen mounted: {JSON.stringify(!!user)}, restaurants: {restaurants.length}</Text>
                <View style={styles.userRow}>
                  <Avatar.Text size={40} label={user?.email ? user.email[0].toUpperCase() : '?'} style={{ backgroundColor: colors.primary }} />
                  <Text style={styles.userEmail}>{user?.email}</Text>
                  <Button mode="text" onPress={logout} style={styles.logoutBtn}>Logout</Button>
                </View>
                <Text variant="headlineMedium" style={[styles.header, { color: colors.primary }]}>🍔 FoodieDelight</Text>
                <Text variant="titleLarge" style={styles.section}>Featured Restaurants</Text>
                {loading ? (
                  <ActivityIndicator animating={true} color={colors.primary} style={{ marginTop: 40 }} />
                ) : (
                  <FlatList
                    data={restaurants}
                    keyExtractor={item => item.id.toString()}
                    numColumns={2}
                    columnWrapperStyle={{ justifyContent: 'space-between' }}
                    contentContainerStyle={{ paddingBottom: 80 }}
                    renderItem={({ item: r }) => (
                      <Card style={styles.productCard} onPress={() => navigation.navigate('Restaurant', { id: r.id })}>
                        {r.image && (
                          <Card.Cover source={{ uri: r.image }} style={styles.productImage} />
                        )}
                        <Card.Content style={{ paddingHorizontal: 6 }}>
                          <Text numberOfLines={2} style={styles.productTitle}>{r.name}</Text>
                          <Text style={styles.productCategory}>{r.category} • ⭐ {r.rating}</Text>
                          {r.price && (
                            <Text style={styles.productPrice}>${r.price}</Text>
                          )}
                        </Card.Content>
                        <Card.Actions>
                          <Button mode="outlined" onPress={() => navigation.navigate('Restaurant', { id: r.id })}>View</Button>
                        </Card.Actions>
                      </Card>
                    )}
                  />
                )}
                <Button
  userRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  userEmail: { marginLeft: 10, fontWeight: 'bold', flex: 1 },
  logoutBtn: { marginLeft: 8 },
  header: { fontWeight: 'bold', marginBottom: 20 },
  section: { fontWeight: '600', marginBottom: 10 },
    productCard: {
      flex: 1,
      margin: 6,
      borderRadius: 16,
      overflow: 'hidden',
      backgroundColor: '#fff',
      elevation: 2,
      minWidth: (Dimensions.get('window').width / 2) - 24,
      maxWidth: (Dimensions.get('window').width / 2) - 16,
    },
    productImage: {
      height: 140,
      resizeMode: 'cover',
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
    },
    productTitle: {
      fontWeight: 'bold',
      fontSize: 15,
      marginTop: 8,
      marginBottom: 2,
    },
    productCategory: {
      color: '#888',
      fontSize: 13,
      marginBottom: 4,
    },
    productPrice: {
      color: '#e67e22',
      fontWeight: 'bold',
      fontSize: 16,
      marginBottom: 4,
    },
  cartButton: { borderRadius: 30, marginTop: 30 },
});
import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Text, Avatar, Button, Card, ActivityIndicator, Snackbar } from 'react-native-paper';
import { useAuth } from '../components/AuthContext';
import { useTheme } from 'react-native-paper';
