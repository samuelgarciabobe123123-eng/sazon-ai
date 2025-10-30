
import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TextInput, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Recipe } from '../data/recipes';
import { queryChat } from '../services/AIService'; // <-- IMPORTANTE: Usando el nuevo servicio

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  results?: Recipe[];
}

const ChatScreen = ({ navigation }) => {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: '¡Hola! Soy Sazón AI. Pídeme una receta. Por ejemplo: "búscame algo con pollo y arroz".', sender: 'ai' },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  const handleSend = async () => {
    if (inputText.trim() === '') return;

    const userMessage: Message = { id: Date.now().toString(), text: inputText, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // --- LLAMADA AL SERVICIO DE IA ---
    const { responseText, results } = await queryChat(inputText);
    
    const aiResponse: Message = {
      id: Date.now().toString() + 'ai',
      text: responseText,
      sender: 'ai',
      results: results,
    };
    
    setIsTyping(false);
    setMessages(prev => [...prev, aiResponse]);
    flatListRef.current?.scrollToEnd({ animated: true });
  };

  const renderItem = ({ item }: { item: Message }) => (
    <View style={[styles.messageContainer, item.sender === 'user' ? styles.userMessage : styles.aiMessage]}>
      <Text style={item.sender === 'user' ? styles.userMessageText : styles.aiMessageText}>
        {item.text}
      </Text>
      {item.results && item.results.map(recipe => (
        <TouchableOpacity 
          key={recipe.id} 
          style={styles.recipeCard}
          onPress={() => navigation.navigate('RecipeDetail', { recipeId: recipe.id })}
        >
          <Text style={styles.recipeTitle}>{recipe.title}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.messageList}
        ListFooterComponent={isTyping ? <ActivityIndicator style={{ margin: 10 }} /> : null}
      />
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Escribe tu petición..."
          onSubmitEditing={handleSend}
          editable={!isTyping}
        />
        <TouchableOpacity style={styles.sendButton} onPress={handleSend} disabled={isTyping}>
          <Text style={styles.sendButtonText}>Enviar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// ... (Los estilos permanecen iguales)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  messageList: {
    padding: 10,
  },
  messageContainer: {
    padding: 12,
    borderRadius: 15,
    marginBottom: 10,
    maxWidth: '85%',
  },
  userMessage: {
    backgroundColor: '#007bff',
    alignSelf: 'flex-end',
  },
  aiMessage: {
    backgroundColor: '#f0f0f0',
    alignSelf: 'flex-start',
  },
  userMessageText: {
    fontSize: 16,
    color: '#fff',
  },
  aiMessageText: {
    fontSize: 16,
    color: '#000',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: '#ccc',
  },
  input: {
    flex: 1,
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 15,
  },
  sendButton: {
    marginLeft: 10,
    padding: 10,
  },
  sendButtonText: {
    color: '#007bff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  recipeCard: {
    marginTop: 10,
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 8,
  },
  recipeTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007bff',
  },
});

export default ChatScreen;
