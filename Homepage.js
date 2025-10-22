import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ImageBackground } from 'react-native';

const Homepage = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcomeText}>Welcome to</Text>
        <Text style={styles.appTitle}>🎓 Student Management</Text>
        <Text style={styles.subtitle}>Manage your students efficiently</Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={[styles.card, styles.viewCard]} 
          onPress={() => navigation.navigate('StudentList')}
        >
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>👥</Text>
          </View>
          <Text style={styles.cardTitle}>View Students</Text>
          <Text style={styles.cardDescription}>Browse all registered students</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.card, styles.addCard]} 
          onPress={() => navigation.navigate('AddStudent')}
        >
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>➕</Text>
          </View>
          <Text style={styles.cardTitle}>Add Student</Text>
          <Text style={styles.cardDescription}>Register a new student</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Choose an option to get started</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
    padding: 20,
  },
  header: {
    marginTop: 60,
    marginBottom: 40,
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 18,
    color: '#7f8c8d',
    marginBottom: 5,
  },
  appTitle: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#95a5a6',
    fontStyle: 'italic',
  },
  buttonContainer: {
    flex: 1,
    justifyContent: 'center',
    gap: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 8,
    borderLeftWidth: 5,
  },
  viewCard: {
    borderLeftColor: '#3498db',
  },
  addCard: {
    borderLeftColor: '#2ecc71',
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#ecf0f1',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  icon: {
    fontSize: 40,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 14,
    color: '#7f8c8d',
    textAlign: 'center',
  },
  footer: {
    marginTop: 20,
    marginBottom: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#95a5a6',
    fontStyle: 'italic',
  },
});

export default Homepage;
