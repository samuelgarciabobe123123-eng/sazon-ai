
import React, 'useState', useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, Image } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { RECIPES, Recipe } from '../data/recipes';

const RecipeDetailScreen = ({ route, navigation }) => {
  const { recipeId } = route.params;
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const selectedRecipe = RECIPES.find(r => r.id === recipeId);
    if (selectedRecipe) {
      setRecipe(selectedRecipe);
      checkIsFavorite(selectedRecipe.id);
    }
  }, [recipeId]);

  const checkIsFavorite = async (id) => {
    const favoritesString = await AsyncStorage.getItem('favoriteRecipes');
    const favorites = favoritesString ? JSON.parse(favoritesString) : [];
    const isFav = favorites.some(favRecipe => favRecipe.id === id);
    setIsFavorite(isFav);
  };

  const toggleFavorite = async () => {
    if (!recipe) return;
    const favoritesString = await AsyncStorage.getItem('favoriteRecipes');
    let favorites = favoritesString ? JSON.parse(favoritesString) : [];

    if (isFavorite) {
      favorites = favorites.filter(favRecipe => favRecipe.id !== recipe.id);
      Alert.alert('¡Hecho!', 'Receta eliminada de favoritos.');
    } else {
      favorites.push(recipe);
      Alert.alert('¡Genial!', 'Receta guardada en favoritos.');
    }

    await AsyncStorage.setItem('favoriteRecipes', JSON.stringify(favorites));
    setIsFavorite(!isFavorite);
  };

  const addToShoppingList = async () => {
    if (!recipe) return;
    try {
      const shoppingListString = await AsyncStorage.getItem('shoppingList');
      let shoppingList = shoppingListString ? JSON.parse(shoppingListString) : [];
      
      const newItems = recipe.ingredients
        .filter(ingredient => !shoppingList.some(item => item.name === ingredient))
        .map(ingredient => ({ id: Date.now().toString() + ingredient, name: ingredient, checked: false }));

      if (newItems.length > 0) {
        const updatedList = [...shoppingList, ...newItems];
        await AsyncStorage.setItem('shoppingList', JSON.stringify(updatedList));
        Alert.alert('¡Éxito!', 'Ingredientes añadidos a tu lista de compras.');
      } else {
        Alert.alert('¡Atención!', 'Todos los ingredientes ya están en tu lista.');
      }
    } catch (e) {
      Alert.alert('Error', 'No se pudieron añadir los ingredientes.');
    }
  };

  if (!recipe) {
    return <View style={styles.container}><Text>Cargando receta...</Text></View>;
  }

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: recipe.image }} style={styles.recipeImage} />
      <View style={styles.detailsContainer}>
        <Text style={styles.title}>{recipe.title}</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ingredientes</Text>
          {recipe.ingredients.map((ingredient, index) => (
            <Text key={index} style={styles.ingredient}>- {ingredient}</Text>
          ))}
        </View>
        
        <TouchableOpacity style={styles.button} onPress={addToShoppingList}>
          <Text style={styles.buttonText}>Añadir Ingredientes a la Lista</Text>
        </TouchableOpacity>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Instrucciones</Text>
          {recipe.instructions.map((instruction, index) => (
            <Text key={index} style={styles.instruction}>{index + 1}. {instruction}</Text>
          ))}
        </View>
        
        <TouchableOpacity style={styles.button} onPress={toggleFavorite}>
          <Text style={styles.buttonText}>{isFavorite ? 'Quitar de Favoritos' : 'Guardar en Favoritos'}</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={[styles.button, styles.cookButton]} onPress={() => navigation.navigate('CookingMode', { recipeId: recipe.id })}>
          <Text style={styles.buttonText}>Iniciar Modo Cocina</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  recipeImage: {
    width: '100%',
    height: 250,
  },
  detailsContainer: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  ingredient: {
    fontSize: 16,
    marginBottom: 5,
  },
  instruction: {
    fontSize: 16,
    marginBottom: 10,
  },
  button: {
    backgroundColor: '#007bff',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },
  cookButton: {
    backgroundColor: '#28a745',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default RecipeDetailScreen;
