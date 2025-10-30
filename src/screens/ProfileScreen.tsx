
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation, useIsFocused } from '@react-navigation/native';


const ProfileScreen = () => {
  const [userData, setUserData] = useState(null);
  const navigation = useNavigation();
  const isFocused = useIsFocused();

  const fetchUserData = async () => {
    try {
      const userDataString = await AsyncStorage.getItem('userData');
      if (userDataString) {
        setUserData(JSON.parse(userDataString));
      }
    } catch (e) {
      Alert.alert('Error', 'No se pudieron cargar los datos del perfil.');
    }
  };

  useEffect(() => {
    if (isFocused) {
      fetchUserData(); // Recarga los datos cada vez que la pantalla se enfoca
    }
  }, [isFocused]);

  const handleLogout = async () => {
    try {
      await AsyncStorage.multiRemove(['userToken', 'userData', 'favoriteRecipes', 'shoppingList']);
      navigation.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      });
    } catch (e) {
      Alert.alert('Error', 'No se pudo cerrar la sesión.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tu Perfil</Text>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Información del Usuario</Text>
        <Text style={styles.field}>Nombre: {userData?.name || 'Cargando...'}</Text>
        <Text style={styles.field}>Correo: {userData?.email || 'Cargando...'}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Perfil Familiar</Text>
        <Text style={styles.field}>Miembros en la familia: {userData?.profile?.familyMembers || 'No definido'}</Text>
        <Text style={styles.field}>Alergias: {userData?.profile?.allergies || 'Ninguna'}</Text>
        <TouchableOpacity 
          style={styles.button}
          onPress={() => navigation.navigate('EditProfile')}
        >
          <Text style={styles.buttonText}>Editar Perfil Familiar</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={[styles.button, styles.logoutButton]} onPress={handleLogout}>
        <Text style={styles.logoutButtonText}>Cerrar Sesión</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  field: {
    fontSize: 16,
    marginBottom: 5,
    color: '#333'
  },
  button: {
    backgroundColor: '#f0f0f0',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#333',
    fontSize: 16,
    fontWeight: 'bold',
  },
  logoutButton: {
    backgroundColor: '#dc3545',
  },
  logoutButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  }
});

export default ProfileScreen;
