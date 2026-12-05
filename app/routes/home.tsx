import { useState } from "react";
import type { Route } from "./+types/home";

import { Badge , Input } from "../components/atoms";
import { ProfileTypeCard } from "../components/molecules";
import { HeroSection } from "../components/organisms";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Teste CI/CD" },
    { name: "description", content: "Bem-vindo ao teste" },
  ];
}

export default function Home() {
  const [nome, setNome] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [perfilSelecionado, setPerfilSelecionado] = useState<string>("adotante");

  return (
    <div className="p-6" style={{ fontFamily: 'sans-serif' }}>
      {/* Teste do Organismo Principal: HeroSection */}
      <HeroSection
        onPrimaryClick={() => console.log("Clicou em: Quero encontrar meu pet")}
        onSecondaryClick={() => console.log("Clicou em: Quero divulgar um animal")}
      />

      {/* Teste da Molécula Base: ProfileTypeCard */}
      <div className="my-8">
        <h2 className="text-lg font-bold text-stone-900">
          Como você deseja continuar?
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          <ProfileTypeCard
            title="Adotante"
            description="Quero encontrar um novo companheiro para adotar com responsabilidade."
            icon={<span>🏠</span>}
            selected={perfilSelecionado === "adotante"}
            onSelect={() => setPerfilSelecionado("adotante")}
          />
          <ProfileTypeCard
            title="Anunciante"
            description="Resgatei ou cuido de um animal e quero divulgá-lo para adoção."
            icon={<span>🐾</span>}
            selected={perfilSelecionado === "anunciante"}
            onSelect={() => setPerfilSelecionado("anunciante")}
          />
          <ProfileTypeCard
            title="Instituição"
            description="Represento uma ONG ou abrigo e gerencio múltiplos animais."
            icon={<span>🏥</span>}
            selected={perfilSelecionado === "instituicao"}
            onSelect={() => setPerfilSelecionado("instituicao")}
          />
        </div>
      </div>
      <h2>Página Inicial</h2>
      <p>O ambiente de teste está limpo e pronto a ser utilizado.</p>

      {/* Teste das variações do componente <Badge/> */}
      <div className="flex gap-2 mt-4">
        <Badge variant="success" label="Disponível" />
        <Badge variant="warning" label="Médio Porte" />
        <Badge variant="neutral">Cachorro</Badge>
      </div>

      {/* Teste do Input */}
      <div className="flex flex-col gap-4 mt-6 max-w-md">
        <Input
          label="Nome do Pet"
          placeholder="Ex: Bento"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />

        <Input
          label="Senha"
          type={mostrarSenha ? "text" : "password"}
          placeholder="Digite sua senha"
          rightIcon={
            <button
              type="button"
              onClick={() => setMostrarSenha(!mostrarSenha)}
            >
              {mostrarSenha ? "Ocultar" : "Ver"}
            </button>
          }
        />

        <Input
          label="E-mail"
          type="email"
          defaultValue="email-invalido.com"
          error="Por favor, insira um endereço de e-mail válido."
        />
      </div>
    </div>
  );
}