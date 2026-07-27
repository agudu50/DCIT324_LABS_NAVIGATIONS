import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function EventDetailsScreen({ route, navigation }) {
  const { event } = route.params;
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{event.title}</Text>
      <Text style={styles.date}>{event.date}</Text>
      <Text style={styles.description}>{event.description}</Text>
      <Button title="← Back" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 40 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 8 },
  date: { fontSize: 14, color: '#888', marginBottom: 16 },
  description: { fontSize: 16, color: '#444', lineHeight: 24, marginBottom: 24 },
});
