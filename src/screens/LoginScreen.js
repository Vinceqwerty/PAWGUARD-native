import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity,
         StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { useAuth } from '../context/AuthContext';

export default function LoginScreen({ navigation }) {
  const { signIn } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading,  setLoading]  = useState(false);

  async function handleLogin() {
    if (!username || !password) return Alert.alert('Fill in all fields');
    setLoading(true);
    try {
      await signIn(username, password);
      // Navigation handled automatically by App.js when user changes
    } catch (err) {
      Alert.alert('Login failed', err?.error || 'Check your credentials');
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={s.container}>
      <Text style={s.title}>🐶 DogApp</Text>
      <TextInput style={s.input} placeholder="Username"
        autoCapitalize="none" value={username} onChangeText={setUsername} />
      <TextInput style={s.input} placeholder="Password"
        secureTextEntry value={password} onChangeText={setPassword} />
      <TouchableOpacity style={s.btn} onPress={handleLogin} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={s.btnText}>Log in</Text>}
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate('Register')}>
        <Text style={s.link}>Don't have an account? Register</Text>
      </TouchableOpacity>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex:1, padding:24, justifyContent:'center', backgroundColor:'#fff' },
  title:     { fontSize:32, fontWeight:'700', textAlign:'center', marginBottom:32 },
  input:     { borderWidth:1, borderColor:'#ddd', borderRadius:10, padding:14,
               marginBottom:14, fontSize:16 },
  btn:       { backgroundColor:'#4F46E5', borderRadius:10, padding:16,
               alignItems:'center', marginTop:4 },
  btnText:   { color:'#fff', fontWeight:'600', fontSize:16 },
  link:      { textAlign:'center', marginTop:16, color:'#4F46E5' },
});