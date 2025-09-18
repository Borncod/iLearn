import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useRouter } from "expo-router";
import { signOut } from "firebase/auth";
import { StyleSheet, Text, View } from "react-native";
import { auth } from "../firebaseConfig";

const WelcomeHeader = () => {
  const router = useRouter();
   const handleLogout = async () => {
    await signOut(auth);
    router.replace("/"); // back to login
  };

  const firstName =auth.currentUser?.email.toUpperCase();
  return (
   <View style={styles.container}>

    <View>
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Hello 👋</Text>
      <Text style={{fontSize : '28', fontWeight : 'bold'}}>{firstName}</Text>
      </View>

      <View>
         <Text style={[styles.icon,{borderRadius : 100}]}>
        <FontAwesome name="user-circle" size={24} color="black" />
      </Text>
      </View>

      {/* <Button title="Logout" onPress={handleLogout} /> */}
    </View>
  )
}

export default WelcomeHeader

const styles = StyleSheet.create({
  container : {
    display : 'flex',
    flexDirection : 'row',
    justifyContent : 'space-between',
    alignItems : 'center',
    },
    
})