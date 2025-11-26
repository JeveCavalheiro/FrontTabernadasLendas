import { COLORS, FONT_SIZE } from "../../constants/theme";

export const styles = {
  produto: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    marginVertical: 6,
    paddingVertical: 8,
    borderBottomWidth: 0.5,
    borderColor: COLORS.light_gray,
  },
  foto: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 10,
  },
  textos: {
    flex: 1,
  },
  nome: {
    color: COLORS.dark_gray,
    fontSize: FONT_SIZE.md,
    fontWeight: "bold",
  },
  descricao: {
    color: COLORS.medium_gray,
    fontSize: FONT_SIZE.sm,
    marginTop: 2,
  },
  valor: {
    color: COLORS.dark_gray,
    fontSize: FONT_SIZE.md,
    fontWeight: "600",
    marginTop: 6,
  },
};
