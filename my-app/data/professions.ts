import { Profession } from '@/types';

export const professions: Profession[] = [
  {
    id: 'alchemist',
    name: 'Alquimista',
    description: 'Cria poções e elixires mágicos',
  },
  {
    id: 'blacksmith',
    name: 'Ferreiro',
    description: 'Forja armas e armaduras de metal',
  },
  {
    id: 'jeweler',
    name: 'Joalheiro',
    description: 'Cria anéis, amuletos e joias',
  },
  {
    id: 'tailor',
    name: 'Alfaiate',
    description: 'Cria roupas e armaduras de tecido',
  },
  {
    id: 'carpenter',
    name: 'Carpinteiro',
    description: 'Trabalha com madeira para criar itens',
  },
  {
    id: 'farmer',
    name: 'Fazendeiro',
    description: 'Cultiva recursos naturais',
  },
];

export const getProfessionById = (id: Profession['id']): Profession | undefined => {
  return professions.find(prof => prof.id === id);
};

