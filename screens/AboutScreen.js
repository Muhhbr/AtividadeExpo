import React from "react";
import { View, Text, Image, ScrollView, StyleSheet } from "react-native";

export default function AboutScreen() {
  return (
    <ScrollView style={styles.container}>

      <View style={styles.content}>

        <Text style={styles.intro}>
          Bem-vindo à Imperium, onde a elegância atemporal e a tradição do
          vestuário clássico se encontram. Criada com paixão pela arte do
          bem-vestir, nossa missão é oferecer as melhores peças para o homem
          sofisticado que valoriza estilo, qualidade e tradição.
        </Text>

        {/* BLOCO 1 */}
        <View style={styles.row}>

          <Image
            source={require("../assets/leao.jpg")}
            style={styles.image}
          />

          <View style={styles.textContainer}>
            <Text style={styles.title}>Nossa História</Text>
            <Text style={styles.text}>
              Inspirada pelas casas de moda europeias, a Imperium foi fundada
              com o desejo de levar a tradição do vestuário clássico para o
              homem moderno. Desde nossa fundação, buscamos a excelência em
              cada detalhe.
            </Text>
          </View>

        </View>

        {/* BLOCO 2 */}
        <View style={styles.row}>

          <View style={styles.textContainer}>
            <Text style={styles.title}>Artesanato e Qualidade</Text>
            <Text style={styles.text}>
              Cada peça da Imperium é cuidadosamente confeccionada por
              artesãos experientes, combinando técnicas tradicionais com um
              olhar moderno. Nosso compromisso é com a perfeição em cada
              costura.
            </Text>
          </View>

          <Image
            source={require("../assets/leao.jpg")}
            style={styles.image}
          />

        </View>

        {/* BLOCO 3 */}
        <View style={styles.row}>

          <Image
            source={require("../assets/leao.jpg")}
            style={styles.image}
          />

          <View style={styles.textContainer}>
            <Text style={styles.title}>Nosso Compromisso</Text>
            <Text style={styles.text}>
              Estamos dedicados a proporcionar uma experiência de luxo
              incomparável, com atendimento personalizado e atencioso. Na
              Imperium acreditamos que cada cliente merece vestir-se com
              máxima elegância.
            </Text>
          </View>

        </View>

      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#111"
  },

  content: {
    backgroundColor: "#111",
    padding: 20
  },

  intro: {
    fontSize: 16,
    color: "#fff",
    marginBottom: 30,
    lineHeight: 24,
    textAlign: "justify"
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 30
  },

  image: {
    width: 130,
    height: 130,
    borderRadius: 10,
    marginHorizontal: 10
  },

  textContainer: {
    flex: 1
  },

  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#fff"
  },

  text: {
    fontSize: 14,
    color: "#fff",
    textAlign: "justify",
    lineHeight: 20
  }

});