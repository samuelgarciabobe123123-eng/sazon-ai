
import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Switch, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const OnboardingScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [familyMembers, setFamilyMembers] = useState('');
  const [allergies, setAllergies] = useState('');
  const [preferences, setPreferences] = useState('');
  const [isVegan, setIsVegan] = useState(false);
  const [isVegetarian, setIsVegetarian] = useState(false);

  const handleCompleteProfile = async () => {
    if (!name || !email || !password) {
      Alert.alert('Error', 'Por favor, completa tu nombre, correo y contraseña.');
      return;
    }

    const userData = {
      name,
      email,
      password, // Nota: ¡Nunca guardes contraseñas en texto plano en una app real!
      profile: {
        familyMembers,
        allergies,
        preferences,
        isVegan,
        isVegetarian,
      },
    };

    try {
      await AsyncStorage.setItem('userData', JSON.stringify(userData));
      await AsyncStorage.setItem('userToken', 'dummy-token');
      // Recargar el navegador para ir a la pantalla principal
      navigation.navigate('Dashboard');
    } catch (e) {
      Alert.alert('Error', 'No se pudo guardar el perfil.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Crea tu Perfil</Text>
      <TextInput style={styles.input} placeholder="Tu Nombre" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="Correo electrónico" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
      <TextInput style={styles.input} placeholder="Contraseña" value={password} onChangeText={setPassword} secureTextEntry />
      <Text style={styles.subtitle}>Perfil Familiar</Text>
      <TextInput style={styles.input} placeholder="Número de miembros en la familia" value={familyMembers} onChangeText={setFamilyMembers} keyboardType="numeric" />
      <TextInput style={styles.input} placeholder="Alergias (separadas por comas)" value={allergies} onChangeText={setAllergies} />
      <View style={styles.switchContainer}>
        <Text>Vegano</Text>
        <Switch value={isVegan} onValueChange={setIsVegan} />
      </View>
      <View style={styles.switchContainer}>
        <Text>Vegetariano</Text>
        <Switch value={isVegetarian} onValueChange={setIsVegetarian} />
      </View>
      <Button title="Guardar y Empezar a Cocinar" onPress={handleCompleteProfile} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 10,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 10,
    marginBottom: 15,
    paddingHorizontal: 15,
    fontSize: 16,
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
});

export default OnboardingScreen;
