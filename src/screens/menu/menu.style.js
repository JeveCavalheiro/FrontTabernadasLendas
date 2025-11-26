import { COLORS, FONT_SIZE } from "../../constants/theme";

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

  titulo: {
    marginTop: 16,
    fontSize: FONT_SIZE.xl,
    fontWeight: "bold",
    color: COLORS.dark_gray,
  },

  subtitulo: {
    marginTop: 4,
    fontSize: FONT_SIZE.md,
    color: COLORS.medium_gray,
  },

  containerBotoes: {
    flex: 1,
    gap: 16,
    justifyContent: "flex-start",
    marginTop: 40,
  },

  textoBotaoPrincipal: {
    color: COLORS.white,
    fontSize: FONT_SIZE.lg,
    fontWeight: "bold",
  },

  botaoSecundario: {
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.gray,
    backgroundColor: COLORS.light_gray,
  },

  textoBotaoSecundario: {
    color: COLORS.dark_gray,
    fontSize: FONT_SIZE.md,
    fontWeight: "600",
  },
  botaoSair: {
  paddingVertical: 18,
  borderRadius: 8,
  alignItems: "center",
  backgroundColor: COLORS.red,
  },

botaoSairTexto: {
  color: "#fff",
  fontSize: 16,
  fontWeight: "bold",
  textTransform: "uppercase",
},
};
