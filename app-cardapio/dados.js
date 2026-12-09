export const produtos = [
  {
    id: 1,
    nome: "X-Burguer",
    preco: 18.0,
    categoria: "Hamburguer",
    estoque: 20,
    imagem:
      "https://sabores-new.s3.amazonaws.com/public/2024/11/x-tudo-de-pernil-1024x494.jpg",
  },
  {
    id: 2,
    nome: "Croissant",
    preco: 8.0,
    categoria: "Lanches",
    estoque: 15,
    imagem:
      "https://tse4.mm.bing.net/th/id/OIP.moHFu0dycvJ-8jP5SLK_GwHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: 3,
    nome: "Pizza",
    preco: 35.0,
    categoria: "Pizzas",
    estoque: 10,
    imagem:
      "https://tse1.explicit.bing.net/th/id/OIP.K4rzg3rTYg4Hk6ZBX_Fs9gHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: 4,
    nome: "Coca-Cola",
    preco: 6.0,
    categoria: "Bebidas",
    estoque: 25,
    imagem:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Coca_Cola_Flasche_-_Original_Taste.jpg/500px-Coca_Cola_Flasche_-_Original_Taste.jpg",
  },
];

export function real(valor) {
  return "R$ " + valor.toFixed(2).replace(".", ",");
}
