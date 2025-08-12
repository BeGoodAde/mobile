
import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, Button, List, useTheme, ActivityIndicator, Snackbar } from 'react-native-paper';
import api from '../api/api';
import { useCart } from '../components/CartContext';

  const { colors } = useTheme();
  const { id } = route.params || {};
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showError, setShowError] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    setLoading(true);
    api.get(`/api/restaurants/${id}`)
      .then(res => {
        setRestaurant(res.data);
        setLoading(false);
      })
      .catch(err => {
        setError('Failed to load restaurant');
        setShowError(true);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <View style={styles.container}><ActivityIndicator animating={true} color={colors.primary} /></View>;
  }

  if (!restaurant) {
    return <View style={styles.container}><Text>No restaurant found.</Text></View>;
  }

  return (
    <ScrollView style={styles.container}>
      <Text variant="headlineSmall" style={[styles.header, { color: colors.primary }]}>{restaurant.name}</Text>
      <Text variant="titleMedium" style={styles.menuTitle}>Menu</Text>
      {restaurant.menu && restaurant.menu.length > 0 ? (
        restaurant.menu.map((item, idx) => (
          <Card key={item.id || idx} style={styles.menuItem}>
            <Card.Content>
              <List.Item
                title={item.name}
                description={item.description}
                left={props => <List.Icon {...props} icon="food" color={colors.primary} />}
                right={props => (
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text style={styles.itemPrice}>${item.price}</Text>
                    <Button mode="contained" style={styles.addButton} onPress={() => addToCart({ id: item.id, name: item.name, price: item.price })} compact>Add</Button>
                  </View>
                )}
              />
            </Card.Content>
          </Card>
        ))
      ) : (
        <Text>No menu items available.</Text>
      )}
      <Snackbar visible={showError} onDismiss={() => setShowError(false)}>{error}</Snackbar>
    </ScrollView>
  );
// ...existing code...

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  header: { fontWeight: 'bold', marginBottom: 16 },
  menuTitle: { fontWeight: '600', marginBottom: 10 },
  menuItem: { backgroundColor: '#f9f9f9', borderRadius: 12, marginBottom: 14, overflow: 'hidden' },
  itemPrice: { fontSize: 15, color: '#e67e22', marginRight: 8, alignSelf: 'center' },
  addButton: { borderRadius: 20, marginLeft: 4 },
});
