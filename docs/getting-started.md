// App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './screens/HomeScreen';
import CourseScreen from './screens/CourseScreen';
import QuizScreen from './screens/QuizScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Accueil">
        <Stack.Screen name="Accueil" component={HomeScreen} />
        <Stack.Screen name="Cours" component={CourseScreen} />
        <Stack.Screen name="Quiz" component={QuizScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// screens/HomeScreen.js
import React from 'react';
import { View, Text, Button } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Bienvenue sur CryptoLearn 🚀</Text>
      <Button title="Commencer le cours" onPress={() => navigation.navigate('Cours')} />
    </View>
  );
}

// screens/CourseScreen.js
import React from 'react';
import { View, Text, Button, ScrollView } from 'react-native';

export default function CourseScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Text style={{ fontSize: 20, marginBottom: 10 }}>Chapitre 1 : La Blockchain</Text>
      <Text style={{ marginBottom: 20 }}>
        Une blockchain est comme un carnet partagé. Chaque fois qu’une transaction est faite, elle est ajoutée à la chaîne. Une fois ajoutée, personne ne peut la modifier.
      </Text>
      <Text style={{ fontStyle: 'italic', marginBottom: 20 }}>
        📘 Exemple : Imagine une feuille de classe où tout le monde voit les notes et personne ne peut tricher !
      </Text>
      <Button title="Faire le Quiz" onPress={() => navigation.navigate('Quiz')} />
    </ScrollView>
  );
}

// screens/QuizScreen.js
import React, { useState } from 'react';
import { View, Text, Button } from 'react-native';

export default function QuizScreen() {
  const [answered, setAnswered] = useState(false);
  const [correct, setCorrect] = useState(false);

  const handleAnswer = (isCorrect) => {
    setCorrect(isCorrect);
    setAnswered(true);
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 18, marginBottom: 10 }}>
        📍 Question : Que représente une blockchain ?
      </Text>
      <Button title="Un tableau Excel" onPress={() => handleAnswer(false)} />
      <Button title="Un carnet partagé et sécurisé" onPress={() => handleAnswer(true)} />
      <Button title="Un serveur central" onPress={() => handleAnswer(false)} />

      {answered && (
        <Text style={{ marginTop: 20, fontSize: 16, color: correct ? 'green' : 'red' }}>
          {correct ? '✅ Bonne réponse !' : '❌ Mauvaise réponse. Réessaie !'}
        </Text>
      )}
    </View>
  );
}
