/**
 * =====================================================
 * CATEGORIAS DE PRODUTOS
 * =====================================================
 * Lista de categorias usadas nos filtros do catálogo.
 * Você pode adicionar ou remover categorias conforme
 * a necessidade da loja.
 * =====================================================
 */

// BASE_URL é necessário para o site funcionar no GitHub Pages
const BASE = import.meta.env.BASE_URL;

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
    imagem: `${BASE}images/categorias/colchoes.png`,
  },
  {
    id: "sofas",
    nome: "Sofás",
    slug: "sofas",
    imagem: `${BASE}images/categorias/sofas.png`,
  },
  {
    id: "Roupeiros",
    nome: "Roupeiros",
    slug: "Roupeiros",
    imagem: `${BASE}images/categorias/roupeiro1.png`,
  },
  {
    id: "cabeceiras",
    nome: "Cabeceiras",
    slug: "cabeceiras",
    imagem: `${BASE}images/categorias/cabeceiras.png`,
  },
  {
    id: "outros",
    nome: "Outros",
    slug: "outros",
  },
];

