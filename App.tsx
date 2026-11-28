import React, {useState} from 'react';
import {View, StatusBar, StyleSheet, Alert} from 'react-native';
import SignUpScreen from './screens/SignUpScreen';
import LoginScreen from './screens/LoginScreen';
import {User} from './types';

const App = () => {
  // Which screen is showing. Starts on 'signup' (as required).
  const [screen, setScreen] = useState<'signup' | 'login'>('signup');

  // The array of user objects. Holds many users.
  const [users, setUsers] = useState<User[]>([]);

  const handleRegister = (newUser: User) => {
    const alreadyExists = users.some(
      u => u.email.toLowerCase() === newUser.email.toLowerCase(),
    );
    if (alreadyExists) {
      Alert.alert('This email is already registered');
      return;
    }
    setUsers([...users, newUser]); // add the new user to the array
    setScreen('login'); // show Login automatically
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      {screen === 'signup' ? (
        <SignUpScreen
          onRegister={handleRegister}
          onGoToLogin={() => setScreen('login')}
        />
      ) : (
        <LoginScreen users={users} onGoToSignUp={() => setScreen('signup')} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: StatusBar.currentHeight ?? 0,
  },
});

export default App;