'use client';

import React, { useState } from 'react';
import { useCharacter } from '@/hooks/useCharacter';
import { useInventory } from '@/hooks/useInventory';
import { mockEnemies } from '@/data/enemies';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Badge } from '@/components/ui/Badge';
import { Battle, Enemy } from '@/types';
import { calculateDamage, calculateCriticalChance, applyCriticalDamage } from '@/lib/utils';
import { getItemById } from '@/data/items';

export default function CombatPage() {
  const { character, getTotalStats, takeDamage, heal, addExperience } = useCharacter();
  const { addItem } = useInventory();
  const [battle, setBattle] = useState<Battle | null>(null);
  const [battleLog, setBattleLog] = useState<string[]>([]);

  const playerStats = getTotalStats();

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

  const playerAttack = () => {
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
      
      // Loot
      battle.enemy.rewards.loot?.forEach(loot => {
        if (Math.random() < loot.chance) {
          const item = getItemById(loot.itemId);
          if (item) {
            addItem(item, 1);
            setBattleLog(prev => [...prev, `Você ganhou: ${item.name}!`]);
          }
        }
      });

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
            {mockEnemies.map((enemy) => (
              <div
                key={enemy.id}
                className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-gray-900 dark:text-white">{enemy.name}</h3>
                  <Badge variant="danger">Nv. {enemy.level}</Badge>
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  <div>Vida: {enemy.maxHealth}</div>
                  <div>Força: {enemy.stats.strength}</div>
                  <div>Recompensa: {enemy.rewards.experience} exp</div>
                </div>
                <Button
                  onClick={() => startBattle(enemy)}
                  className="w-full"
                  size="sm"
                  disabled={character.health <= 0}
                >
                  Lutar
                </Button>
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
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900 dark:text-white">Você</h3>
                    <Badge>Nv. {character.level}</Badge>
                  </div>
                  <ProgressBar
                    current={battle.playerHealth}
                    max={character.maxHealth}
                    label="Vida"
                    color="red"
                  />
                </div>

                {/* Enemy */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900 dark:text-white">{battle.enemy.name}</h3>
                    <Badge variant="danger">Nv. {battle.enemy.level}</Badge>
                  </div>
                  <ProgressBar
                    current={battle.enemyHealth}
                    max={battle.enemy.maxHealth}
                    label="Vida"
                    color="red"
                  />
                </div>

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
            <Card title="Log da Batalha">
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {battleLog.map((log, idx) => (
                  <div key={idx} className="text-sm text-gray-700 dark:text-gray-300">
                    {log}
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}

