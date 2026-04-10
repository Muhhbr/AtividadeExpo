import React, { useState } from "react";
import {View, Text, Image, StyleSheet, ScrollView, Pressable, Button} from "react-native";
import products from "../components/data";


export default function MoreScreen({route}){
  const {cod} = route.params;
  const produto = products.find(p => p.id === cod);
  const imagens =[
    produto.imagep,
    produto.images,
    produto.imaget,
    produto.imageq,
  ];

  const [lista, setLista] = useState(imagens);
  const trocar = (index) =>{
    const novaLista = [...lista];

    const temp = novaLista[0];
    novaLista[0] = novaLista[index];
    novaLista[index] = temp;

    setLista(novaLista);

  };

return(
  <ScrollView style={styles.container}>
    <View style={styles.imagecontainer}>
      <View>
        <Image source={lista[0]} style={styles.imageprin}/>
      </View>
      <View>
        {lista.slice(1).map((img, index) =>(
          <Pressable
            key={index}
            onPress={() => trocar(index + 1)} >
              <Image source={img} style={styles.image} />
          </Pressable>
        ))}
      </View>
    </View>
    <View style={styles.imagecontainer}>
      <Text style={styles.title}>{produto.title}</Text>
      <Text style={styles.price}>{produto.price}</Text>
    </View>
    <Button
      title="Adicionar ao Carrinho"
      color="#d4af37"
    />
  </ScrollView>
)
}

const styles = StyleSheet.create({
  imagecontainer:{
    flexDirection:"row",
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 8
  },
  imageprin: {
    width: 220,
    height: 300,
    borderRadius: 8
  },

  title: {
    color: "#fff",
    marginTop: 5,
    fontSize: 25
  },

  price: {
    color: "#d4af37",
    fontWeight: "bold",
    margin: 16,
  },

  container: {
    alignItems: "center",
    justifyContent: "center",
    flex:1,
    backgroundColor: "#111",

  }

})