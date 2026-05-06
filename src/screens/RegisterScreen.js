// src/screens/RegisterScreen.js
import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Alert, ActivityIndicator
} from 'react-native';
import { useAuth } from '../context/AuthContext';

export default function RegisterScreen({ navigation }) {
  const { signUp } = useAuth();
  const [username, setUsername] = useState('');
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [confirm,  setConfirm]  = useState('');
  const [loading,  setLoading]  = useState(false);

  async function handleRegister() {
    if (!username || !password || !confirm) {
      return Alert.alert('Error', 'Username and password are required');
    }
    if (password !== confirm) {
      return Alert.alert('Error', 'Passwords do not match');
    }
    if (password.length < 6) {
      return Alert.alert('Error', 'Password must be at least 6 characters');
    }

    setLoading(true);
    try {
      await signUp(username, password, email);
      // AuthContext updates user → App.js automatically navigates to Dogs
    } catch (err) {
        console.log('Full error:', JSON.stringify(err));       // <-- add this
        console.log('Error keys:', Object.keys(err || {}));   // <-- and this
      const message = err?.username?.[0] || err?.error || 'Registration failed';
      Alert.alert('Error', message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={s.container}>
      <Text style={s.title}>Create account</Text>
      <Text style={s.subtitle}>Start tracking your dogs 🐾</Text>

      <TextInput
        style={s.input}
        placeholder="Username *"
        autoCapitalize="none"
        value={username}
        onChangeText={setUsername}
      />
      <TextInput
        style={s.input}
        placeholder="Email (optional)"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={s.input}
        placeholder="Password *"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      <TextInput
        style={s.input}
        placeholder="Confirm password *"
        secureTextEntry
        value={confirm}
        onChangeText={setConfirm}
      />

      <TouchableOpacity style={s.btn} onPress={handleRegister} disabled={loading}>
        {loading
          ? <ActivityIndicator color="#fff" />
          : <Text style={s.btnText}>Create account</Text>}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={s.link}>Already have an account? Log in</Text>
      </TouchableOpacity>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: 'center', backgroundColor: '#fff' },
  title:     { fontSize: 28, fontWeight: '700', textAlign: 'center', marginBottom: 6 },
  subtitle:  { fontSize: 15, color: '#888', textAlign: 'center', marginBottom: 32 },
  input:     {
    borderWidth: 1, borderColor: '#ddd', borderRadius: 10,
    padding: 14, fontSize: 16, marginBottom: 14,
  },
  btn:       {
    backgroundColor: '#4F46E5', borderRadius: 10,
    padding: 16, alignItems: 'center', marginTop: 4,
  },
  btnText:   { color: '#fff', fontWeight: '600', fontSize: 16 },
  link:      { textAlign: 'center', marginTop: 16, color: '#4F46E5' },
});