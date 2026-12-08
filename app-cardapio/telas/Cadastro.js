import { View, Text, TextInput, Pressable } from "react-native";
import { estilos } from "../estilos";

export default function Cadastro({ navigation }) {
  return (
    <View style={estilos.tela}>
      <Text style={estilos.subtitulo}>Preencha seus dados</Text>

      <TextInput style={estilos.campo} placeholder="Nome"></TextInput>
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

      <Pressable style={estilos.botao} onPress={() => navigation.goBack()}>
        <Text style={estilos.botaoTexto}>Cadastrar</Text>
      </Pressable>

      <Pressable onPress={() => navigation.goBack()}>
        <Text style={estilos.link}>Já tem uma conta? Entrar</Text>
      </Pressable>
    </View>
  );
}
