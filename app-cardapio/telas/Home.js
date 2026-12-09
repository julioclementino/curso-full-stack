import { useState } from "react";
import {
  View,
  Text,
  Pressable,
  ScrollView,
  FlatList,
  Image,
} from "react-native";
import { estilos } from "../estilos";
import { produtos, real } from "../dados";

export default function Home({ navigation, route }) {
  const email = route.params.email;

  const [itens, setItens] = useState(0);
  const [total, setTotal] = useState(0);

  function adicionar(produto) {
    setItens(itens + 1);
    setTotal(total + produto.preco);
  }

  function limpar() {
    setItens(0);
    setTotal(0);
  }

  return (
    <View style={estilos.tela}>
      <View style={estilos.topo}>
        <Text style={estilos.ola}>Olá</Text>
        <Pressable onPress={() => navigation.replace("Login")}>
          <Text style={estilos.Sair}>Sair</Text>
        </Pressable>
      </View>
      <Text style={estilos.logado}>Logado como: {email}</Text>

      <View style={estilos.carrinho}>
        <Text style={estilos.carrinhoTexto}>
          {itens} itens - {real(total)}
        </Text>
        <Pressable onPress={limpar}>
          <Text style={estilos.carrinhoTexto}>Limpar</Text>
        </Pressable>
      </View>

      <FlatList
        data={produtos}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={estilos.cartao}>
            <Image source={{ uri: item.imagem }} style={estilos.foto}></Image>
            <View style={estilos.info}>
              <Text style={estilos.nome}>{item.nome}</Text>
              <Text style={estilos.descricao}>{item.descricao}</Text>
              <Text style={estilos.preco}>{real(item.preco)}</Text>
            </View>
            {item.estoque > 0 ? (
              <Pressable style={estilos.mais} onPress={() => adicionar(item)}>
                <Text style={estilos.maisTexto}>+</Text>
              </Pressable>
            ) : (
              <Text style={estilos.esgotado}>Esgotado</Text>
            )}
          </View>
        )}
      ></FlatList>
    </View>
  );
}
