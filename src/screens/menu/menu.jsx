import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { styles } from "./menu.style.js";
import icons from "../../constants/icons.js";

function Menu({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.containerCapa}>
        <Image source={icons.capa1} style={styles.foto} resizeMode="contain" />
        <Text style={styles.titulo}>Restaurante</Text>
        <Text style={styles.subtitulo}>Selecione uma opção</Text>
      </View>

      <View style={styles.containerBotoes}>
        <TouchableOpacity
          style={styles.botaoSecundario}
          onPress={() => navigation.navigate("cardapio")}>
          <Text style={styles.textoBotaoSecundario}>Cardápio</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botaoSecundario}
          onPress={() => navigation.navigate("copa")}>
          <Text style={styles.textoBotaoSecundario}>Ver setor Copa</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.botaoSecundario}
          onPress={() => navigation.navigate("cozinha")}>
          <Text style={styles.textoBotaoSecundario}>Ver setor Cozinha</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
        style={styles.botaoSair}
        onPress={() => navigation.replace("login")}>
        <Text style={styles.botaoSairTexto}>Sair</Text>
      </TouchableOpacity>
      </View>
    </View>
  );
}

export default Menu;
