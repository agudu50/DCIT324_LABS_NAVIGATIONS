import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>About Campus Connect</Text>
      <Text style={styles.description}>
        Campus Connect is a simple student companion app for UG students to stay updated
        on campus news, courses, timetables, and more.
      </Text>
      <Text style={styles.label}>Developer</Text>
      <Text style={styles.value}>John Doe</Text>
      <Text style={styles.label}>Student ID</Text>
      <Text style={styles.value}>10912345</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 40 },
  heading: { fontSize: 24, fontWeight: 'bold', marginBottom: 16 },
  description: { fontSize: 15, color: '#444', marginBottom: 24, lineHeight: 22 },
  label: { fontSize: 13, color: '#888', marginTop: 12 },
  value: { fontSize: 17, fontWeight: '600', marginTop: 2 },
});
