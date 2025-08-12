
import { View, StyleSheet } from 'react-native';
import { Text, Avatar, useTheme, Button, Divider } from 'react-native-paper';
import { useAuth } from '../components/AuthContext';

const ProfileScreen = () => {
  const { colors } = useTheme();
  const { user, logout } = useAuth();
  return (
    <View style={styles.container}>
      <View style={styles.avatarRow}>
        <Avatar.Text size={80} label={user?.email ? user.email[0].toUpperCase() : '?'} style={{ backgroundColor: colors.primary }} />
        <Text style={styles.email}>{user?.email}</Text>
      </View>
      <Divider style={{ marginVertical: 20 }} />
      <Button mode="outlined" onPress={logout} style={styles.logoutBtn} textColor={colors.primary}>
        Logout
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9', padding: 20, alignItems: 'center', justifyContent: 'center' },
  avatarRow: { alignItems: 'center', marginBottom: 16 },
  email: { marginTop: 12, fontWeight: 'bold', fontSize: 18 },
  logoutBtn: { marginTop: 20, borderRadius: 30, width: 160 },
});

export default ProfileScreen;
