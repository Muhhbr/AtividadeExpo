import React from "react";
import { View, Text, Image, StyleSheet, Button } from "react-native";
import { useNavigation } from '@react-navigation/native';

export default function ProductCard({ image, title, price, id }) {
  const navigation = useNavigation();
  return (
    <View style={styles.card}>
      <Image source={image} style={styles.image} />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.price}>{price}</Text>
      <Button
        title="Ver mais"
        onPress={() =>
          navigation.navigate("MoreProduct", {
            cod: id,
          })
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#222",
    padding: 10,
    borderRadius: 10,
    width: 110,
    alignItems: "center"
  },

  image: {
    width: 100,
    height: 100,
    borderRadius: 8
  },

  title: {
    color: "#fff",
    marginTop: 5,
    fontSize: 14
  },

  price: {
    color: "#d4af37",
    fontWeight: "bold"
  }
});