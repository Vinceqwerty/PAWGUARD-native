import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity,
         StyleSheet, Alert, ScrollView, ActivityIndicator } from 'react-native';
import { createDog, updateDog } from '../api/api';

const BREEDS = [
  { label:'Labrador',         value:'LAB' },
  { label:'German Shepherd',  value:'GER' },
  { label:'Bulldog',          value:'BUL' },
  { label:'Poodle',           value:'PUD' },
  { label:'Mixed',            value:'MIX' },
  { label:'Other',            value:'OTH' },
];

export default function DogFormScreen({ route, navigation }) {
  const existing = route.params?.dog;
  const [name,   setName]   = useState(existing?.name   ?? '');
  const [breed,  setBreed]  = useState(existing?.breed  ?? 'MIX');
  const [age,    setAge]    = useState(existing?.age    ? String(existing.age) : '');
  const [weight, setWeight] = useState(existing?.weight ? String(existing.weight) : '');
  const [color,  setColor]  = useState(existing?.color  ?? '');
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    if (!name || !age) return Alert.alert('Name and age are required');
    const payload = { name, breed, age: parseInt(age),
                      weight: weight ? parseFloat(weight) : null, color };
    setSaving(true);
    try {
      if (existing) {
        await updateDog(existing.id, payload);
      } else {
        await createDog(payload);
      }
      navigation.goBack();
    } catch (err) {
      Alert.alert('Error', JSON.stringify(err));
    } finally {
      setSaving(false);
    }
  }

  return (
    <ScrollView style={s.container} contentContainerStyle={{ paddingBottom:40 }}>
      <Text style={s.label}>Name *</Text>
      <TextInput style={s.input} value={name} onChangeText={setName} placeholder="Buddy" />

      <Text style={s.label}>Age (years) *</Text>
      <TextInput style={s.input} value={age} onChangeText={setAge}
        keyboardType="numeric" placeholder="3" />

      <Text style={s.label}>Breed</Text>
      <View style={s.breedRow}>
        {BREEDS.map(b => (
          <TouchableOpacity key={b.value}
            style={[s.chip, breed === b.value && s.chipActive]}
            onPress={() => setBreed(b.value)}>
            <Text style={[s.chipText, breed === b.value && s.chipTextActive]}>
              {b.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={s.label}>Weight (kg)</Text>
      <TextInput style={s.input} value={weight} onChangeText={setWeight}
        keyboardType="decimal-pad" placeholder="Optional" />

      <Text style={s.label}>Color</Text>
      <TextInput style={s.input} value={color} onChangeText={setColor}
        placeholder="Golden, black, etc." />

      <TouchableOpacity style={s.btn} onPress={handleSave} disabled={saving}>
        {saving
          ? <ActivityIndicator color="#fff" />
          : <Text style={s.btnText}>{existing ? 'Save changes' : 'Add dog'}</Text>}
      </TouchableOpacity>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container:     { flex:1, backgroundColor:'#fff', padding:20 },
  label:         { fontWeight:'600', marginBottom:6, marginTop:16, color:'#333' },
  input:         { borderWidth:1, borderColor:'#ddd', borderRadius:10,
                   padding:14, fontSize:16 },
  breedRow:      { flexDirection:'row', flexWrap:'wrap', gap:8, marginTop:4 },
  chip:          { borderWidth:1, borderColor:'#ddd', borderRadius:20,
                   paddingHorizontal:14, paddingVertical:8 },
  chipActive:    { backgroundColor:'#4F46E5', borderColor:'#4F46E5' },
  chipText:      { color:'#666', fontSize:14 },
  chipTextActive:{ color:'#fff' },
  btn:           { backgroundColor:'#4F46E5', borderRadius:12, padding:16,
                   alignItems:'center', marginTop:28 },
  btnText:       { color:'#fff', fontWeight:'600', fontSize:16 },
});