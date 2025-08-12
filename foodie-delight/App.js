

import { MD3LightTheme, MD3DarkTheme } from 'react-native-paper';
import { useColorScheme } from 'react-native';
import { AuthProvider } from './src/components/AuthContext';
import { CartProvider } from './src/components/CartContext';

const customLightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#e67e22',
    secondary: '#f1c40f',
    background: '#fff',
    surface: '#f9f9f9',
    onPrimary: '#fff',
    onSecondary: '#222',
    onBackground: '#222',
    onSurface: '#222',
  },
  fonts: {
    ...MD3LightTheme.fonts,
    bodyLarge: { ...MD3LightTheme.fonts.bodyLarge, fontFamily: 'System' },
    headlineLarge: { ...MD3LightTheme.fonts.headlineLarge, fontFamily: 'System' },
  },
};

const customDarkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#e67e22',
    secondary: '#f1c40f',
    background: '#181818',
    surface: '#232323',
    onPrimary: '#fff',
    onSecondary: '#fff',
    onBackground: '#fff',
    onSurface: '#fff',
  },
  fonts: {
    ...MD3DarkTheme.fonts,
    bodyLarge: { ...MD3DarkTheme.fonts.bodyLarge, fontFamily: 'System' },
    headlineLarge: { ...MD3DarkTheme.fonts.headlineLarge, fontFamily: 'System' },
  },
};

function App() {
  const scheme = useColorScheme();
  const theme = scheme === 'dark' ? customDarkTheme : customLightTheme;
  return (
    <>
      <Text style={{ color: 'red', fontWeight: 'bold' }}>[DEBUG] App.js mounted</Text>
      <AuthProvider>
        <Text style={{ color: 'red', fontWeight: 'bold' }}>[DEBUG] AuthProvider mounted</Text>
        <CartProvider>
          <Text style={{ color: 'red', fontWeight: 'bold' }}>[DEBUG] CartProvider mounted</Text>
          <PaperProvider theme={theme}>
            <Text style={{ color: 'red', fontWeight: 'bold' }}>[DEBUG] PaperProvider mounted</Text>
            <NavigationContainer>
              <Text style={{ color: 'red', fontWeight: 'bold' }}>[DEBUG] NavigationContainer mounted</Text>
              <RootNavigator />
            </NavigationContainer>
          </PaperProvider>
        </CartProvider>
      </AuthProvider>
    </>
  );
}

export default App;
// ...existing code...
