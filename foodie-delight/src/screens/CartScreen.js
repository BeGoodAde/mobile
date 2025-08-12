
import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, Button, List, Divider, useTheme, IconButton } from 'react-native-paper';
import { useCart } from '../components/CartContext';

export default function CartScreen({ navigation }) {
  const { colors } = useTheme();
  const { cart, removeFromCart, total } = useCart();
  return (
    <View style={styles.container}>
      <Text variant="headlineSmall" style={[styles.header, { color: colors.primary }]}>Your Cart</Text>
      <ScrollView>
        {cart.length === 0 && (
          <Text style={{ color: colors.text, textAlign: 'center', marginTop: 40 }}>Your cart is empty.</Text>
        )}
        {cart.map(item => (
          <Card key={item.id} style={styles.cartItem}>
            <Card.Content>
              <List.Item
                title={item.name}
                description={`x${item.quantity}`}
                right={() => (
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text style={styles.itemPrice}>${(item.price * item.quantity).toFixed(2)}</Text>
                    <IconButton icon="delete" size={20} onPress={() => removeFromCart(item.id)} />
                  </View>
                )}
                left={props => <List.Icon {...props} icon="food" color={colors.primary} />}
              />
            </Card.Content>
          </Card>
        ))}
      </ScrollView>
      <Divider style={{ marginVertical: 16 }} />
      <Text style={{ fontWeight: 'bold', fontSize: 18, marginBottom: 10, textAlign: 'right' }}>Total: ${total.toFixed(2)}</Text>
      <Button
        mode="contained"
        style={styles.checkoutButton}
        onPress={() => navigation.navigate('Payment')}
        contentStyle={{ paddingVertical: 8 }}
        disabled={cart.length === 0}
      >
        Proceed to Payment
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20 },
  header: { fontWeight: 'bold', marginBottom: 20 },
  cartItem: { marginBottom: 12, borderRadius: 10, overflow: 'hidden' },
  itemPrice: { fontSize: 15, color: '#e67e22', alignSelf: 'center', marginRight: 8 },
  checkoutButton: { borderRadius: 30, marginTop: 30 },
});
