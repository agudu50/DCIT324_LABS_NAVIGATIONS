import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

const TIMETABLE = [
  { id: '1', day: 'Monday', time: '08:00 – 10:00', course: 'DCIT 324', venue: 'CS Lab 1' },
  { id: '2', day: 'Tuesday', time: '10:00 – 12:00', course: 'DCIT 313', venue: 'CS Block A' },
  { id: '3', day: 'Wednesday', time: '14:00 – 16:00', course: 'MATH 355', venue: 'Science Hall 3' },
  { id: '4', day: 'Thursday', time: '08:00 – 10:00', course: 'DCIT 322', venue: 'CS Lab 2' },
  { id: '5', day: 'Friday', time: '12:00 – 14:00', course: 'DCIT 319', venue: 'ICT Lecture Hall' },
];

export default function TimetableScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My Timetable</Text>
      <FlatList
        data={TIMETABLE}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.day}>{item.day}</Text>
            <Text style={styles.time}>{item.time}</Text>
            <Text style={styles.detail}>{item.course} — {item.venue}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
  card: { paddingVertical: 10, borderBottomWidth: 1, borderColor: '#eee' },
  day: { fontSize: 15, fontWeight: '700' },
  time: { fontSize: 13, color: '#888', marginVertical: 2 },
  detail: { fontSize: 14, color: '#444' },
});
