import React, {useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import InputField from '../components/InputField';
import AppButton from '../components/AppButton';
import {User} from '../types';

type Props = {
  users: User[];
  onGoToSignUp: () => void;
};

const LoginScreen = ({users, onGoToSignUp}: Props) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    const match = users.find(
      u =>
        u.email.toLowerCase() === email.trim().toLowerCase() &&
        u.password === password,
    );

    if (match) {
      Alert.alert('User login successfully');
    } else {
      Alert.alert('User not found');
    }
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled">
      <Text style={styles.logo}>■ Logoipsum</Text>

      <Text style={styles.title}>Sign in to your{'\n'}Account</Text>
      <Text style={styles.subtitle}>Enter your email and password to log in</Text>

      <InputField
        label="Email"
        placeholder="Loisbecket@gmail.com"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      <InputField
        label="Password"
        placeholder="Enter password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity style={styles.forgotWrap}>
        <Text style={styles.forgot}>Forgot Password ?</Text>
      </TouchableOpacity>

      <AppButton title="Log In" onPress={handleLogin} />

      <View style={styles.orRow}>
        <View style={styles.line} />
        <Text style={styles.orText}>Or</Text>
        <View style={styles.line} />
      </View>

      <AppButton
        title="Continue with Google"
        variant="outline"
        icon="G"
        iconColor="#EA4335"
        onPress={() => {}}
      />
      <AppButton
        title="Continue with Facebook"
        variant="outline"
        icon="f"
        iconColor="#1877F2"
        onPress={() => {}}
      />

      <View style={styles.footer}>
        <Text style={styles.footerText}>Don't have an account? </Text>
        <TouchableOpacity onPress={onGoToSignUp}>
          <Text style={styles.link}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {padding: 24, paddingTop: 16},
  logo: {fontSize: 14, fontWeight: '700', color: '#2F6BEA', marginBottom: 28},
  title: {fontSize: 26, fontWeight: 'bold', color: '#111827'},
  subtitle: {fontSize: 12, color: '#6B7280', marginTop: 8, marginBottom: 24},
  forgotWrap: {alignSelf: 'flex-end', marginBottom: 4},
  forgot: {fontSize: 12, color: '#2F6BEA', fontWeight: '600'},
  orRow: {flexDirection: 'row', alignItems: 'center', marginVertical: 18},
  line: {flex: 1, height: 1, backgroundColor: '#E5E7EB'},
  orText: {marginHorizontal: 10, fontSize: 12, color: '#9CA3AF'},
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 28,
    marginBottom: 16,
  },
  footerText: {fontSize: 12, color: '#6B7280'},
  link: {fontSize: 12, color: '#2F6BEA', fontWeight: '600'},
});

export default LoginScreen;