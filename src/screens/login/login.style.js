import { COLORS, FONT_SIZE } from "../../constants/theme";

export const styles = {
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingHorizontal: 24,
    paddingTop: 40,
  },

  containerCapa: {
    alignItems: "center",
    marginBottom: 32,
  },

  foto: {
    height: 140,
  },

  titulo: {
    marginTop: 12,
    fontSize: FONT_SIZE.lg,
    fontWeight: "bold",
    color: COLORS.dark_gray,
  },

  subtitulo: {
    marginTop: 4,
    fontSize: FONT_SIZE.sm,
    color: COLORS.medium_gray,
  },

  form: {
    gap: 12,
  },

  label: {
    fontSize: FONT_SIZE.sm,
    fontWeight: "600",
    color: COLORS.dark_gray,
    marginBottom: 4,
  },

  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: COLORS.light_gray,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: FONT_SIZE.sm,
    color: COLORS.dark_gray,
    backgroundColor: COLORS.white,
  },

  inputSenhaContainer: {
    position: "relative",
    justifyContent: "center",
  },

  inputSenha: {
    paddingRight: 90, 
  },

  botaoMostrarSenha: {
    position: "absolute",
    right: 10,
    top: 8,
    height: 32,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 8,
  },

  botaoMostrarSenhaTexto: {
    fontSize: FONT_SIZE.xsm,
    fontWeight: "600",
    color: COLORS.dark_gray,
  },

  erro: {
    marginTop: 4,
    fontSize: FONT_SIZE.xsm,
    color: "red",
  },

  botaoEntrar: {
    marginTop: 12,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: COLORS.red,
    alignItems: "center",
  },

  botaoEntrarTexto: {
    fontSize: FONT_SIZE.md,
    fontWeight: "bold",
    color: COLORS.white,
  },

  botaoEsqueci: {
    marginTop: 8,
    alignItems: "center",
  },

  botaoEsqueciTexto: {
    fontSize: FONT_SIZE.xsm,
    color: COLORS.medium_gray,
    textDecorationLine: "underline",
  },
  botaoCriarConta: {
  marginTop: 8,
  alignItems: "center",
},

botaoCriarContaTexto: {
  fontSize: FONT_SIZE.xsm,
  color: COLORS.red,
  textDecorationLine: "underline",
}
};
