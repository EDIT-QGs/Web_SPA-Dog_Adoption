import { useEffect, useState } from "react";
import type { Route } from "./+types/home";

import { Badge, Input } from "../components/atoms";
import {
  createPetShowcase,
  fetchPetsShowcase,
  type PetItem,
} from "../services/petsService";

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

  const [pets, setPets] = useState<PetItem[]>([
    { id: 1, nome: "Bento", especie: "Cachorro", cidade: "Serra Talhada - PE", adotado: false },
    { id: 2, nome: "Luna", especie: "Gato", cidade: "Triunfo - PE", adotado: false },
    { id: 3, nome: "Nina", especie: "Coelho", cidade: "Serra Talhada - PE", adotado: true },
  ]);
  const [filtroCidade, setFiltroCidade] = useState("todas");

  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Valores derivados calculados direto na renderização (sem useState redundante)
  const petsFiltrados =
    filtroCidade === "todas"
      ? pets
      : pets.filter((pet) => pet.cidade === filtroCidade);
  const totalDisponiveis = pets.filter((pet) => !pet.adotado).length;

  useEffect(() => {
    let active = true;

    async function loadPets() {
      setIsLoading(true);
      setErrorMessage(null);

      try {
        const data = await fetchPetsShowcase();
        if (active) {
          setPets(data);
        }
      } catch (err) {
        if (active) {
          setErrorMessage(
            err instanceof Error ? err.message : "Falha inesperada ao buscar pets."
          );
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    }

    void loadPets();

    return () => {
      active = false;
    };
  }, []);

  async function handleAddPetFromService() {
    setIsSubmitting(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const novoPet = await createPetShowcase({
        nome: "Julin",
        especie: "Calopsita",
        cidade: "Serra Talhada - PE",
      });

      setPets((prev) => [...prev, novoPet]);
      setSuccessMessage(`${novoPet.nome} adicionado com sucesso!`);
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Não foi possível adicionar o pet."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  function alternarAdocao(id: number) {
    setPets((prev) =>
      prev.map((pet) =>
        pet.id === id ? { ...pet, adotado: !pet.adotado } : pet
      )
    );
  }

  function removerPet(id: number) {
    setPets((prev) => prev.filter((pet) => pet.id !== id));
  }

  return (
    <div className="w-full p-4 sm:p-6 lg:p-8" style={{ fontFamily: "sans-serif" }}>
      <h1 className="text-xl font-bold sm:text-2xl lg:text-3xl">Página Inicial</h1>
      <p className="mt-1 text-sm text-stone-600 sm:text-base">
        O ambiente de teste está limpo e pronto a ser utilizado.
      </p>

      {/* Teste das variações do componente <Badge/> */}
      <div className="mt-4 flex flex-wrap gap-2 sm:gap-3">
        <Badge variant="success" label="Disponível" />
        <Badge variant="warning" label="Médio Porte" />
        <Badge variant="neutral">Cachorro</Badge>
      </div>

      <div className="mt-4">
        <button
          type="button"
          onClick={() => setAtivo((prev) => !prev)}
          className="w-full rounded-lg bg-stone-900 px-4 py-2 text-sm font-medium text-white sm:w-auto"
        >
          {ativo ? "Selecionado" : "Ação responsiva"}
        </button>
      </div>

      {/* Teste do Input */}
      <div className="mt-6 flex max-w-md flex-col gap-4">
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

      {/* Vitrine com estado imutável, valor derivado e serviço GET/POST */}
      <section className="mt-8 w-full rounded-2xl border border-stone-200 p-4 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-bold text-stone-900">
              Pequenas patas. Grandes histórias.
            </h3>
            <p className="text-sm text-stone-600">
              {totalDisponiveis} de {pets.length} disponíveis para adoção
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <select
              aria-label="Filtrar por cidade"
              value={filtroCidade}
              onChange={(e) => setFiltroCidade(e.target.value)}
              className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm sm:w-auto"
            >
              <option value="todas">Todas as cidades</option>
              <option value="Serra Talhada - PE">Serra Talhada - PE</option>
              <option value="Triunfo - PE">Triunfo - PE</option>
            </select>

            <button
              type="button"
              disabled={isSubmitting}
              onClick={handleAddPetFromService}
              className="w-full rounded-lg bg-[#E5A93B] px-3 py-2 text-sm font-medium text-[#2B2118] hover:bg-[#d69a2e] disabled:opacity-60 sm:w-auto"
            >
              {isSubmitting ? "Adicionando..." : "+ Adicionar Julin"}
            </button>
          </div>
        </div>

        {isLoading && (
          <p className="mt-3 text-sm text-stone-600">Carregando pets...</p>
        )}

        {errorMessage && (
          <p role="alert" className="mt-3 text-sm font-medium text-red-700">
            {errorMessage}
          </p>
        )}

        {successMessage && (
          <p role="status" className="mt-3 text-sm font-medium text-emerald-800">
            {successMessage}
          </p>
        )}

        <ul className="mt-4 flex flex-col gap-3">
          {petsFiltrados.map((pet) => (
            <li
              key={pet.id}
              className="flex flex-col gap-3 rounded-xl border border-stone-200 p-3.5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-stone-900">{pet.nome}</span>
                  <Badge
                    variant={pet.adotado ? "neutral" : "success"}
                    label={pet.adotado ? "Adotado" : "Disponível"}
                  />
                </div>
                <span className="text-xs text-stone-600">
                  {pet.especie} • {pet.cidade}
                </span>
              </div>

              <div className="flex flex-col gap-2 sm:flex-row">
                <button
                  type="button"
                  onClick={() => alternarAdocao(pet.id)}
                  className="w-full rounded-lg bg-stone-900 px-3 py-1.5 text-xs font-medium text-white sm:w-auto"
                >
                  {pet.adotado ? "Disponibilizar" : "Marcar adotado"}
                </button>
                <button
                  type="button"
                  onClick={() => removerPet(pet.id)}
                  className="w-full rounded-lg border border-red-300 px-3 py-1.5 text-xs font-medium text-red-700 sm:w-auto"
                >
                  Remover
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}