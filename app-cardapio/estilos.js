import { StyleSheet } from "react-native";

export const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: "#fff7f0",
    padding: 24,
  },
  centro: {
    justifyContent: "center",
  },
  titulo: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#1f2a44",
    textAlign: "center",
  },
  subtitulo: {
    fontSize: 16,
    color: "#6b7280",
    textAlign: "center",
    marginBottom: 32,
  },
  campo: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    marginBottom: 12,
  },
  botao: {
    backgroundColor: "#e85d04",
    padding: 16,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 8,
  },
  botaoTexto: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  link: {
    color: "#e85d04",
    textAlign: "center",
    fontSize: 15,
    marginTop: 20,
  },
  topo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  ola: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1f2a44",
  },
  Sair: {
    fontSize: 16,
    color: "#e85d04",
    fontWeight: "bold",
  },
  secao: {
    color: "#1f2a44",
    marginBottom: 12,
    fontSize: 18,
    fontWeight: "bold",
  },
  cartao: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
  },
  emoji: {
    fontSize: 36,
  },
  info: {
    flex: 1,
  },
  nome: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1f2a44",
  },
  descricao: {
    fontSize: 13,
    color: "#6b7280",
    marginTop: 2,
  },
  preco: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#e85d04",
  },
});
