import { TouchableOpacity, Image, View, Text } from "react-native";
import { styles } from "./produto.style.js";

function Produto({ imagem, nome, descricao, preco }) {
  return (
    <TouchableOpacity style={styles.produto}>
      <Image source={{ uri: imagem }} style={styles.foto} />

      <View style={styles.textos}>
        <Text style={styles.nome}>{nome}</Text>
        <Text style={styles.descricao}>{descricao}</Text>
      </View>

      <View>
        <Text style={styles.valor}>
          {new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL",
          }).format(preco)}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

export default Produto;
