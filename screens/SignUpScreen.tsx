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
  onRegister: (user: User) => void;
  onGoToLogin: () => void;
};

const SignUpScreen = ({onRegister, onGoToLogin}: Props) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = () => {
    if (!fullName.trim() || !email.trim() || !password.trim()) {
      Alert.alert('Please fill in your name, email and password');
      return;
    }
    onRegister({
      fullName: fullName.trim(),
      email: email.trim(),
      dob: dob.trim(),
      phone: phone.trim(),
      password,
    });
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled">
      <TouchableOpacity onPress={onGoToLogin}>
        <Text style={styles.back}>←</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Sign up</Text>
      <Text style={styles.subtitle}>Create an account to continue</Text>

      <InputField
        label="Full Name"
        placeholder="Lois Becket"
        value={fullName}
        onChangeText={setFullName}
      />
      <InputField
        label="Email"
        placeholder="Loisbecket@gmail.com"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      <InputField
        label="Birth of date"
        placeholder="18/03/2024"
        value={dob}
        onChangeText={setDob}
      />
      <InputField
        label="Phone Number"
        placeholder="(454) 726-0592"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
      />
      <InputField
        label="Set Password"
        placeholder="Enter password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <AppButton title="Register" onPress={handleRegister} />

      <View style={styles.footer}>
        <Text style={styles.footerText}>Already have an account? </Text>
        <TouchableOpacity onPress={onGoToLogin}>
          <Text style={styles.link}>Login</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {padding: 24, paddingTop: 16},
  back: {fontSize: 24, color: '#111827', marginBottom: 16},
  title: {fontSize: 26, fontWeight: 'bold', color: '#111827'},
  subtitle: {fontSize: 12, color: '#6B7280', marginTop: 4, marginBottom: 24},
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
    marginBottom: 16,
  },
  footerText: {fontSize: 12, color: '#6B7280'},
  link: {fontSize: 12, color: '#2F6BEA', fontWeight: '600'},
});

export default SignUpScreen;