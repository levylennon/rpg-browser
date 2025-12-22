/**
 * Funções auxiliares para chamadas à API
 */

const API_BASE = '/api';

export async function fetchEnemies() {
  const res = await fetch(`${API_BASE}/enemies`);
  if (!res.ok) throw new Error('Erro ao buscar monstros');
  return res.json();
}

export async function fetchEnemy(id: string) {
  const res = await fetch(`${API_BASE}/enemies/${id}`);
  if (!res.ok) throw new Error('Erro ao buscar monstro');
  return res.json();
}

export async function createEnemy(data: any) {
  const res = await fetch(`${API_BASE}/enemies`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Erro ao criar monstro');
  }
  return res.json();
}

export async function updateEnemy(id: string, data: any) {
  const res = await fetch(`${API_BASE}/enemies/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Erro ao atualizar monstro');
  }
  return res.json();
}

export async function deleteEnemy(id: string) {
  const res = await fetch(`${API_BASE}/enemies/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Erro ao deletar monstro');
  }
  return res.json();
}

export async function fetchItems(type?: string, rarity?: string) {
  const params = new URLSearchParams();
  if (type) params.append('type', type);
  if (rarity) params.append('rarity', rarity);
  const query = params.toString();
  const res = await fetch(`${API_BASE}/items${query ? `?${query}` : ''}`);
  if (!res.ok) throw new Error('Erro ao buscar itens');
  return res.json();
}

export async function fetchItem(id: string) {
  const res = await fetch(`${API_BASE}/items/${id}`);
  if (!res.ok) throw new Error('Erro ao buscar item');
  return res.json();
}

export async function createItem(data: any) {
  const res = await fetch(`${API_BASE}/items`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Erro ao criar item');
  }
  return res.json();
}

export async function updateItem(id: string, data: any) {
  const res = await fetch(`${API_BASE}/items/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Erro ao atualizar item');
  }
  return res.json();
}

export async function deleteItem(id: string) {
  const res = await fetch(`${API_BASE}/items/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Erro ao deletar item');
  }
  return res.json();
}

export async function fetchRecipes(profession?: string) {
  const params = new URLSearchParams();
  if (profession) params.append('profession', profession);
  const query = params.toString();
  const res = await fetch(`${API_BASE}/recipes${query ? `?${query}` : ''}`);
  if (!res.ok) throw new Error('Erro ao buscar receitas');
  return res.json();
}

export async function fetchRecipe(id: string) {
  const res = await fetch(`${API_BASE}/recipes/${id}`);
  if (!res.ok) throw new Error('Erro ao buscar receita');
  return res.json();
}

export async function createRecipe(data: any) {
  const res = await fetch(`${API_BASE}/recipes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Erro ao criar receita');
  }
  return res.json();
}

export async function updateRecipe(id: string, data: any) {
  const res = await fetch(`${API_BASE}/recipes/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Erro ao atualizar receita');
  }
  return res.json();
}

export async function deleteRecipe(id: string) {
  const res = await fetch(`${API_BASE}/recipes/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Erro ao deletar receita');
  }
  return res.json();
}

// Resource API calls
export async function fetchResources() {
  const res = await fetch(`${API_BASE}/resources`);
  if (!res.ok) throw new Error('Erro ao buscar recursos');
  return res.json();
}

export async function fetchResource(id: string) {
  const res = await fetch(`${API_BASE}/resources/${id}`);
  if (!res.ok) throw new Error('Erro ao buscar recurso');
  return res.json();
}

export async function createResource(data: any) {
  const res = await fetch(`${API_BASE}/resources`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Erro ao criar recurso');
  }
  return res.json();
}

export async function updateResource(id: string, data: any) {
  const res = await fetch(`${API_BASE}/resources/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Erro ao atualizar recurso');
  }
  return res.json();
}

export async function deleteResource(id: string) {
  const res = await fetch(`${API_BASE}/resources/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Erro ao deletar recurso');
  }
  return res.json();
}

// Profession API calls
export async function fetchProfessions() {
  const res = await fetch(`${API_BASE}/professions`);
  if (!res.ok) throw new Error('Erro ao buscar profissões');
  return res.json();
}

export async function fetchProfession(id: string) {
  const res = await fetch(`${API_BASE}/professions/${id}`);
  if (!res.ok) throw new Error('Erro ao buscar profissão');
  return res.json();
}

export async function createProfession(data: any) {
  const res = await fetch(`${API_BASE}/professions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Erro ao criar profissão');
  }
  return res.json();
}

export async function updateProfession(id: string, data: any) {
  const res = await fetch(`${API_BASE}/professions/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Erro ao atualizar profissão');
  }
  return res.json();
}

export async function deleteProfession(id: string) {
  const res = await fetch(`${API_BASE}/professions/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Erro ao deletar profissão');
  }
  return res.json();
}

