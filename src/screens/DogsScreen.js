import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity,
         StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getDogs, deleteDog } from '../api/api';
import { useAuth } from '../context/AuthContext';

export default function DogsScreen({ navigation }) {
  const { signOut, user } = useAuth();
  const [dogs,    setDogs]    = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDogs = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getDogs();
      setDogs(data);
    } catch (err) {
      Alert.alert('Error', 'Could not load dogs');
    } finally {
      setLoading(false);
    }
  }, []);

  // Reload whenever this screen gets focused (e.g. after adding a dog)
  useFocusEffect(fetchDogs);

  async function handleDelete(id) {
    Alert.alert('Delete dog', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: async () => {
        await deleteDog(id);
        setDogs(prev => prev.filter(d => d.id !== id));
      }},
    ]);
  }

  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity onPress={signOut}>
          <Text style={{ color:'#EF4444', marginRight:8 }}>Logout</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation, signOut]);

  if (loading) return <ActivityIndicator style={{ flex:1 }} size="large" />;

  return (
    <View style={s.container}>
      <FlatList
        data={dogs}
        keyExtractor={d => String(d.id)}
        ListEmptyComponent={<Text style={s.empty}>No dogs yet. Add one!</Text>}
        renderItem={({ item }) => (
          <View style={s.card}>
            <TouchableOpacity style={{ flex:1 }}
              onPress={() => navigation.navigate('DogForm', { dog: item })}>
              <Text style={s.name}>{item.name}</Text>
              <Text style={s.sub}>{item.breed} · {item.age} yr{item.age !== 1 ? 's' : ''}</Text>
              {item.color ? <Text style={s.sub}>Color: {item.color}</Text> : null}
            </TouchableOpacity>
            <TouchableOpacity onPress={() => handleDelete(item.id)}>
              <Text style={s.del}>Delete</Text>
            </TouchableOpacity>
          </View>
        )}
      />
      <TouchableOpacity style={s.fab}
        onPress={() => navigation.navigate('DogForm', { dog: null })}>
        <Text style={s.fabText}>+ Add dog</Text>
      </TouchableOpacity>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex:1, backgroundColor:'#f8f8f8' },
  card:      { flexDirection:'row', alignItems:'center', backgroundColor:'#fff',
               margin:12, marginBottom:0, borderRadius:12, padding:16,
               shadowColor:'#000', shadowOpacity:0.06, shadowRadius:4, elevation:2 },
  name:      { fontSize:18, fontWeight:'600' },
  sub:       { color:'#666', marginTop:2 },
  del:       { color:'#EF4444', paddingLeft:12 },
  empty:     { textAlign:'center', marginTop:60, color:'#999', fontSize:16 },
  fab:       { margin:16, backgroundColor:'#4F46E5', borderRadius:12,
               padding:16, alignItems:'center' },
  fabText:   { color:'#fff', fontWeight:'600', fontSize:16 },
});