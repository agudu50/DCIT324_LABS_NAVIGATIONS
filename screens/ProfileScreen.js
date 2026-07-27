import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

// Shared profile state lifted via context would be ideal in a real app;
// for the lab we use a module-level ref so EditProfile can update it.
export let profileData = {
  name: 'John Doe',
  indexNumber: '10912345',
  programme: 'BSc Computer Science',
  level: '300',
  bio: 'A passionate computer science student at UG.',
};

export default function ProfileScreen({ navigation }) {
  const [profile, setProfile] = useState({ ...profileData });

  const handleEditReturn = (updated) => {
    profileData = { ...profileData, ...updated };
    setProfile({ ...profileData });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Profile</Text>
      <Text style={styles.label}>Name</Text>
      <Text style={styles.value}>{profile.name}</Text>
      <Text style={styles.label}>Index Number</Text>
      <Text style={styles.value}>{profile.indexNumber}</Text>
      <Text style={styles.label}>Programme</Text>
      <Text style={styles.value}>{profile.programme}</Text>
      <Text style={styles.label}>Level</Text>
      <Text style={styles.value}>{profile.level}</Text>
      <Text style={styles.label}>Bio</Text>
      <Text style={styles.value}>{profile.bio}</Text>
      <View style={styles.button}>
        <Button
          title="Edit Profile"
          onPress={() =>
            navigation.navigate('EditProfile', {
              name: profile.name,
              bio: profile.bio,
              programme: profile.programme,
              onSave: handleEditReturn,
            })
          }
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 40 },
  heading: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  label: { fontSize: 13, color: '#888', marginTop: 12 },
  value: { fontSize: 17, fontWeight: '500', marginTop: 2 },
  button: { marginTop: 32 },
});
