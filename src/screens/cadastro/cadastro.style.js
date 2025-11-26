import { COLORS, FONT_SIZE } from "../../constants/theme";

export const styles = {
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },

  containerCapa: {
    alignItems: "center",
    paddingTop: 40,
  },

  foto: {
    height: 120,
  },

  containerBack: {
    position: "absolute",
    top: 50,
    left: 30,
  },

  back: {
    width: 40,
    height: 40,
  },

  tituloContainer: {
    alignItems: "center",
    marginTop: 8,
  },

  titulo: {
    fontSize: FONT_SIZE.lg,
    fontWeight: "bold",
    color: COLORS.dark_gray,
  },

  subtitulo: {
    marginTop: 4,
    fontSize: FONT_SIZE.sm,
    color: COLORS.medium_gray,
  },

  scroll: {
    flex: 1,
    marginTop: 16,
  },

  form: {
    paddingHorizontal: 24,
    paddingBottom: 32,
    gap: 10,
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
    marginBottom: 6,
  },

  erro: {
    marginTop: 4,
    marginBottom: 8,
    fontSize: FONT_SIZE.xsm,
    color: "red",
  },

  botaoCadastrar: {
    marginTop: 8,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: COLORS.red,
    alignItems: "center",
  },

  botaoCadastrarTexto: {
    fontSize: FONT_SIZE.md,
    fontWeight: "bold",
    color: COLORS.white,
  },

  botaoJaTenho: {
    marginTop: 10,
    alignItems: "center",
  },

  botaoJaTenhoTexto: {
    fontSize: FONT_SIZE.xsm,
    color: COLORS.medium_gray,
    textDecorationLine: "underline",
  },
};
