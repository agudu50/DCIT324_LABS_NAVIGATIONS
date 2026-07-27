import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

const EVENTS = [
  { id: '1', title: 'Freshers\' Ball 2026', date: '2026-08-02', description: 'Annual freshers\' ball held at the Great Hall. Dress code: smart casual. Doors open at 7pm.' },
  { id: '2', title: 'Hackathon: Build for Ghana', date: '2026-07-30', description: 'A 24-hour hackathon open to all CS students. Form teams of 3–5 and register by July 28.' },
  { id: '3', title: 'Career Fair 2026', date: '2026-08-05', description: 'Top companies recruiting on campus. Bring your CV and dress professionally.' },
  { id: '4', title: 'Tech Talk: AI in Africa', date: '2026-07-29', description: 'Guest lecture by Dr. Ama Owusu on the impact of AI on African economies. Room CS101, 2pm.' },
  { id: '5', title: 'Blood Donation Drive', date: '2026-07-31', description: 'The university health services is hosting a blood donation drive. Come save a life.' },
];

export default function FeedScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Campus Feed</Text>
      <FlatList
        data={EVENTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('EventDetails', { event: item })}
          >
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.date}>{item.date}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 12 },
  card: { paddingVertical: 12, borderBottomWidth: 1, borderColor: '#eee' },
  title: { fontSize: 16, fontWeight: '600' },
  date: { fontSize: 13, color: '#888', marginTop: 2 },
});
