import { useState } from "react";
import { View, Text, TextInput, Pressable } from "react-native";
import { estilos } from "../estilos";

export default function Cadastro({ navigation }) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  function cadastrar() {
    if (nome === "" || email === "" || senha === "") {
      setErro("Preencha todos os campos!");
      return;
    }

    if (senha.length < 6) {
      setErro("A senha deve ter pelo menos 6 caracteres!");
      return;
    }

    setErro("");
    navigation.goBack();
  }

  return (
    <View style={estilos.tela}>
      <Text style={estilos.subtitulo}>Preencha seus dados</Text>

      <TextInput
        style={estilos.campo}
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
      ></TextInput>
      <TextInput
        style={estilos.campo}
        placeholder="E-mail"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      ></TextInput>
      <TextInput
        style={estilos.campo}
        placeholder="Senha"
        secureTextEntry={true}
        value={senha}
        onChangeText={setSenha}
      ></TextInput>

      {erro !== "" && <Text style={estilos.erro}>{erro}</Text>}

      <Pressable style={estilos.botao} onPress={cadastrar}>
        <Text style={estilos.botaoTexto}>Cadastrar</Text>
      </Pressable>

      <Pressable onPress={() => navigation.goBack()}>
        <Text style={estilos.link}>Já tem uma conta? Entrar</Text>
      </Pressable>
    </View>
  );
}
