
import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Camera, useCameraDevices } from 'react-native-vision-camera';
import { analyzeImage } from '../services/AIService'; // <-- IMPORTANTE: Usando el nuevo servicio

// ... (Vista de Permiso Denegado no cambia)
const PermissionDeniedView = () => (
    <View style={styles.container}><Text>Permission Denied</Text></View>
);

const CameraScreen = () => {
  const devices = useCameraDevices();
  const device = devices.back;
  const camera = useRef<Camera>(null);
  const navigation = useNavigation();

  const [hasPermission, setHasPermission] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const requestPermission = async () => {
      const status = await Camera.requestCameraPermission();
      setHasPermission(status === 'authorized');
    };
    requestPermission();
  }, []);

  const takePhoto = async () => {
    if (camera.current == null) return;
    setIsProcessing(true);
    try {
      const photo = await camera.current.takePhoto({});
      
      // --- LLAMADA AL SERVICIO DE IA ---
      const analysisResult = await analyzeImage(photo.path);
      setResult(analysisResult);

    } catch (e) {
      Alert.alert('Error', 'Hubo un problema con el análisis de la imagen.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (!hasPermission) return <PermissionDeniedView />;
  if (device == null) return <View style={styles.container}><Text>Cargando cámara...</Text></View>;

  if (isProcessing) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#007bff" />
        <Text style={styles.processingText}>Analizando en la nube de Sazón AI...</Text>
      </View>
    );
  }

  if (result) {
    return (
      <View style={styles.container}>
        <Text style={styles.resultTitle}>¡Ingrediente Identificado!</Text>
        <Text style={styles.resultIngredient}>{result.ingredient}</Text>
        <Text style={styles.suggestionText}>Te recomendamos preparar:</Text>
        <TouchableOpacity 
          style={styles.recipeCard}
          onPress={() => navigation.navigate('RecipeDetail', { recipeId: result.suggestion.id })}
        >
          <Text style={styles.recipeTitle}>{result.suggestion.title}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tryAgainButton} onPress={() => setResult(null)}>
          <Text style={styles.tryAgainButtonText}>Escanear Otro Ingrediente</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.cameraContainer}>
      <Camera ref={camera} style={StyleSheet.absoluteFill} device={device} isActive={true} photo={true} />
      <View style={styles.captureButtonContainer}>
        <TouchableOpacity style={styles.captureButton} onPress={takePhoto} />
      </View>
    </View>
  );
};

// ... (Los estilos permanecen iguales)
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20, backgroundColor: '#fff' },
  permissionTitle: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 10 },
  permissionText: { fontSize: 16, textAlign: 'center', color: '#666' },
  cameraContainer: { flex: 1 },
  captureButtonContainer: { position: 'absolute', bottom: 50, alignSelf: 'center' },
  captureButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'white',
    borderWidth: 5,
    borderColor: '#007bff',
  },
  processingText: { fontSize: 18, marginTop: 20, color: '#333' },
  resultTitle: { fontSize: 24, fontWeight: 'bold', marginBottom: 5 },
  resultIngredient: { fontSize: 20, color: '#007bff', marginBottom: 30 },
  suggestionText: { fontSize: 16, color: '#666', marginBottom: 10 },
  recipeCard: { backgroundColor: '#f0f0f0', padding: 20, borderRadius: 10, width: '100%', alignItems: 'center' },
  recipeTitle: { fontSize: 18, fontWeight: 'bold' },
  tryAgainButton: { marginTop: 30 },
  tryAgainButtonText: { fontSize: 16, color: '#007bff', fontWeight: 'bold' },
});


export default CameraScreen;
