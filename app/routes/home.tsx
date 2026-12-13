import { useState } from "react";
import type { Route } from "./+types/home";

import { Badge , Input } from "../components/atoms";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Teste CI/CD" },
    { name: "description", content: "Bem-vindo ao teste" },
  ];
}

export default function Home() {
  const [nome, setNome] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [ativo, setAtivo] = useState(false);

  return (
    <div className="p-4 sm:p-6 lg:p-8" style={{ fontFamily: "sans-serif" }}>
      <h1 className="text-xl font-bold sm:text-2xl lg:text-3xl">Página Inicial</h1>
      <p className="mt-1 text-sm text-stone-600 sm:text-base">
        O ambiente de teste está limpo e pronto a ser utilizado.
      </p>

      {/* Teste das variações do componente <Badge/> */}
     <div className="mt-4 flex flex-wrap gap-2 sm:gap-3">
        <Badge variant="success" label="Disponível" />
        <Badge variant="warning" label="Médio Porte" />
        <Badge variant="neutral">Cachorro</Badge>
        <div className="mt-4">
          <button
            type="button"
            onClick={() => setAtivo((prev) => !prev)}
            className="w-full rounded-lg bg-stone-900 px-4 py-2 text-sm font-medium text-white sm:w-auto"
          >
            {ativo ? "Selecionado" : "Ação responsiva"}
          </button>
        </div>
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