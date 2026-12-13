export interface PetItem {
  id: number;
  nome: string;
  especie: string;
  cidade: string;
  adotado: boolean;
}

export interface CreatePetPayload {
  nome: string;
  especie: string;
  cidade: string;
}

const PETS_ENDPOINT = "https://jsonplaceholder.typicode.com/posts";

export async function fetchPetsShowcase(): Promise<PetItem[]> {
  const response = await fetch(`${PETS_ENDPOINT}?_limit=3`);

  if (!response.ok) {
    throw new Error(`Erro ao carregar pets (${response.status})`);
  }

  const rawData: Array<{ id: number; title: string }> = await response.json();

  // Mapeia o retorno tipado para o domínio de pets do PataNova
  const fallbackPets: PetItem[] = [
    { id: 1, nome: "Bento", especie: "Cachorro", cidade: "Serra Talhada - PE", adotado: false },
    { id: 2, nome: "Luna", especie: "Gato", cidade: "Triunfo - PE", adotado: false },
    { id: 3, nome: "Nina", especie: "Coelho", cidade: "Serra Talhada - PE", adotado: true },
  ];

  return rawData.map((item, index) => ({
    id: item.id,
    nome: fallbackPets[index]?.nome ?? `Pet #${item.id}`,
    especie: fallbackPets[index]?.especie ?? "Cachorro",
    cidade: fallbackPets[index]?.cidade ?? "Serra Talhada - PE",
    adotado: fallbackPets[index]?.adotado ?? false,
  }));
}

export async function createPetShowcase(payload: CreatePetPayload): Promise<PetItem> {
  const response = await fetch(PETS_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Erro ao cadastrar pet (${response.status})`);
  }

  const created: { id?: number } = await response.json();

  return {
    id: created.id ?? Date.now(),
    nome: payload.nome,
    especie: payload.especie,
    cidade: payload.cidade,
    adotado: false,
  };
}