import { View, Text, TextInput, Pressable } from "react-native";
import { estilos } from "../estilos";

export default function Login({ navigation }) {
  return (
    <View style={[estilos.tela, estilos.centro]}>
      <Text style={estilos.titulo}>🍔 Cardápio</Text>
      <Text style={estilos.subtitulo}>Entre para ver os produtos</Text>

      <TextInput
        style={estilos.campo}
        placeholder="E-mail"
        keyboardType="email-address"
        autoCapitalize="none"
      ></TextInput>
      <TextInput
        style={estilos.campo}
        placeholder="Senha"
        secureTextEntry={true}
      ></TextInput>

      <Pressable
        style={estilos.botao}
        onPress={() => navigation.navigate("Home")}
      >
        <Text style={estilos.botaoTexto}>Entrar</Text>
      </Pressable>

      <Pressable onPress={() => navigation.navigate("Cadastro")}>
        <Text style={estilos.link}>Não tem conta? Cadastre-se</Text>
      </Pressable>
    </View>
  );
}
