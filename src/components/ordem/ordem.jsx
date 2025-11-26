import { View, Text, TouchableOpacity } from "react-native";
import { styles } from "./ordem.style";

export default function OrdemProducao({ ordem, onAtualizarStatus }) {
  return (
    <View style={styles.card}>
      <View style={{ flex: 1 }}>
        <Text style={styles.mesa}>Mesa {ordem.mesa}</Text>
        <Text style={styles.item}>{ordem.item} × {ordem.quantidade}</Text>

        {ordem.observacao ? (
          <Text style={styles.obs}>Obs: {ordem.observacao}</Text>
        ) : null}

        <Text style={styles.hora}>{ordem.hora}</Text>
      </View>

      <TouchableOpacity
        style={[
          styles.botaoStatus,
          ordem.status === "pendente" && styles.corPendente,
          ordem.status === "preparando" && styles.corPreparando,
          ordem.status === "pronto" && styles.corPronto,
          ordem.status === "entregue" && styles.corEntregue,
        ]}
        onPress={() => onAtualizarStatus(ordem.id)}
      >
        <Text style={styles.textoStatus}>{ordem.status}</Text>
      </TouchableOpacity>
    </View>
  );
}
