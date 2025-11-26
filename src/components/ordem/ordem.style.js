import { COLORS, FONT_SIZE } from "../../constants/theme";

export const styles = {
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 14,
    backgroundColor: COLORS.white,
    marginBottom: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.light_gray,
  },

  mesa: {
    fontSize: FONT_SIZE.md,
    fontWeight: "bold",
  },

  item: {
    fontSize: FONT_SIZE.sm,
  },

  obs: {
    fontSize: FONT_SIZE.xsm,
    color: COLORS.medium_gray,
  },

  hora: {
    marginTop: 4,
    fontSize: FONT_SIZE.xsm,
    color: COLORS.medium_gray,
  },

  botaoStatus: {
  width: 110,  
  height: 50,          // ⬅ tamanho fixo do botão
  paddingVertical: 8,
  borderRadius: 14,
  justifyContent: "center",
  alignItems: "center",  // ⬅ deixa o texto centralizado
},


  textoStatus: {
    color: COLORS.white,
    fontSize: FONT_SIZE.xsm,
    fontWeight: "bold",
  },

  corPendente: { backgroundColor: "#f4b400" },     // amarelo
  corPreparando: { backgroundColor: "#0288d1" },  // azul
  corPronto: { backgroundColor: "#43a047" },      // verde
  corEntregue: { backgroundColor: "#6e6e6e" },    // cinza
};
