import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { useRouter } from "expo-router";
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity } from 'react-native';
import { auth } from "../firebaseConfig";


const Signup = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

   const handleSignup = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      Alert.alert("Success 🎉", "Account created successfully!");
      router.replace("/home");
    } catch (error) {
      if (error instanceof FirebaseError) {
        Alert.alert("Signup Error", error.message);
      } else {
        Alert.alert("Unknown Error", String(error));
      }
    }
  };

  return (
    
    <ScrollView contentContainerStyle={styles.container}
    keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.icon}>
        <FontAwesome6 name="book-open-reader" size={120} color="green" />

      </Text>
      <Text style={styles.logo}>iLearn</Text>
      <Text style={styles.tagline}>Learn Anywhere, Learn AnyTime.</Text>

       {/* Input fields */}
      
      <TextInput 
        style={styles.input} 
        placeholder="Email" 
        keyboardType="email-address"
         value={email}
        onChangeText={setEmail}
      />
      <TextInput 
        style={styles.input} 
        placeholder="Password" 
        secureTextEntry
         value={password}
        onChangeText={setPassword}
      />
      

      {/* Sign up button */}
      <TouchableOpacity style={styles.button} onPress={handleSignup}>
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>

      {/* divider */}
      
        <Text style={styles.footerText}> Already have an account? </Text>
      
       <TouchableOpacity style={[styles.button, {backgroundColor : 'grey', marginBottom : '15%'}]}>
       <Text style={styles.buttonText} onPress={() => router.push("/")}>Login Here</Text>
       </TouchableOpacity>
            

     
      </ScrollView>
    
  )
}

export default Signup

const styles = StyleSheet.create({
    container: {
    flexGrow: 1,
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
    marginTop : '15%'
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
    backgroundColor: "#4285F4",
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
  orText: {
    marginVertical: 20,
    fontSize: 14,
    color: "#666",
  },
  socialRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "60%",
    marginBottom: 20,
  },
  socialButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#eee",
    justifyContent: "center",
    alignItems: "center",
  },
  footerText: {
    marginTop: 10,
    fontSize: 14,
    color: "#666",
  },
  link: {
    color: "#4285F4",
    fontWeight: "bold",
  }, 
})