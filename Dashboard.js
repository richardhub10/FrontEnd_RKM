import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Homepage from './Homepage';
import StudentList from './StudentList';
import AddStudent from './AddStudent';

const Stack = createNativeStackNavigator();

const Dashboard = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Homepage"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#3498db',
          },
          headerTintColor: '#ffffff',
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 20,
          },
          headerShadowVisible: true,
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen 
          name="Homepage" 
          component={Homepage} 
          options={{
            title: '🎓 Student Management',
            headerStyle: {
              backgroundColor: '#2c3e50',
            },
          }}
        />
        <Stack.Screen 
          name="StudentList" 
          component={StudentList} 
          options={{
            title: '👥 Student List',
          }}
        />
        <Stack.Screen 
          name="AddStudent" 
          component={AddStudent} 
          options={{
            title: '➕ Add Student',
            headerStyle: {
              backgroundColor: '#2ecc71',
            },
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Dashboard;
