import React, { useState } from "react";
import { View, ScrollView, Image, TouchableOpacity, Text } from "react-native";
import { styles } from "./copa.style";
import OrdemProducao from "../../components/ordem/ordem";
import { ordensCopa } from "../../constants/dados";
import icons from "../../constants/icons";

export default function Copa({ navigation }) {
  const [ordens, setOrdens] = useState(ordensCopa);

  function atualizarStatus(id) {
    setOrdens((anterior) =>
      anterior.map((o) =>
        o.id === id ? { ...o, status: proximoStatus(o.status) } : o
      )
    );
  }

  function proximoStatus(statusAtual) {
    if (statusAtual === "pendente") return "preparando";
    if (statusAtual === "preparando") return "pronto";
    if (statusAtual === "pronto") return "entregue";
    if (statusAtual === "entregue") return "pendente";
  }

  return (
    <View style={styles.container}>
      <View style={styles.containerCapa}>
        <Image source={icons.capa1} style={styles.foto} resizeMode="contain" />

        <TouchableOpacity
          style={styles.containerBack}
          onPress={() => navigation.goBack()}
        >
          <Image source={icons.back2} style={styles.back} />
        </TouchableOpacity>

        <View style={styles.tituloContainer}>
          <Text style={styles.titulo}>Setor Copa</Text>
          <Text style={styles.subtitulo}>Pedidos recebidos</Text>
        </View>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.lista}>
        {ordens.map((ordem) => (
          <OrdemProducao
            key={ordem.id}
            ordem={ordem}
            onAtualizarStatus={atualizarStatus}
          />
        ))}
      </ScrollView>
    </View>
  );
}
