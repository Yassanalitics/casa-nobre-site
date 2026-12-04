/**
 * =====================================================
 * CATEGORIAS DE PRODUTOS
 * =====================================================
 * Lista de categorias usadas nos filtros do catálogo.
 * Você pode adicionar ou remover categorias conforme
 * a necessidade da loja.
 * =====================================================
 */

export const categorias = [
  {
    id: "todos",
    nome: "Todos",
    slug: "todos",
  },
  {
    id: "colchoes",
    nome: "Colchões",
    slug: "colchoes",
    imagem: `${import.meta.env.BASE_URL}/images/categorias/colchoes.png`,
  },
  {
    id: "sofas",
    nome: "Sofás",
    slug: "sofas",
    imagem: `${import.meta.env.BASE_URL}/images/categorias/sofas.png`,
  },
  {
    id: "Roupeiros",
    nome: "Roupeiros",
    slug: "Roupeiros",
    imagem: `${import.meta.env.BASE_URL}/images/categorias/roupeiro1.png`,
  },
  {
    id: "cabeceiras",
    nome: "Cabeceiras",
    slug: "cabeceiras",
    imagem: `${import.meta.env.BASE_URL}/images/categorias/cabeceiras.png`,
  },
  {
    id: "outros",
    nome: "Outros",
    slug: "outros",
    imagem: `${import.meta.env.BASE_URL}/images/categorias/outros.png`,
  },
];
