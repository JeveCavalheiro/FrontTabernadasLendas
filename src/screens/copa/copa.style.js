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

  tituloContainer: {
    marginTop: 12,
    alignItems: "center",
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

  scroll: {
    flex: 1,
    marginTop: 16,
  },

  lista: {
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
};
