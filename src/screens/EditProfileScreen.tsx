
import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Switch, Alert, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

const EditProfileScreen = () => {
  const [userData, setUserData] = useState(null);
  const [familyMembers, setFamilyMembers] = useState('');
  const [allergies, setAllergies] = useState('');
  const [isVegan, setIsVegan] = useState(false);
  const [isVegetarian, setIsVegetarian] = useState(false);
  const navigation = useNavigation();

  // Cargar los datos del usuario cuando la pantalla se monta
  useEffect(() => {
    const loadUserData = async () => {
      try {
        const dataString = await AsyncStorage.getItem('userData');
        if (dataString) {
          const data = JSON.parse(dataString);
          setUserData(data);
          // Rellenar el formulario con los datos existentes
          setFamilyMembers(data.profile?.familyMembers || '');
          setAllergies(data.profile?.allergies || '');
          setIsVegan(data.profile?.isVegan || false);
          setIsVegetarian(data.profile?.isVegetarian || false);
        }
      } catch (e) {
        Alert.alert('Error', 'No se pudieron cargar los datos del perfil.');
      }
    };
    loadUserData();
  }, []);

  const handleSaveChanges = async () => {
    if (!userData) {
      Alert.alert('Error', 'No se encontraron datos de usuario para actualizar.');
      return;
    }

    const updatedProfile = {
      ...userData.profile,
      familyMembers,
      allergies,
      isVegan,
      isVegetarian,
    };

    const updatedUserData = {
      ...userData,
      profile: updatedProfile,
    };

    try {
      await AsyncStorage.setItem('userData', JSON.stringify(updatedUserData));
      Alert.alert('¡Éxito!', 'Tu perfil ha sido actualizado.');
      navigation.goBack(); // Regresar a la pantalla de perfil
    } catch (e) {
      Alert.alert('Error', 'No se pudo guardar la información.');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Editar Perfil Familiar</Text>
      
      <Text style={styles.label}>Número de miembros en la familia</Text>
      <TextInput 
        style={styles.input} 
        value={familyMembers} 
        onChangeText={setFamilyMembers} 
        keyboardType="numeric"
        placeholder="Ej: 4"
      />

      <Text style={styles.label}>Alergias (separadas por comas)</Text>
      <TextInput 
        style={styles.input} 
        value={allergies} 
        onChangeText={setAllergies}
        placeholder="Ej: Maní, Mariscos"
      />

      <View style={styles.switchContainer}>
        <Text style={styles.label}>¿La dieta es vegana?</Text>
        <Switch value={isVegan} onValueChange={setIsVegan} />
      </View>
      
      <View style={styles.switchContainer}>
        <Text style={styles.label}>¿La dieta es vegetariana?</Text>
        <Switch value={isVegetarian} onValueChange={setIsVegetarian} />
      </View>

      <Button title="Guardar Cambios" onPress={handleSaveChanges} />
    </ScrollView>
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
    textAlign: 'center',
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    color: '#333',
  },
  input: {
    width: '100%',
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 10,
    marginBottom: 20,
    paddingHorizontal: 15,
    fontSize: 16,
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
});

export default EditProfileScreen;
