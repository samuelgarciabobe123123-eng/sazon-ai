
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput, Button, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useIsFocused } from '@react-navigation/native';

const ShoppingListScreen = () => {
  const [shoppingList, setShoppingList] = useState([]);
  const [newItem, setNewItem] = useState('');
  const isFocused = useIsFocused();

  const loadShoppingList = async () => {
    try {
      const listString = await AsyncStorage.getItem('shoppingList');
      const list = listString ? JSON.parse(listString) : [];
      setShoppingList(list);
    } catch (e) {
      Alert.alert('Error', 'No se pudo cargar la lista de compras.');
    }
  };

  useEffect(() => {
    if (isFocused) {
      loadShoppingList();
    }
  }, [isFocused]);

  const saveShoppingList = async (list) => {
    try {
      await AsyncStorage.setItem('shoppingList', JSON.stringify(list));
    } catch (e) {
      Alert.alert('Error', 'No se pudo guardar la lista de compras.');
    }
  };

  const toggleItem = (id) => {
    const updatedList = shoppingList.map((item) =>
      item.id === id ? { ...item, checked: !item.checked } : item
    );
    setShoppingList(updatedList);
    saveShoppingList(updatedList);
  };

  const addItem = () => {
    if (newItem.trim() === '') {
      Alert.alert('Atención', 'Por favor, escribe un ingrediente.');
      return;
    }
    const updatedList = [
      ...shoppingList,
      { id: Date.now().toString(), name: newItem, checked: false },
    ];
    setShoppingList(updatedList);
    saveShoppingList(updatedList);
    setNewItem('');
  };

  const clearCheckedItems = () => {
    const updatedList = shoppingList.filter((item) => !item.checked);
    setShoppingList(updatedList);
    saveShoppingList(updatedList);
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={() => toggleItem(item.id)}>
      <View style={styles.itemContainer}>
        <Text style={[styles.checkbox, item.checked && styles.checkedBox]}>
          {item.checked ? '✓' : ''}
        </Text>
        <Text style={[styles.itemText, item.checked && styles.itemChecked]}>
          {item.name}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de Compras</Text>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Añadir nuevo ingrediente..."
          value={newItem}
          onChangeText={setNewItem}
        />
        <Button title="Añadir" onPress={addItem} />
      </View>

      {shoppingList.length === 0 ? (
        <Text style={styles.emptyText}>Tu lista de compras está vacía.</Text>
      ) : (
        <FlatList
          data={shoppingList}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
        />
      )}
      
      <TouchableOpacity style={styles.clearButton} onPress={clearCheckedItems}>
        <Text style={styles.clearButtonText}>Limpiar Ingredientes Comprados</Text>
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
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginRight: 10,
  },
  itemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: '#007bff',
    marginRight: 15,
    textAlign: 'center',
    fontWeight: 'bold',
    color: '#fff',
  },
  checkedBox: {
    backgroundColor: '#007bff',
  },
  itemText: {
    fontSize: 18,
  },
  itemChecked: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  clearButton: {
    backgroundColor: '#dc3545',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  clearButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  emptyText: {
    fontSize: 16,
    textAlign: 'center',
    marginTop: 50,
    color: '#666',
  }
});

export default ShoppingListScreen;
