import { StyleSheet, View } from "react-native";
import SearchBar from "../Components/SearchBar";
import WelcomeHeader from "../Components/WelcomeHeader";
const Home = () => {
  
  return (
    <View style={styles.container}>
   <WelcomeHeader/>
   <SearchBar/>
   </View>
  )
}

export default Home

const styles = StyleSheet.create({
  container : {padding : 30}
})




  