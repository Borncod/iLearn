import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { useRouter } from "expo-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity } from 'react-native';
import { auth } from "../firebaseConfig";

const img1 = require('@/assets/images/login.png');

const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      Alert.alert("Welcome 🎉", "You are logged in!");
      router.replace("/home"); 
    } catch (error : any) {
      Alert.alert("Login Error", error.message);
    }
  };
  
  return (

    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.icon}>
        <FontAwesome6 name="book-open-reader" size={120} color="green" />

      </Text>
      <Text style={styles.logo}>iLearn</Text>
      <Text style={styles.tagline}>Learn Anywhere, Learn AnyTime.</Text>

       <TextInput
        style={styles.input}
        placeholder="Email "
        placeholderTextColor="#999"
        value={email}
        onChangeText={setEmail}
      />

      {/* Password Input */}
      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#999"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      {/* Login Button */}
      <TouchableOpacity style={[styles.button, {backgroundColor : 'blue'}]} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>
 {/* divider */}

  <Text style={styles.footerText}> Don’t have an account? </Text>

      <TouchableOpacity style={[styles.button, {backgroundColor : 'grey', marginBottom : '15%'}]}>
       <Text style={styles.buttonText} onPress={() => router.push("/signup")}>Sign Up</Text>
      </TouchableOpacity>
      
      


    </ScrollView>
    
  )
}

export default Login

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  tagline : {
    fontSize: 16,
    color: "#666",
    marginBottom: 40,
  },
  logo : {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",

  },
  icon : {
    textAlign : 'center',
    marginTop : '50%',
    
  },
    input: {
    width: "100%",
    height: 50,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: "#f9f9f9",
  },
  button: {
    width: "100%",
    height: 50,
    backgroundColor: "green",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  footerText: {
    marginTop: 10,
    fontSize: 14,
    color: "#666",
  },
})