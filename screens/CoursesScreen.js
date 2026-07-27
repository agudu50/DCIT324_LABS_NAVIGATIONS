import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

const COURSES = [
  { id: '1', code: 'DCIT 324', title: 'Mobile Application Development', credits: 3 },
  { id: '2', code: 'DCIT 313', title: 'Software Engineering', credits: 3 },
  { id: '3', code: 'MATH 355', title: 'Numerical Analysis', credits: 3 },
  { id: '4', code: 'DCIT 322', title: 'Human Computer Interaction', credits: 2 },
  { id: '5', code: 'DCIT 319', title: 'Computer Networks', credits: 3 },
];

export default function CoursesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Courses</Text>
      <FlatList
        data={COURSES}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.code}>{item.code}</Text>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.credits}>{item.credits} Cr.</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 1, borderColor: '#eee' },
  code: { width: 90, fontSize: 13, fontWeight: '700', color: '#333' },
  title: { flex: 1, fontSize: 14, color: '#444' },
  credits: { fontSize: 13, color: '#888' },
});
