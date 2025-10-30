
import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const WelcomeScreen = ({ navigation }) => {
  useEffect(() => {
    const checkFirstLaunch = async () => {
      try {
        const isFirstLaunch = await AsyncStorage.getItem('alreadyLaunched');
        if (isFirstLaunch === null) {
          AsyncStorage.setItem('alreadyLaunched', 'true');
          setTimeout(() => {
            navigation.replace('Login');
          }, 3000);
        } else {
          navigation.replace('Login');
        }
      } catch (e) {
        // Tratar error
      }
    };

    checkFirstLaunch();
  }, []);

  return (
    <View style={styles.container}>
      <Image source={require('../assets/logo.png')} style={styles.logo} />
      <Text style={styles.title}>Sazón AI</Text>
      <Text style={styles.subtitle}>Tu asistente de cocina inteligente</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  logo: {
    width: 150,
    height: 150,
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: '#666',
  },
});

export default WelcomeScreen;
