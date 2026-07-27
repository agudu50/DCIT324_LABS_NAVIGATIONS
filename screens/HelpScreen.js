import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const FAQS = [
  {
    id: '1',
    question: 'How do I register for courses?',
    answer: 'Log in to the student portal at ug.edu.gh, navigate to Course Registration, and select your courses for the semester.',
  },
  {
    id: '2',
    question: 'How can I contact my academic advisor?',
    answer: 'Visit your department office during working hours (Mon–Fri, 8am–5pm) or email the departmental secretary.',
  },
  {
    id: '3',
    question: 'What do I do if I miss an exam?',
    answer: 'Submit a written appeal with supporting documents to the Examinations Office within 48 hours of the missed exam.',
  },
];

export default function HelpScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Help & Support</Text>
      {FAQS.map((faq) => (
        <View key={faq.id} style={styles.card}>
          <Text style={styles.question}>{faq.question}</Text>
          <Text style={styles.answer}>{faq.answer}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, paddingTop: 24 },
  heading: { fontSize: 22, fontWeight: 'bold', marginBottom: 16 },
  card: { marginBottom: 16, borderBottomWidth: 1, borderColor: '#eee', paddingBottom: 12 },
  question: { fontSize: 15, fontWeight: '700', marginBottom: 4 },
  answer: { fontSize: 14, color: '#555', lineHeight: 20 },
});
