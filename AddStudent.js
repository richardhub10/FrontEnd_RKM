import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import axios from 'axios';

const AddStudent = () => {
  const [student, setStudent] = useState({
    student_id: '',
    full_name: '',
    course: '',
    year_level: '',
  });
  const [message, setMessage] = useState('');

  const handleChange = (name, value) => {
    setStudent({ ...student, [name]: value });
  };

  const handleSubmit = () => {
    axios.post('http://127.0.0.1:8000/api/students/', student)
      .then(() => {
        setMessage('Student added successfully!');
        setStudent({ student_id: '', full_name: '', course: '', year_level: '' });
      })
      .catch(() => setMessage('Error adding student.'));
  };

  return (
    <ScrollView style={styles.scrollView}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>📝 Add New Student</Text>
          <Text style={styles.headerSubtitle}>Fill in the student details below</Text>
        </View>

        <View style={styles.formContainer}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Student ID</Text>
            <TextInput 
              placeholder="Enter Student ID" 
              value={student.student_id} 
              onChangeText={v => handleChange('student_id', v)} 
              style={styles.input}
              placeholderTextColor="#999"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Full Name</Text>
            <TextInput 
              placeholder="Enter Full Name" 
              value={student.full_name} 
              onChangeText={v => handleChange('full_name', v)} 
              style={styles.input}
              placeholderTextColor="#999"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Course</Text>
            <TextInput 
              placeholder="Enter Course" 
              value={student.course} 
              onChangeText={v => handleChange('course', v)} 
              style={styles.input}
              placeholderTextColor="#999"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Year Level</Text>
            <TextInput 
              placeholder="Enter Year Level" 
              value={student.year_level} 
              onChangeText={v => handleChange('year_level', v)} 
              style={styles.input} 
              keyboardType="numeric"
              placeholderTextColor="#999"
            />
          </View>

          <TouchableOpacity style={styles.button} onPress={handleSubmit}>
            <Text style={styles.buttonText}>✓ Add Student</Text>
          </TouchableOpacity>

          {message ? (
            <View style={[styles.messageBox, message.includes('Error') ? styles.errorBox : styles.successBox]}>
              <Text style={styles.messageText}>{message}</Text>
            </View>
          ) : null}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    marginBottom: 30,
    marginTop: 20,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#7f8c8d',
  },
  formContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#34495e',
    marginBottom: 8,
  },
  input: {
    width: '100%',
    padding: 15,
    borderWidth: 2,
    borderColor: '#e0e6ed',
    borderRadius: 10,
    fontSize: 16,
    backgroundColor: '#f8f9fa',
    color: '#2c3e50',
  },
  button: {
    backgroundColor: '#3498db',
    paddingVertical: 16,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginTop: 10,
    shadowColor: '#3498db',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  messageBox: {
    marginTop: 20,
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
  },
  successBox: {
    backgroundColor: '#d4edda',
    borderColor: '#28a745',
  },
  errorBox: {
    backgroundColor: '#f8d7da',
    borderColor: '#dc3545',
  },
  messageText: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
    color: '#2c3e50',
  },
});

export default AddStudent;
