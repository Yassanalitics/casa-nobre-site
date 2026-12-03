/**
 * =====================================================
 * PÁGINA HOME
 * =====================================================
 * Página inicial da Casa Nobre.
 * Banner, categorias, produtos em destaque e seção institucional.
 * =====================================================
 */

import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import WhatsAppButton from "../components/WhatsAppButton";
import { produtos } from "../catalogo/produtos";
import { categorias } from "../catalogo/categorias";
import { loja } from "../data/loja";
import "../styles/home.css";

export default function Home() {
  // Produtos marcados como destaque
  const destaques = produtos.filter((p) => p.destaque);

  // Categorias para a seção (sem "Todos")
  const cats = categorias.filter((c) => c.id !== "todos");

  return (
    <main className="home">
      {/* BANNER PRINCIPAL */}
      <section className="banner">
        <div className="banner-conteudo">
          <h1 className="banner-titulo">
            {loja.nome}
          </h1>
          <p className="banner-subtitulo">
            {loja.slogan}
          </p>
          <p className="banner-texto">
            Colchões e estofados de alta qualidade para transformar o conforto
            da sua casa.
          </p>
          <Link to="/catalogo" className="btn btn-primario btn-grande">
            Conheça nossos produtos
          </Link>
        </div>
      </section>

      {/* CATEGORIAS */}
      <section className="secao categorias-secao">
        <div className="container">
          <h2 className="secao-titulo">Nossas Categorias</h2>
          <div className="categorias-grid">
            {cats.map((cat) => (
              <Link
                key={cat.id}
                to={`/catalogo?categoria=${cat.slug}`}
                className="categoria-card"
              >
                <div className="categoria-imagem">
                  {cat.imagem ? (
                    <img src={cat.imagem} alt={cat.nome} />
                  ) : (
                    <div className="categoria-placeholder">{cat.nome[0]}</div>
                  )}
                </div>
                <h3>{cat.nome}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUTOS EM DESTAQUE */}
      <section className="secao destaques-secao">
        <div className="container">
          <h2 className="secao-titulo">Produtos em Destaque</h2>
          <p className="secao-subtitulo">
            Seleção especial de colchões e estofados para o seu lar
          </p>
          <div className="produtos-grid">
            {destaques.map((produto) => (
              <ProductCard key={produto.id} produto={produto} />
            ))}
          </div>
          <div className="secao-cta">
            <Link to="/catalogo" className="btn btn-secundario">
              Ver catálogo completo
            </Link>
          </div>
        </div>
      </section>

      {/* SOBRE A LOJA */}
      <section className="secao sobre-secao">
        <div className="container sobre-grid">
          <div className="sobre-texto">
            <h2 className="secao-titulo">Sobre a Casa Nobre</h2>
            <p>
              A <strong>Casa Nobre Colchões & Estofados</strong> nasceu com o
              propósito de oferecer conforto, elegância e qualidade para o
              seu lar. Trabalhamos com produtos selecionados que unem design
              sofisticado e alto padrão de durabilidade.
            </p>
            <p>
              Nossa equipe está pronta para ajudar você a encontrar o colchão
              ou o estofado ideal, com atendimento personalizado e orientação
              especializada.
            </p>
            <WhatsAppButton texto="Fale com um especialista" />
          </div>
          <div className="sobre-info">
            <div className="info-card">
              <h3>📍 Endereço</h3>
              <p>
                {loja.endereco.rua}<br />
                {loja.endereco.bairro}<br />
                {loja.endereco.cidade} — {loja.endereco.estado}<br />
                CEP {loja.endereco.cep}
              </p>
            </div>
            <div className="info-card">
              <h3>📞 Contato</h3>
              <p>
                Telefone: {loja.telefone}<br />
                WhatsApp disponível
              </p>
            </div>
            <div className="info-card">
              <h3>🕐 Horário</h3>
              <p>{loja.horario}</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
