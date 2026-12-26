import { useEffect, useState } from "react";
import type { Route } from "./+types/home";

import { Badge, Input } from "../components/atoms";
import {
  createPetShowcase,
  fetchPetsShowcase,
  type PetItem,
} from "../services/petsService";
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
  const [ativo, setAtivo] = useState(false);

  const [pets, setPets] = useState<PetItem[]>([
    { id: 1, nome: "Bento", especie: "Cachorro", cidade: "Serra Talhada - PE", adotado: false },
    { id: 2, nome: "Luna", especie: "Gato", cidade: "Triunfo - PE", adotado: false },
    { id: 3, nome: "Nina", especie: "Coelho", cidade: "Serra Talhada - PE", adotado: true },
  ]);
  const [filtroCidade, setFiltroCidade] = useState("todas");
  const [novoNome, setNovoNome] = useState("");
  const [novaEspecie, setNovaEspecie] = useState("Cachorro");
  const [novaCidade, setNovaCidade] = useState("Serra Talhada - PE");
  const [formError, setFormError] = useState<string | null>(null);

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

  async function handleFormSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const nomeLimpo = novoNome.trim();
    const especieLimpa = novaEspecie.trim();
    const cidadeLimpa = novaCidade.trim();

    if (!nomeLimpo || !especieLimpa || !cidadeLimpa) {
      setFormError("Preencha nome, espécie e cidade do pet.");
      return;
    }

    setFormError(null);
    setErrorMessage(null);
    setSuccessMessage(null);
    setIsSubmitting(true);

    try {
      const petCriado = await createPetShowcase({
        nome: nomeLimpo,
        especie: especieLimpa,
        cidade: cidadeLimpa,
      });

      setPets((prev) => [...prev, petCriado]);
      setSuccessMessage(`${petCriado.nome} cadastrado com sucesso!`);

      // Limpa os campos apenas após sucesso
      setNovoNome("");
      setNovaEspecie("Cachorro");
      setNovaCidade("Serra Talhada - PE");
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Erro ao cadastrar pet."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="w-full p-4 sm:p-6 lg:p-8" style={{ fontFamily: "sans-serif" }}>
      <h1 className="text-xl font-bold sm:text-2xl lg:text-3xl">Página Inicial</h1>
      <p className="mt-1 text-sm text-stone-600 sm:text-base">
        O ambiente de teste está limpo e pronto a ser utilizado.
      </p>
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

        <form
        onSubmit={handleFormSubmit}
        noValidate
        className="mt-4 flex flex-col gap-3 rounded-xl border border-stone-200 bg-stone-50/60 p-4"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label htmlFor="pet-nome" className="block text-xs font-semibold text-stone-800">
              Nome do pet
            </label>
            <input
              id="pet-nome"
              type="text"
              value={novoNome}
              aria-invalid={Boolean(formError && !novoNome.trim())}
              aria-describedby={formError ? "pet-form-error" : undefined}
              placeholder="Ex: Julin"
              onChange={(e) => {
                setNovoNome(e.target.value);
                if (formError) setFormError(null);
              }}
              className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900"
            />
          </div>

          <div>
            <label htmlFor="pet-especie" className="block text-xs font-semibold text-stone-800">
              Espécie
            </label>
            <input
              id="pet-especie"
              type="text"
              value={novaEspecie}
              aria-invalid={Boolean(formError && !novaEspecie.trim())}
              aria-describedby={formError ? "pet-form-error" : undefined}
              onChange={(e) => {
                setNovaEspecie(e.target.value);
                if (formError) setFormError(null);
              }}
              className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900"
            />
          </div>

          <div>
            <label htmlFor="pet-cidade" className="block text-xs font-semibold text-stone-800">
              Cidade
            </label>
            <input
              id="pet-cidade"
              type="text"
              value={novaCidade}
              aria-invalid={Boolean(formError && !novaCidade.trim())}
              aria-describedby={formError ? "pet-form-error" : undefined}
              onChange={(e) => {
                setNovaCidade(e.target.value);
                if (formError) setFormError(null);
              }}
              className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900"
            />
          </div>
        </div>

        {formError && (
          <p id="pet-form-error" role="alert" className="text-xs font-medium text-red-700">
            {formError}
          </p>
        )}

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-[#E5A93B] px-4 py-2 text-sm font-medium text-[#2B2118] hover:bg-[#d69a2e] disabled:opacity-60 sm:w-auto"
          >
            {isSubmitting ? "Salvando..." : "Cadastrar pet"}
          </button>
        </div>
      </form>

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