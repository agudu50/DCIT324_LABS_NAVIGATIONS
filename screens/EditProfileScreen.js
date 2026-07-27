import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function EditProfileScreen({ route, navigation }) {
  const { name, bio, programme, onSave } = route.params;
  const [localName, setLocalName] = useState(name);
  const [localBio, setLocalBio] = useState(bio);
  const [localProgramme, setLocalProgramme] = useState(programme);

  const handleSave = () => {
    onSave({ name: localName, bio: localBio, programme: localProgramme });
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Edit Profile</Text>
      <Text style={styles.label}>Name</Text>
      <TextInput style={styles.input} value={localName} onChangeText={setLocalName} />
      <Text style={styles.label}>Bio</Text>
      <TextInput style={styles.input} value={localBio} onChangeText={setLocalBio} />
      <Text style={styles.label}>Programme</Text>
      <TextInput style={styles.input} value={localProgramme} onChangeText={setLocalProgramme} />
      <Button title="Save" onPress={handleSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 40 },
  heading: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  label: { fontSize: 14, color: '#555', marginBottom: 4, marginTop: 12 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, padding: 10, fontSize: 16 },
});
