import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { StyleSheet, TextInput, View } from 'react-native';

const SearchBar = () => {
  return (
    <View style={styles.container}>
     <FontAwesome5 name="search" size={24} color="grey" />
     <TextInput placeholder='Search' style={{margin : 10}}/>
    </View>
  )
}

export default SearchBar

const styles = StyleSheet.create({
    container : {
        display : 'flex',
        flexDirection : 'row',
        backgroundColor : 'white',
        padding : 10,
        elevation : 2,
        marginTop : 10,
        alignItems : 'center',
        borderRadius : 10
    }
})

