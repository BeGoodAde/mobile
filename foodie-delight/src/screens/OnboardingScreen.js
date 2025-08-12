import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Button, useTheme } from 'react-native-paper';

export default function OnboardingScreen({ navigation }) {
  const { colors } = useTheme();
  return (
    <View style={styles.container}>
      <Text variant="headlineLarge" style={[styles.title, { color: colors.primary }]}>Welcome to FoodieDelight!</Text>
      <Text variant="titleMedium" style={styles.subtitle}>Discover, order, and enjoy your favorite meals.</Text>
      <Button
        mode="contained"
        onPress={() => navigation.replace('Home')}
        style={styles.button}
        contentStyle={{ paddingVertical: 8 }}
      >
        Get Started
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff', padding: 24 },
  title: { fontWeight: 'bold', marginBottom: 16 },
  subtitle: { color: '#555', marginBottom: 32 },
  button: { borderRadius: 30, width: 200 },
});
