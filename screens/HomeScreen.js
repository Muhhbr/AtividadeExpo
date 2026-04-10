import React from "react";
import { View, Text, StyleSheet, Image, ScrollView } from "react-native";
import ProductCard from "../components/ProductCard";
import Header from "../components/Header";

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>

      <Image
        source={require("../assets/banner.jpeg")}
        style={styles.banner}
      />

      <Text style={styles.title}>Elegância é Tradição</Text>
      <Text style={styles.subtitle2}>Imperium — Vestuário Clássico</Text>

      <Text style={styles.section}>Coleção Imperial</Text>

      <View style={styles.products}>
        <ProductCard
          title="Terno Sobretudo"
          price="R$ 1.200"
          image={require("../assets/suit.png")}
        />

        <ProductCard
          title="Camisa de Linho"
          price="R$ 350"
          image={require("../assets/shirt.jpeg")}
        />

        <ProductCard
          title="Relógio Clássico"
          price="R$ 990"
          image={require("../assets/watch.png")}
        />
      </View>

      

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111"
  },

  banner: {
    width: "100%",
    height: 220,
    marginTop: 20
  },

  title: {
    color: "#fff",
    fontSize: 24,
    textAlign: "center",
    marginTop: 20
  },

  subtitle2: {
    color: "#d4af37",
    textAlign: "center",
    marginBottom: 20
  },

  section: {
    color: "#fff",
    fontSize: 20,
    textAlign: "center",
    marginBottom: 10
  },

  products: {
    flexDirection: "row",
    justifyContent: "space-around",
    padding: 10
  }
});