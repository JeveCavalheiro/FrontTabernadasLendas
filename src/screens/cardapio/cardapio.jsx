import React, { useState, useMemo } from "react";
import {View,Text,ScrollView,TouchableOpacity,Image,Modal,} from "react-native";
import { styles } from "./cardapio.style.js";
import { cardapio } from "../../constants/dados.js";
import icons from "../../constants/icons.js";

function Cardapio({ navigation }) {
  const [carrinho, setCarrinho] = useState({});
  const [modalVisivel, setModalVisivel] = useState(false);

  function adicionarItem(item) {
    setCarrinho((anterior) => ({
      ...anterior,
      [item.id]: (anterior[item.id] || 0) + 1,
    }));
  }

  function aumentarQtd(id) {
    setCarrinho((anterior) => ({
      ...anterior,
      [id]: (anterior[id] || 0) + 1,
    }));
  }

  function diminuirQtd(id) {
    setCarrinho((anterior) => {
      const atual = anterior[id] || 0;
      if (atual <= 1) {
        const copia = { ...anterior };
        delete copia[id];
        return copia;
      }
      return {
        ...anterior,
        [id]: atual - 1,
      };
    });
  }

  function removerItem(id) {
    setCarrinho((anterior) => {
      const copia = { ...anterior };
      delete copia[id];
      return copia;
    });
  }

  const totalItens = useMemo(
    () => Object.values(carrinho).reduce((acc, qtd) => acc + qtd, 0),
    [carrinho]
  );

  const totalValor = useMemo(() => {
    return cardapio.reduce((acc, item) => {
      const qtd = carrinho[item.id] || 0;
      return acc + qtd * (item.preco || 0);
    }, 0);
  }, [carrinho]);

  const itensCarrinho = useMemo(() => {
    return cardapio
      .filter((item) => carrinho[item.id] > 0)
      .map((item) => ({
        ...item,
        quantidade: carrinho[item.id],
        subtotal: (carrinho[item.id] || 0) * (item.preco || 0),
      }));
  }, [carrinho]);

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
          <Text style={styles.titulo}>Cardápio</Text>
          <Text style={styles.subtitulo}>Toque para adicionar ao carrinho</Text>
        </View>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.lista}>
        {cardapio.map((item) => {
          const qtdNoCarrinho = carrinho[item.id] || 0;

          return (
            <View key={item.id} style={styles.cardItem}>
              <Image
                style={styles.imagemItem}
                source={{ uri: item.imagem }}
                resizeMode="cover"
              />

              <View style={styles.cardInfo}>
                <Text style={styles.nomeItem}>{item.nome}</Text>

                {item.descricao ? (
                  <Text style={styles.descricaoItem}>{item.descricao}</Text>
                ) : null}

                {item.preco != null && (
                  <Text style={styles.precoItem}>
                    R$ {Number(item.preco).toFixed(2)}
                  </Text>
                )}

                {qtdNoCarrinho > 0 && (
                  <Text style={styles.qtdNoCarrinho}>
                    No carrinho: {qtdNoCarrinho}
                  </Text>
                )}
              </View>

              <View style={styles.cardAcoes}>
                <TouchableOpacity
                  style={styles.botaoAdd}
                  onPress={() => adicionarItem(item)}
                >
                  <Text style={styles.botaoAddTexto}>Adicionar</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
      </ScrollView>

      {totalItens > 0 && (
        <View style={styles.carrinhoBar}>
          <View>
            <Text style={styles.carrinhoTitulo}>
              {totalItens} item{totalItens > 1 ? "s" : ""} no carrinho
            </Text>
            <Text style={styles.carrinhoTotal}>
              Total: R$ {totalValor.toFixed(2)}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.carrinhoBotaoFinalizar}
            onPress={() => setModalVisivel(true)}
          >
            <Text style={styles.carrinhoBotaoTexto}>Ver / Finalizar</Text>
          </TouchableOpacity>
        </View>
      )}

      
      <Modal
        visible={modalVisivel}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisivel(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitulo}>Meu carrinho</Text>
              <TouchableOpacity onPress={() => setModalVisivel(false)}>
                <Text style={styles.modalFecharTexto}>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView
              style={styles.modalScroll}
              contentContainerStyle={styles.modalLista}
            >
              {itensCarrinho.map((item) => (
                <View key={item.id} style={styles.modalItem}>
                  <Image
                    style={styles.modalImagem}
                    source={{ uri: item.imagem }}
                    resizeMode="cover"
                  />

                  <View style={styles.modalItemInfo}>
                    <Text style={styles.modalItemNome}>{item.nome}</Text>
                    <Text style={styles.modalItemPreco}>
                      R$ {item.preco.toFixed(2)}
                    </Text>
                    <Text style={styles.modalItemSubtotal}>
                      Subtotal: R$ {item.subtotal.toFixed(2)}
                    </Text>

                    <View style={styles.modalQtdLinha}>
                      <View style={styles.modalQtdContainer}>
                        <TouchableOpacity
                          style={styles.modalQtdBotao}
                          onPress={() => diminuirQtd(item.id)}
                        >
                          <Text style={styles.modalQtdBotaoTexto}>-</Text>
                        </TouchableOpacity>

                        <Text style={styles.modalQtdTexto}>
                          {item.quantidade}
                        </Text>

                        <TouchableOpacity
                          style={styles.modalQtdBotao}
                          onPress={() => aumentarQtd(item.id)}
                        >
                          <Text style={styles.modalQtdBotaoTexto}>+</Text>
                        </TouchableOpacity>
                      </View>

                      <TouchableOpacity
                        onPress={() => removerItem(item.id)}
                      >
                        <Text style={styles.modalRemoverTexto}>Remover</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              ))}

              {itensCarrinho.length === 0 && (
                <Text style={styles.modalVazioTexto}>
                  Seu carrinho está vazio.
                </Text>
              )}
            </ScrollView>

            <View style={styles.modalFooter}>
              <View>
                <Text style={styles.modalTotalLabel}>Total</Text>
                <Text style={styles.modalTotalValor}>
                  R$ {totalValor.toFixed(2)}
                </Text>
              </View>

              <TouchableOpacity
                style={styles.modalBotaoConfirmar}
                onPress={() => {
                  console.log("Confirmar pedido:", carrinho);
                  setModalVisivel(false);
                }}
              >
                <Text style={styles.modalBotaoConfirmarTexto}>
                  Confirmar pedido
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

export default Cardapio;
