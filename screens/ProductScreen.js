import React from "react";
import { View, StyleSheet, FlatList, Text } from "react-native";

import ProductCard from "../components/ProductCard";
import products from "../components/data";

export default function ProductScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
      </View>
        <FlatList
          data={products}
          keyExtractor={(item) => item.id}
          numColumns={3}
          renderItem={({ item }) => (
            <View style={styles.product}>
              <ProductCard
                title={item.title}
                price={item.price}
                image={item.imagep}
                id={item.id}
                navigation={navigation}
              />
            </View>
          )}
        />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
  },

  product: {
    flex: 1,
    margin: 6,
  },

  texto:{
    color:"#fff",
  },
  
  header:{
    justifyContent: "center",
    alignItems: "center"
  },




});