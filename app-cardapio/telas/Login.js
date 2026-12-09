import { useState } from "react";
import { View, Text, TextInput, Pressable } from "react-native";
import { estilos } from "../estilos";

export default function Login({ navigation }) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  function Entrar() {
    if (email === "" || senha === "") {
      setErro("Preencha o e-mail e a senha!");
      return;
    }

    setErro("");
    navigation.replace("Home", { email: email });
  }

  return (
    <View style={[estilos.tela, estilos.centro]}>
      <Text style={estilos.titulo}>🍔 Cardápio</Text>
      <Text style={estilos.subtitulo}>Entre para ver os produtos</Text>

      <TextInput
        style={estilos.campo}
        placeholder="E-mail"
        keyboardType="email-address"
        autoCapitalize="none"
        onChangeText={setEmail}
        value={email}
      ></TextInput>
      <TextInput
        style={estilos.campo}
        placeholder="Senha"
        secureTextEntry={true}
        onChangeText={setSenha}
        value={senha}
      ></TextInput>

      {erro !== "" && <Text style={estilos.erro}>{erro}</Text>}

      <Pressable style={estilos.botao} onPress={Entrar}>
        <Text style={estilos.botaoTexto}>Entrar</Text>
      </Pressable>

      <Pressable onPress={() => navigation.navigate("Cadastro")}>
        <Text style={estilos.link}>Não tem conta? Cadastre-se</Text>
      </Pressable>
    </View>
  );
}
