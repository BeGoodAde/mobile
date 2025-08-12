

import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, Avatar, useTheme, Divider, ActivityIndicator, Snackbar } from 'react-native-paper';
import api from '../api/api';

const OrdersScreen = () => {
  const { colors } = useTheme();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showError, setShowError] = useState(false);

  useEffect(() => {
    setLoading(true);
    api.get('/api/orders')
      .then(res => {
        setOrders(res.data);
        setLoading(false);
      })
      .catch(err => {
        setError('Failed to load orders');
        setShowError(true);
        setLoading(false);
      });
  }, []);

  return (
    <View style={styles.container}>
      <Text variant="headlineSmall" style={[styles.header, { color: colors.primary }]}>Your Orders</Text>
      {loading ? (
        <ActivityIndicator animating={true} color={colors.primary} style={{ marginTop: 40 }} />
      ) : (
        <ScrollView>
          {orders.map(order => (
            <Card key={order.id} style={styles.orderCard}>
              <Card.Title
                title={order.restaurant}
                subtitle={`Ordered on ${order.date}`}
                left={props => <Avatar.Icon {...props} icon="food" color={colors.primary} style={{ backgroundColor: colors.surface }} />}
              />
              <Card.Content>
                <Text style={styles.items}>{order.items}</Text>
                <Text style={styles.total}>Total: ${order.total.toFixed(2)}</Text>
              </Card.Content>
            </Card>
          ))}
          {orders.length === 0 && (
            <Text style={{ color: colors.text, textAlign: 'center', marginTop: 40 }}>No orders yet.</Text>
          )}
        </ScrollView>
      )}
      <Snackbar visible={showError} onDismiss={() => setShowError(false)}>{error}</Snackbar>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9', padding: 20 },
  header: { fontWeight: 'bold', marginBottom: 20 },
  orderCard: { marginBottom: 16, borderRadius: 16, overflow: 'hidden' },
  items: { marginBottom: 8, color: '#555' },
  total: { fontWeight: 'bold', color: '#e67e22' },
});

export default OrdersScreen;
