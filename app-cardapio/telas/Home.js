import { View, Text, Pressable, ScrollView } from "react-native";
import { estilos } from "../estilos";

export default function Home({ navigation }) {
  return (
    <View style={estilos.tela}>
      <View style={estilos.topo}>
        <Text style={estilos.ola}>Olá</Text>
        <Pressable onPress={() => navigation.replace("Login")}>
          <Text style={estilos.Sair}>Sair</Text>
        </Pressable>
      </View>

      <Text style={estilos.secao}>Nossos produtos</Text>

      <ScrollView>
        <View style={estilos.cartao}>
          <Text style={estilos.emoji}>🍔</Text>
          <View style={estilos.info}>
            <Text style={estilos.nome}>X-Burguer</Text>
            <Text style={estilos.descricao}>Pão, Carne, Queijo e Salada</Text>
          </View>
          <Text style={estilos.preco}>R$ 18,00</Text>
        </View>

        <View style={estilos.cartao}>
          <Text style={estilos.emoji}>🥐</Text>
          <View style={estilos.info}>
            <Text style={estilos.nome}>Croissant</Text>
            <Text style={estilos.descricao}>Croissant de Queijo</Text>
          </View>
          <Text style={estilos.preco}>R$ 8,00</Text>
        </View>

        <View style={estilos.cartao}>
          <Text style={estilos.emoji}>🍕</Text>
          <View style={estilos.info}>
            <Text style={estilos.nome}>Pizza</Text>
            <Text style={estilos.descricao}>
              Molho de Tomate, Queijo, Pepperoni
            </Text>
          </View>
          <Text style={estilos.preco}>R$ 35,00</Text>
        </View>

          <View style={estilos.cartao}>
          <Text style={estilos.emoji}>🥤</Text>
          <View style={estilos.info}>
            <Text style={estilos.nome}>Coca-Cola</Text>
            <Text style={estilos.descricao}>
              Refrigerante de cola
            </Text>
          </View>
          <Text style={estilos.preco}>R$ 6,00</Text>
        </View>
      </ScrollView>
    </View>
  );
}
