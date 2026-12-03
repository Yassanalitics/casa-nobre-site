/**
 * =====================================================
 * PÁGINA CATÁLOGO
 * =====================================================
 * Lista completa de produtos com filtros por categoria
 * e busca por nome.
 * =====================================================
 */

import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { produtos } from "../catalogo/produtos";
import { categorias } from "../catalogo/categorias";
import "../styles/catalogo.css";

export default function Catalogo() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoriaInicial = searchParams.get("categoria") || "todos";

  const [filtroCategoria, setFiltroCategoria] = useState(categoriaInicial);
  const [busca, setBusca] = useState("");

  // Filtra os produtos
  const produtosFiltrados = useMemo(() => {
    return produtos.filter((produto) => {
      // Filtro por categoria
      const matchCategoria =
        filtroCategoria === "todos" ||
        produto.categoria.toLowerCase() ===
          categorias.find((c) => c.slug === filtroCategoria)?.nome.toLowerCase();

      // Filtro por busca (nome)
      const matchBusca =
        busca.trim() === "" ||
        produto.nome.toLowerCase().includes(busca.toLowerCase()) ||
        produto.descricao.toLowerCase().includes(busca.toLowerCase());

      return matchCategoria && matchBusca;
    });
  }, [filtroCategoria, busca]);

  function handleCategoria(slug) {
    setFiltroCategoria(slug);
    if (slug === "todos") {
      setSearchParams({});
    } else {
      setSearchParams({ categoria: slug });
    }
  }

  return (
    <main className="catalogo">
      <div className="container">
        <header className="catalogo-header">
          <h1 className="pagina-titulo">Catálogo de Produtos</h1>
          <p className="pagina-subtitulo">
            Explore nossa seleção de colchões, sofás, poltronas e mais.
          </p>
        </header>

        {/* Filtros */}
        <div className="catalogo-filtros">
          <div className="filtro-busca">
            <input
              type="search"
              placeholder="Buscar por nome..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              className="input-busca"
              aria-label="Buscar produtos"
            />
          </div>

          <div className="filtro-categorias">
            {categorias.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`filtro-btn ${
                  filtroCategoria === cat.slug ? "ativo" : ""
                }`}
                onClick={() => handleCategoria(cat.slug)}
              >
                {cat.nome}
              </button>
            ))}
          </div>
        </div>

        {/* Resultados */}
        <p className="resultados-info">
          {produtosFiltrados.length} produto
          {produtosFiltrados.length !== 1 ? "s" : ""} encontrado
          {produtosFiltrados.length !== 1 ? "s" : ""}
        </p>

        {produtosFiltrados.length > 0 ? (
          <div className="produtos-grid">
            {produtosFiltrados.map((produto) => (
              <ProductCard key={produto.id} produto={produto} />
            ))}
          </div>
        ) : (
          <div className="sem-resultados">
            <p>Nenhum produto encontrado com os filtros atuais.</p>
            <button
              type="button"
              className="btn btn-secundario"
              onClick={() => {
                setFiltroCategoria("todos");
                setBusca("");
                setSearchParams({});
              }}
            >
              Limpar filtros
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
