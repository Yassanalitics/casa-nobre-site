/**
 * =====================================================
 * CADASTRO DE PRODUTOS - CASA NOBRE
 * =====================================================
 * Este arquivo contém todos os produtos da loja.
 * É extremamente fácil de editar:
 *
 * 1. Para adicionar um novo produto, copie um bloco { }
 *    e altere os valores.
 * 2. Para trocar imagem: coloque o arquivo em
 *    public/images/produtos/ e atualize o caminho.
 * 3. Para alterar preço, nome ou descrição: edite
 *    diretamente os campos abaixo.
 * 4. destaque: true = aparece na seção "Destaques" da Home.
 *
 * ATENÇÃO: Os produtos abaixo são EXEMPLOS demonstrativos.
 * Substitua pelos produtos reais da Casa Nobre.
 * =====================================================
 */

export const produtos = [
  {
    id: 1,

    // NOME DO PRODUTO
    nome: "Cama box Queen Size Molas Ensacadas",

    // DESCRIÇÃO DO PRODUTO (resumo)
    descricao: "Cama box Queen size molas ensacadas, conforto  e alta durabilidade. Avista ou 10x149.90 cartão.",

    // PREÇO DO PRODUTO (número, use ponto para centavos)
    preco: 1499.90,

    // CATEGORIA DO PRODUTO (deve bater com categorias.js)
    categoria: "Colchões",

    // CAMINHO DA IMAGEM (coloque o arquivo em public/images/produtos/)
    imagem: `${import.meta.env.BASE_URL}/images/produtos/cama-box-casal.jpg`,

    // PRODUTO EM DESTAQUE NA HOME?
    destaque: true,
  },
  {
    id: 2,

    // NOME DO PRODUTO
    nome: "Sofá Retrátil e Reclinável",

    // DESCRIÇÃO DO PRODUTO
    descricao: "Sofá com assento retrátil e encosto reclinável. 03 módulos com sistema de molas no assento. De R$ 4.299 por R$ 2.999 avista ou 12x249.90 no cartão sem juros.",

    // PREÇO DO PRODUTO
    preco: 2999.90,

    // CATEGORIA DO PRODUTO
    categoria: "Sofás",

    // CAMINHO DA IMAGEM
    imagem: `${import.meta.env.BASE_URL}/images/produtos/sofa-retratil.png`,

    // PRODUTO EM DESTAQUE NA HOME?
    destaque: true,
  },
  {
    id: 3,

    // NOME DO PRODUTO
    nome: "Conjunto box casal molas ensacadas",

    // DESCRIÇÃO DO PRODUTO
    descricao: "Conjunto box casal molas ensacadas, de R$ 1.999 por 999.90 avista ou parcelado 12x99.90 no cartão",

    // PREÇO DO PRODUTO
    preco: 999.90,

    // CATEGORIA DO PRODUTO
    categoria: "Colchões",

    // CAMINHO DA IMAGEM
    imagem: `${import.meta.env.BASE_URL}/images/produtos/conj-cama-box.png`,

    // PRODUTO EM DESTAQUE NA HOME?
    destaque: true,
  },
  {
    id: 4,

    // NOME DO PRODUTO
    nome: "Cabeceira Estofada Queen",

    // DESCRIÇÃO DO PRODUTO
    descricao: "Cabeceira estofada em tecido suede com botões capitonê. Design elegante que valoriza qualquer quarto.",

    // PREÇO DO PRODUTO
    preco: 599.90,

    // CATEGORIA DO PRODUTO
    categoria: "Cabeceiras",

    // CAMINHO DA IMAGEM
    imagem: `${import.meta.env.BASE_URL}/images/produtos/cabeceira1.png`,

    // PRODUTO EM DESTAQUE NA HOME?
    destaque: false,
  },
  {
    id: 5,

    // NOME DO PRODUTO
    nome: "Colchão Solteiro Ortopédico",

    // DESCRIÇÃO DO PRODUTO
    descricao: "Colchão ortopédico de espuma D33, firme e ideal para suporte da coluna. Capa removível e lavável.",

    // PREÇO DO PRODUTO
    preco: 699.90,

    // CATEGORIA DO PRODUTO
    categoria: "Colchões",

    // CAMINHO DA IMAGEM
    imagem: `${import.meta.env.BASE_URL}/images/produtos/colchao-solteiro.svg`,

    // PRODUTO EM DESTAQUE NA HOME?
    destaque: false,
  },
  {
    id: 6,

    // NOME DO PRODUTO
    nome: "Sofá de Canto Modular",

    // DESCRIÇÃO DO PRODUTO
    descricao: "Sofá de canto modular em formato L, com chaise. Ideal para salas amplas. Tecido impermeável e fácil limpeza.",

    // PREÇO DO PRODUTO
    preco: 3199.90,

    // CATEGORIA DO PRODUTO
    categoria: "Sofás",

    // CAMINHO DA IMAGEM
    imagem: `${import.meta.env.BASE_URL}/images/produtos/sofa-canto.svg`,

    // PRODUTO EM DESTAQUE NA HOME?
    destaque: true,
  },
];
