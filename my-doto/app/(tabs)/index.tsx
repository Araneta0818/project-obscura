import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  TextInput,
  Pressable,
  Text,
  Alert,
  StyleSheet
} from "react-native";

import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";


export default function HomeScreen() {
  const [inputText, setInputText] = useState("");

  const saveToFirebase = async () => {
    if (!inputText.trim()) {
      Alert.alert("Error", "Please enter text");
      return;
    }

    try {
      await addDoc(collection(db, "users"), {
        text: inputText,
        createdAt: new Date()
      });

      Alert.alert("Success", "Saved to Firebase!");
      setInputText("");
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Failed to save");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.center}>

        <TextInput
          style={styles.input}
          placeholder="Enter text"
          placeholderTextColor="#ccc"
          value={inputText}
          onChangeText={setInputText}
        />

        <Pressable style={styles.button} onPress={saveToFirebase}>
          <Text style={{ fontWeight: "bold" }}>Save to Firebase</Text>
        </Pressable>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black"
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    width: "100%"
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#888",
    borderRadius: 6,
    padding: 12,
    marginBottom: 20,
    color: "white",
    backgroundColor: "#222"
  },
  button: {
    backgroundColor: "#c7e70ed0",
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 6
  }
});