import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Imperium é uma marca dedicada ao vestuário clássico e elegante,
        inspirada na tradição e na estética imperial.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
    justifyContent: "center",
    alignItems: "center",
    padding: 20
  },

  text: {
    color: "#fff",
    fontSize: 18,
    textAlign: "center"
  }
});