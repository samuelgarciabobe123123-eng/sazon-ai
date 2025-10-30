
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { RECIPES, Recipe } from '../data/recipes';

const { width } = Dimensions.get('window');

const CookingModeScreen = ({ route, navigation }) => {
  const { recipeId } = route.params;
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const selectedRecipe = RECIPES.find(r => r.id === recipeId);
    if (selectedRecipe) {
      setRecipe(selectedRecipe);
    }
  }, [recipeId]);

  if (!recipe) {
    return <View style={styles.container}><Text>Cargando receta...</Text></View>;
  }

  const instructions = recipe.instructions;
  const totalSteps = instructions.length;

  const handleNext = () => {
    if (step < totalSteps - 1) {
      setStep(step + 1);
    } else {
      // Last step, maybe show a "Finish" alert or navigate back
      navigation.goBack();
    }
  };

  const handlePrev = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

  return (
    <View style={styles.container}>
      {/* Invisible touchable areas for navigation */}
      <TouchableOpacity style={styles.touchableAreaLeft} onPress={handlePrev} />
      <TouchableOpacity style={styles.touchableAreaRight} onPress={handleNext} />

      <View style={styles.header}>
        <Text style={styles.recipeTitle}>{recipe.title}</Text>
        <Text style={styles.stepCounter}>Paso {step + 1} de {totalSteps}</Text>
      </View>
      
      {/* Progress Bar */}
      <View style={styles.progressBarContainer}>
        <View style={{...styles.progressBar, width: `${((step + 1) / totalSteps) * 100}%`}} />
      </View>

      <View style={styles.instructionContainer}>
        <Text style={styles.instructionText}>{instructions[step]}</Text>
      </View>
      
      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={[styles.button, step === 0 && styles.disabledButton]} 
          onPress={handlePrev} 
          disabled={step === 0}
        >
          <Text style={styles.buttonText}>Anterior</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={handleNext}>
          <Text style={styles.buttonText}>
            {step === totalSteps - 1 ? 'Finalizar' : 'Siguiente'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
    justifyContent: 'space-between',
  },
  touchableAreaLeft: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: width / 2,
    zIndex: 1,
  },
  touchableAreaRight: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: width / 2,
    zIndex: 1,
  },
  header: {
    alignItems: 'center',
    marginTop: 20,
  },
  recipeTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#666',
  },
  stepCounter: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 5,
  },
  progressBarContainer: {
    height: 10,
    backgroundColor: '#eee',
    borderRadius: 5,
    overflow: 'hidden',
    marginTop: 20,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#007bff',
  },
  instructionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 10,
  },
  instructionText: {
    fontSize: 32,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 20,
    zIndex: 2,
  },
  button: {
    backgroundColor: '#007bff',
    paddingVertical: 15,
    borderRadius: 10,
    width: '48%',
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: '#ccc',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default CookingModeScreen;
