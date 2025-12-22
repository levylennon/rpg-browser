/**
 * Script para popular o MongoDB com dados iniciais
 * Execute: npm run seed
 */

import mongoose from 'mongoose';
import 'dotenv/config';
import { defaultEnemies } from '../data/enemies';
import { defaultItems } from '../data/items';
import { defaultRecipes } from '../data/recipes';
import { defaultResources } from '../data/resources';
import { professions as defaultProfessions } from '../data/professions';

// Importar modelos diretamente
const EnemySchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  level: { type: Number, required: true },
  stats: {
    strength: { type: Number, required: true },
    intelligence: { type: Number, required: true },
    agility: { type: Number, required: true },
    wisdom: { type: Number, required: true },
    vitality: { type: Number, required: true },
    chance: { type: Number, required: true },
  },
  health: { type: Number, required: true },
  maxHealth: { type: Number, required: true },
  image: { type: String },
  rewards: {
    experience: { type: Number, required: true },
    gold: { type: Number, required: true },
    loot: [{
      itemId: { type: String, required: true },
      chance: { type: Number, required: true },
    }],
  },
});

const ItemSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  description: { type: String, required: true },
  type: { type: String, required: true },
  rarity: { type: String, required: true },
  level: { type: Number, required: true },
  stats: {
    strength: { type: Number },
    intelligence: { type: Number },
    agility: { type: Number },
    wisdom: { type: Number },
    vitality: { type: Number },
    chance: { type: Number },
  },
  sellPrice: { type: Number, required: true },
  buyPrice: { type: Number, required: true },
  image: { type: String },
  stackable: { type: Boolean, required: true },
  maxStack: { type: Number },
  recipe: {
    recipeId: { type: String },
    quantity: { type: Number },
  },
});

const RecipeSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  profession: { type: String, required: true },
  professionLevel: { type: Number, required: true },
  resultItemId: { type: String, required: true },
  ingredients: [{
    itemId: { type: String, required: true },
    quantity: { type: Number, required: true },
  }],
  experience: { type: Number, required: true },
  time: { type: Number, required: true },
});

const ResourceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, default: '' },
  image: { type: String, default: '' },
  level: { type: Number, required: true, default: 1 },
  sellPrice: { type: Number, required: true, default: 0 },
  buyPrice: { type: Number, required: true, default: 0 },
});

const ProfessionSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true,
    enum: ['alchemist', 'blacksmith', 'jeweler', 'tailor', 'carpenter', 'farmer'],
  },
  name: { type: String, required: true },
  description: { type: String, default: '' },
  icon: { type: String, default: '' },
});

const Enemy = mongoose.models.Enemy || mongoose.model('Enemy', EnemySchema);
const Item = mongoose.models.Item || mongoose.model('Item', ItemSchema);
const Recipe = mongoose.models.Recipe || mongoose.model('Recipe', RecipeSchema);
const Resource = mongoose.models.Resource || mongoose.model('Resource', ResourceSchema);
const Profession = mongoose.models.Profession || mongoose.model('Profession', ProfessionSchema);

// Note: defaultItems e defaultRecipes precisam ser exportados dos arquivos de data

async function seed() {
  try {
    const MONGODB_URI = process.env.MONGODB_URI;
    
    if (!MONGODB_URI) {
      throw new Error('Por favor, defina a variável de ambiente MONGODB_URI no arquivo .env.local');
    }

    console.log('🔌 Conectando ao MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Conectado ao MongoDB');

    // Limpar dados existentes
    await Enemy.deleteMany({});
    await Item.deleteMany({});
    await Recipe.deleteMany({});
    await Resource.deleteMany({});
    await Profession.deleteMany({});

    // Inserir monstros (remover campo id)
    const enemiesData = defaultEnemies.map(({ id, ...enemy }) => enemy);
    const enemies = await Enemy.insertMany(enemiesData);
    console.log(`✅ ${enemies.length} monstros inseridos`);

    // Inserir itens (remover campo id)
    const itemsData = defaultItems.map(({ id, ...item }) => item);
    const items = await Item.insertMany(itemsData);
    console.log(`✅ ${items.length} itens inseridos`);

    // Criar um mapa de id antigo para _id novo dos itens
    const itemIdMap = new Map<string, string>();
    defaultItems.forEach((item, index) => {
      if (items[index]) {
        itemIdMap.set(item.id, items[index]._id.toString());
      }
    });

          // Inserir recursos (remover campo id e campos obsoletos)
          const resourcesData = defaultResources.map(({ id, ...resource }) => {
            const { rarity, stackable, maxStack, ...rest } = resource as any;
            return rest;
          });
          const resources = await Resource.insertMany(resourcesData);
          console.log(`✅ ${resources.length} recursos inseridos`);

    // Inserir profissões
    const professions = await Profession.insertMany(defaultProfessions);
    console.log(`✅ ${professions.length} profissões inseridas`);

    // Inserir receitas (remover campo id e atualizar resultItemId para _id)
    const recipesData = defaultRecipes.map(({ id, resultItemId, ...recipe }) => {
      // Converter resultItemId antigo para _id do MongoDB
      const newResultItemId = itemIdMap.get(resultItemId) || resultItemId;
      return {
        ...recipe,
        resultItemId: newResultItemId,
      };
    });
    const recipes = await Recipe.insertMany(recipesData);
    console.log(`✅ ${recipes.length} receitas inseridas`);

    console.log('✅ Seed concluído com sucesso!');
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Erro ao fazer seed:', error);
    await mongoose.connection.close();
    process.exit(1);
  }
}

seed();

