import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

const ANNOUNCEMENTS = [
  { id: '1', title: 'Semester Exams Schedule Released', date: '2026-07-20', body: 'The examination timetable for Semester 2 has been published. Check the portal.' },
  { id: '2', title: 'Library Extended Hours', date: '2026-07-18', body: 'The UG Balme Library will remain open until midnight during the exam period.' },
  { id: '3', title: 'Orientation for Fresh Students', date: '2026-07-15', body: 'All fresh students must attend orientation on Monday, 28th July at the Great Hall.' },
  { id: '4', title: 'Sports Gala 2026', date: '2026-07-10', body: 'The annual UG Sports Gala kicks off next week. Register your department team.' },
  { id: '5', title: 'Scholarship Applications Open', date: '2026-07-05', body: 'The university is accepting scholarship applications for the 2026/2027 academic year.' },
];

export default function AnnouncementsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Announcements</Text>
      <FlatList
        data={ANNOUNCEMENTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.date}>{item.date}</Text>
            <Text style={styles.body}>{item.body}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
  card: { borderBottomWidth: 1, borderColor: '#ddd', paddingVertical: 12 },
  title: { fontSize: 16, fontWeight: '600' },
  date: { fontSize: 12, color: '#888', marginVertical: 2 },
  body: { fontSize: 14, color: '#444' },
});
