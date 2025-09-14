import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, View, Button, ActivityIndicator, FlatList, Image } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [keyword, setKeyword] = useState('');
  const [repo, setRepo] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleFetch = () => {
    fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${keyword}`)
      .then(response => {
        if (!response.ok)
          throw new Error("Erroria fetching kanssa" + response.statusText);
        return response.json()
      })
      .then(data => {
        setRepo(data.meals)
        { console.log(data.meals[0].strMealThumb) }
      })
      .catch(err => console.error(err));
  }

  return (
    <View style={styles.container}>
      <View style={{ flex: 1, marginTop: 50 }} />
      <TextInput placeholder='keyword' value={keyword} onChangeText={text => setKeyword(text)}></TextInput>
      <Button title='Find' onPress={handleFetch} />
      {loading && <ActivityIndicator size='large' />}
      <FlatList
        data={repo}
        keyExtractor={(item) => item.idMeal}
        renderItem={({ item }) =>
          <View style={{ flex: 1.5,borderBottomWidth:1, alignItems:'center' }}>
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>{item.strMeal}</Text>
          <Image source={{uri: item.strMealThumb}} style={{height:200, width:200}} />
          <View  />
          </View>}/>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
