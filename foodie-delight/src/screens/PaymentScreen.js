import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, TextInput, Button, useTheme, Snackbar, ActivityIndicator } from 'react-native-paper';
import { useCart } from '../components/CartContext';
import api from '../api/api';

export default function PaymentScreen({ navigation }) {
  const { colors } = useTheme();
  const { cart, total, clearCart } = useCart();
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState('');

  const handlePayment = async () => {
    if (!cardNumber || !expiry || !cvc) {
      setSnackbar('Please fill in all fields');
      return;
    }
    setLoading(true);
    try {
      // Simulate payment processing
      await new Promise(res => setTimeout(res, 1500));
      // Create order in backend
      await api.post('/api/orders', {
        items: cart.map(i => ({ id: i.id, name: i.name, quantity: i.quantity, price: i.price })),
        total,
        payment: { cardNumber: '**** **** **** ' + cardNumber.slice(-4) }
      });
      clearCart();
      setSnackbar('Payment successful! Order placed.');
      setTimeout(() => navigation.navigate('Orders'), 1200);
    } catch (e) {
      setSnackbar('Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text variant="headlineSmall" style={{ color: colors.primary, marginBottom: 20 }}>Payment</Text>
      <TextInput
        label="Card Number"
        value={cardNumber}
        onChangeText={setCardNumber}
        keyboardType="number-pad"
        style={styles.input}
        maxLength={19}
      />
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <TextInput
          label="Expiry (MM/YY)"
          value={expiry}
          onChangeText={setExpiry}
          style={[styles.input, { flex: 1 }]}
          maxLength={5}
        />
        <TextInput
          label="CVC"
          value={cvc}
          onChangeText={setCvc}
          keyboardType="number-pad"
          style={[styles.input, { flex: 1 }]}
          maxLength={4}
        />
      </View>
      <Button
        mode="contained"
        style={styles.payButton}
        onPress={handlePayment}
        loading={loading}
        disabled={loading}
        contentStyle={{ paddingVertical: 8 }}
      >
        Pay ${total.toFixed(2)}
      </Button>
      <Snackbar visible={!!snackbar} onDismiss={() => setSnackbar('')}>{snackbar}</Snackbar>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 20, justifyContent: 'center' },
  input: { marginBottom: 16, backgroundColor: '#f9f9f9' },
  payButton: { borderRadius: 30, marginTop: 20 },
});
