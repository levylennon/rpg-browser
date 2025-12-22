'use client';

import React, { useState } from 'react';
import { useCharacter } from '@/hooks/useCharacter';
import { useInventory } from '@/hooks/useInventory';
import { initEnemiesCache } from '@/data/enemies';
import { Card } from '@/components/layouts/Card';
import { Button } from '@/components/layouts/Button';
import { Fighter } from '@/components/fight/Fighter';
import { Monster } from '@/components/fight/Monster';
import { BattleLog } from '@/components/fight/BattleLog';
import { Battle, Enemy } from '@/types';
import { calculateDamage, calculateCriticalChance, applyCriticalDamage } from '@/lib/utils';
import { getItemByIdAsync, initItemsCache } from '@/data/items';

export default function CombatPage() {
  const { character, getTotalStats, takeDamage, heal, addExperience, addGold } = useCharacter();
  const { addItem } = useInventory();
  const [battle, setBattle] = useState<Battle | null>(null);
  const [battleLog, setBattleLog] = useState<string[]>([]);
  const [enemies, setEnemies] = useState<Enemy[]>([]);

  const playerStats = getTotalStats();

  // Carregar monstros e itens da API
  React.useEffect(() => {
    initEnemiesCache().then((enemies) => {
      setEnemies(enemies);
    }).catch(() => {
      // Se falhar, usar dados padrão
      setEnemies([]);
    });
    initItemsCache();
  }, []);

  const startBattle = (enemy: Enemy) => {
    const newBattle: Battle = {
      id: `battle-${Date.now()}`,
      enemy: { ...enemy, health: enemy.maxHealth },
      playerHealth: character.health,
      enemyHealth: enemy.maxHealth,
      turn: 'player',
      status: 'active',
    };
    setBattle(newBattle);
    setBattleLog([`Batalha iniciada contra ${enemy.name}!`]);
  };

  const playerAttack = async () => {
    if (!battle || battle.status !== 'active' || battle.turn !== 'player') return;

    const criticalChance = calculateCriticalChance(playerStats);
    const isCritical = Math.random() * 100 < criticalChance;
    const baseDamage = calculateDamage(playerStats, battle.enemy.stats);
    const damage = applyCriticalDamage(baseDamage, isCritical);

    const newEnemyHealth = Math.max(0, battle.enemyHealth - damage);
    const logMessage = isCritical
      ? `Você atacou ${battle.enemy.name} causando ${damage} de dano CRÍTICO!`
      : `Você atacou ${battle.enemy.name} causando ${damage} de dano!`;

    setBattleLog(prev => [...prev, logMessage]);

    if (newEnemyHealth <= 0) {
      // Vitória
      const goldReward = battle.enemy.rewards.gold;
      const expReward = battle.enemy.rewards.experience;
      
      addExperience(expReward);
      addGold(goldReward);
      
      // Loot
      if (battle.enemy.rewards.loot) {
        const lootPromises = battle.enemy.rewards.loot.map(async (loot) => {
          if (Math.random() < loot.chance) {
            const item = await getItemByIdAsync(loot.itemId);
            if (item) {
              addItem(item, 1);
              return item.name;
            }
          }
          return null;
        });
        
        const lootResults = await Promise.all(lootPromises);
        lootResults.forEach((itemName) => {
          if (itemName) {
            setBattleLog(prev => [...prev, `Você ganhou: ${itemName}!`]);
          }
        });
      }

      setBattleLog(prev => [
        ...prev,
        `Você venceu! Ganhou ${expReward} exp e ${goldReward} moedas!`,
      ]);

      setBattle({
        ...battle,
        enemyHealth: 0,
        status: 'victory',
      });
      return;
    }

    // Próximo turno do inimigo
    setTimeout(() => {
      enemyAttack({ ...battle, enemyHealth: newEnemyHealth });
    }, 500);
  };

  const enemyAttack = (currentBattle: Battle) => {
    if (currentBattle.status !== 'active') return;

    const criticalChance = calculateCriticalChance(currentBattle.enemy.stats);
    const isCritical = Math.random() * 100 < criticalChance;
    const baseDamage = calculateDamage(currentBattle.enemy.stats, playerStats);
    const damage = applyCriticalDamage(baseDamage, isCritical);

    const newPlayerHealth = Math.max(0, currentBattle.playerHealth - damage);
    const logMessage = isCritical
      ? `${currentBattle.enemy.name} atacou você causando ${damage} de dano CRÍTICO!`
      : `${currentBattle.enemy.name} atacou você causando ${damage} de dano!`;

    setBattleLog(prev => [...prev, logMessage]);
    takeDamage(damage);

    if (newPlayerHealth <= 0) {
      setBattleLog(prev => [...prev, 'Você foi derrotado!']);
      setBattle({
        ...currentBattle,
        playerHealth: 0,
        status: 'defeat',
      });
      return;
    }

    setBattle({
      ...currentBattle,
      playerHealth: newPlayerHealth,
      turn: 'player',
    });
  };

  const endBattle = () => {
    if (battle?.status === 'victory') {
      heal(character.maxHealth); // Restaurar vida após vitória
    }
    setBattle(null);
    setBattleLog([]);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Combate</h1>
      </div>

      {!battle ? (
        <Card title="Selecione um Inimigo">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {enemies.map((enemy) => (
              <div
                key={enemy.id}
                className="bg-gray-800 border border-gray-700 rounded-lg overflow-hidden hover:shadow-lg hover:border-gray-600 transition-all cursor-pointer"
                onClick={() => !(character.health <= 0) && startBattle(enemy)}
              >
                {/* Área da Imagem */}
                <div className="w-full h-48 bg-black flex items-center justify-center relative">
                  {enemy.image ? (
                    <img 
                      src={enemy.image}
                      alt={enemy.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                        (e.target as HTMLImageElement).parentElement!.classList.add('bg-black');
                      }}
                    />
                  ) : (
                    <div className="w-full h-full bg-black flex items-center justify-center">
                      <span className="text-gray-600 text-4xl">👾</span>
                    </div>
                  )}
                </div>

                {/* Informações do Inimigo */}
                <div className="p-4 bg-gray-800">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold text-white">{enemy.name}</h3>
                    <div className="flex items-center gap-1 text-gray-300 text-sm">
                      <span>Lvl.</span>
                      <span className="font-semibold text-white">{enemy.level}</span>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="space-y-2 mb-4 text-sm">
                    <div className="flex items-center justify-between text-gray-300">
                      <span>Vida:</span>
                      <span className="text-white font-semibold">{enemy.maxHealth}</span>
                    </div>
                    <div className="flex items-center justify-between text-gray-300">
                      <span>Força:</span>
                      <span className="text-white font-semibold">{enemy.stats.strength}</span>
                    </div>
                    <div className="flex items-center justify-between text-gray-300">
                      <span>Recompensa:</span>
                      <span className="text-yellow-400 font-semibold">{enemy.rewards.experience} exp</span>
                    </div>
                    <div className="flex items-center justify-between text-gray-300">
                      <span>Ouro:</span>
                      <span className="text-yellow-400 font-semibold">{enemy.rewards.gold} 🪙</span>
                    </div>
                  </div>

                  {/* Botão de Lutar */}
                  <Button
                    onClick={(e) => {
                      e.stopPropagation();
                      startBattle(enemy);
                    }}
                    className="w-full"
                    size="sm"
                    disabled={character.health <= 0}
                  >
                    {character.health <= 0 ? 'Você está morto' : 'Lutar'}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Battle Area */}
          <div className="lg:col-span-2 space-y-4">
            <Card title="Batalha">
              <div className="space-y-6">
                {/* Player */}
                <Fighter
                  character={character}
                  currentHealth={battle.playerHealth}
                  level={character.level}
                />

                {/* Enemy */}
                <Monster
                  enemy={battle.enemy}
                  currentHealth={battle.enemyHealth}
                />

                {/* Actions */}
                {battle.status === 'active' && battle.turn === 'player' && (
                  <div className="flex gap-2">
                    <Button onClick={playerAttack} className="flex-1">
                      Atacar
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setBattle({ ...battle, status: 'fled' });
                        setBattleLog(prev => [...prev, 'Você fugiu da batalha!']);
                      }}
                    >
                      Fugir
                    </Button>
                  </div>
                )}

                {battle.status !== 'active' && (
                  <Button onClick={endBattle} className="w-full">
                    {battle.status === 'victory' ? 'Continuar' : 'Voltar'}
                  </Button>
                )}
              </div>
            </Card>
          </div>

          {/* Battle Log */}
          <div>
            <BattleLog logs={battleLog} />
          </div>
        </div>
      )}
    </div>
  );
}

