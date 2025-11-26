import { COLORS, FONT_SIZE } from "../../constants/theme"


export const styles = {
    container: {
        flex: 1,
        backgroundColor: COLORS.white,
    },
    containerCapa:{
        alignItems: "center"
    },
    foto: { 
        height: 150,
    },
    containerBack: {
        position: "absolute",
        top: 50,
        left: 30,
    },
    back:{
        width: 40,
        height: 40,
    },
    tituloContainer:{
        alignItems: "center",   
        marginTop: 12,
    },
    titulo: {
    fontSize: FONT_SIZE.lg,
    fontWeight: "bold",
    color: COLORS.dark_gray,
    },

    subtitulo: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.medium_gray,
    marginTop: 2,
    },
    containerProduto: {
    padding: 10,
    borderWidth: 2,
    borderColor: COLORS.light_gray,
    borderRadius: 6,
    marginBottom: 10,
    backgroundColor: COLORS.white
  },

  categoria: {
    fontSize: FONT_SIZE.md,
    fontWeight: "bold",
    color: COLORS.dark_gray,
    marginBottom: 5,
  },
lista: {
  paddingHorizontal: 24,
  paddingBottom: 140, 
},
      
  cardItem: {
    flexDirection: "row",
    alignItems: "center",              
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.light_gray,
    gap: 12,
  },

  
  imagemItem: {
    width: 70,
    height: 70,
    borderRadius: 8,
    marginRight: 8,
  },

  cardItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.light_gray,
    gap: 12,
  },

  cardInfo: {
    flex: 1,
  },

  nomeItem: {
    fontSize: FONT_SIZE.md,
    fontWeight: "bold",
    color: COLORS.dark_gray,
  },

  descricaoItem: {
    marginTop: 4,
    fontSize: FONT_SIZE.sm,
    color: COLORS.medium_gray,
  },

  precoItem: {
    marginTop: 6,
    fontSize: FONT_SIZE.sm,
    fontWeight: "600",
    color: COLORS.red,
  },

  qtdNoCarrinho: {
    marginTop: 4,
    fontSize: FONT_SIZE.xsm,
    color: COLORS.green,
  },

  cardAcoes: {
    justifyContent: "center",
  },

  botaoAdd: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: COLORS.red,
  },

  botaoAddTexto: {
    color: COLORS.white,
    fontSize: FONT_SIZE.sm,
    fontWeight: "bold",
  },

  
carrinhoBar: {
  position: "absolute",
  left: 0,
  right: 0,
  bottom: 0,          
  paddingHorizontal: 24,
  paddingVertical: 12,
  paddingBottom: 30,
  backgroundColor: COLORS.white,
  borderTopWidth: 1,
  borderTopColor: COLORS.light_gray,
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
},


  carrinhoTitulo: {
    fontSize: FONT_SIZE.sm,
    fontWeight: "600",
    color: COLORS.dark_gray,
  },

  carrinhoTotal: {
    marginTop: 2,
    fontSize: FONT_SIZE.sm,
    fontWeight: "bold",
    color: COLORS.red,
  },

  carrinhoBotaoFinalizar: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: COLORS.dark_gray,
  },

  carrinhoBotaoTexto: {
    fontSize: FONT_SIZE.sm,
    fontWeight: "600",
    color: COLORS.white,
  },
 

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },

  modalContainer: {
    maxHeight: "80%",
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 24,
  },

  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },

  modalTitulo: {
    fontSize: FONT_SIZE.lg,
    fontWeight: "bold",
    color: COLORS.dark_gray,
  },

  modalFecharTexto: {
    fontSize: FONT_SIZE.lg,
    color: COLORS.dark_gray,
  },

  modalScroll: {
    maxHeight: 260,
  },

  modalLista: {
    paddingVertical: 8,
  },

  modalItem: {
    flexDirection: "row",
    marginBottom: 12,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.light_gray,
    gap: 10,
  },

  modalImagem: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },

  modalItemInfo: {
    flex: 1,
  },

  modalItemNome: {
    fontSize: FONT_SIZE.md,
    fontWeight: "600",
    color: COLORS.dark_gray,
  },

  modalItemPreco: {
    marginTop: 2,
    fontSize: FONT_SIZE.sm,
    color: COLORS.medium_gray,
  },

  modalItemSubtotal: {
    marginTop: 2,
    fontSize: FONT_SIZE.sm,
    color: COLORS.red,
    fontWeight: "600",
  },

  modalQtdLinha: {
    marginTop: 6,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  modalQtdContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  modalQtdBotao: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.light_gray,
    justifyContent: "center",
    alignItems: "center",
  },

  modalQtdBotaoTexto: {
    fontSize: FONT_SIZE.md,
    fontWeight: "bold",
    color: COLORS.dark_gray,
  },

  modalQtdTexto: {
    fontSize: FONT_SIZE.md,
    fontWeight: "600",
    color: COLORS.dark_gray,
    minWidth: 20,
    textAlign: "center",
  },

  modalRemoverTexto: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.red,
    textDecorationLine: "underline",
  },

  modalVazioTexto: {
    textAlign: "center",
    marginTop: 16,
    fontSize: FONT_SIZE.sm,
    color: COLORS.medium_gray,
  },

  modalFooter: {
    marginTop: 12,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: COLORS.light_gray,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  modalTotalLabel: {
    fontSize: FONT_SIZE.sm,
    color: COLORS.medium_gray,
  },

  modalTotalValor: {
    fontSize: FONT_SIZE.lg,
    fontWeight: "bold",
    color: COLORS.dark_gray,
  },

  modalBotaoConfirmar: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 20,
    backgroundColor: COLORS.red,
  },

  modalBotaoConfirmarTexto: {
    fontSize: FONT_SIZE.sm,
    fontWeight: "600",
    color: COLORS.white,
  },

};