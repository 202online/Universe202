// Universe202/UI/ZimuDuelBoard.js
// FLUX POINT: ZIMU — 100-CARD DATABASE, 3X2 DUEL ENGINE, REFLEX WINDOWS, 4 QUADRANT ARCADES & 202-OS DECKBUILDER

export const ZIMU_100_CARDS = [
  // DECK 1: OVERLOAD BLITZ (#001 - #048)
  { id: 1, name: 'Impkin', deck: 'OVERLOAD', type: 'Zimu', rank: 'Core', atk: 1, hp: 1, cost: 0, req: null, text: 'Vanilla.' },
  { id: 2, name: 'Skitter', deck: 'OVERLOAD', type: 'Zimu', rank: 'Core', atk: 2, hp: 1, cost: 0, req: null, text: 'Vanilla.' },
  { id: 3, name: 'Vexwing', deck: 'OVERLOAD', type: 'Zimu', rank: 'Core', atk: 2, hp: 0, cost: 0, req: null, text: 'Can attack an adjacent horizontal lane instead of directly forward.' },
  { id: 4, name: 'Aetheris', deck: 'OVERLOAD', type: 'Zimu', rank: 'Core', atk: 1, hp: 2, cost: 0, req: null, text: 'When sacrificed for a summon requirement, refund +1 LP.' },
  { id: 5, name: 'Zephling', deck: 'OVERLOAD', type: 'Zimu', rank: 'Core', atk: 4, hp: 0, cost: 1, req: null, text: 'Vanilla.' },
  { id: 6, name: 'Stingfae', deck: 'OVERLOAD', type: 'Zimu', rank: 'Core', atk: 3, hp: 1, cost: 1, req: null, text: 'When attacking an empty lane, draw 1 Tactic card.' },
  { id: 7, name: 'Ignis', deck: 'OVERLOAD', type: 'Zimu', rank: 'Core', atk: 3, hp: 1, cost: 0, req: null, text: 'Vanilla.' },
  { id: 8, name: 'Crystis', deck: 'OVERLOAD', type: 'Zimu', rank: 'Core', atk: 4, hp: 0, cost: 0, req: null, text: 'Vanilla.' },
  { id: 9, name: 'Thundrel', deck: 'OVERLOAD', type: 'Zimu', rank: 'Core', atk: 3, hp: 0, cost: 1, req: null, text: 'Vanilla.' },
  { id: 10, name: 'Pyreling', deck: 'OVERLOAD', type: 'Zimu', rank: 'Core', atk: 2, hp: 1, cost: 0, req: null, text: 'Vanilla.' },
  { id: 11, name: 'Bramblet', deck: 'OVERLOAD', type: 'Zimu', rank: 'Core', atk: 1, hp: 1, cost: 0, req: null, text: 'Vanilla.' },
  { id: 12, name: 'Phaseling', deck: 'OVERLOAD', type: 'Zimu', rank: 'Core', atk: 3, hp: 1, cost: 2, req: null, text: 'When played, swap positions with another face-up friendly Zimu.' },
  { id: 13, name: 'Wisp', deck: 'OVERLOAD', type: 'Zimu', rank: 'Core', atk: 2, hp: 2, cost: 1, req: null, text: 'Once per turn, pay 1 LP to cancel attack and slide or swap lanes.' },
  { id: 14, name: 'Sylphbud', deck: 'OVERLOAD', type: 'Zimu', rank: 'Core', atk: 1, hp: 1, cost: 1, req: null, text: 'When played, deploy an additional Sylphbud from deck to an adjacent slot.' },
  { id: 15, name: 'Griflet', deck: 'OVERLOAD', type: 'Zimu', rank: 'Militia', atk: 4, hp: 1, cost: 2, req: null, text: 'Attacking an empty slot deals 6 direct damage instead of 4.' },
  { id: 16, name: 'Vesper Lycan', deck: 'OVERLOAD', type: 'Zimu', rank: 'Militia', atk: 4, hp: 2, cost: 3, req: null, text: 'Spend 4 LP to resurrect Vesper Lycan from Graveyard to empty slot.' },
  { id: 17, name: 'Cinderbane Ruin', deck: 'OVERLOAD', type: 'Zimu', rank: 'Militia', atk: 4, hp: 5, cost: 3, req: null, text: 'In Redline State, stats permanently mutate into [ATK 8 / HP 2].' },
  { id: 18, name: 'Hellpup', deck: 'OVERLOAD', type: 'Zimu', rank: 'Militia', atk: 5, hp: 2, cost: 2, req: null, text: 'Vanilla.' },
  { id: 19, name: 'Ripsaw', deck: 'OVERLOAD', type: 'Zimu', rank: 'Militia', atk: 4, hp: 4, cost: 3, req: null, text: 'While in Redline State, Ripsaw gains +1 ATK.' },
  { id: 20, name: 'Gorgor', deck: 'OVERLOAD', type: 'Zimu', rank: 'Militia', atk: 6, hp: 1, cost: 2, req: null, text: 'Vanilla.' },
  { id: 21, name: 'Abyssal Cyclops', deck: 'OVERLOAD', type: 'Zimu', rank: 'Mythic', atk: 7, hp: 5, cost: 4, req: '2 Core OR 1 Militia', text: 'Vanilla.' },
  { id: 22, name: 'Aether-Seer Wyvern', deck: 'OVERLOAD', type: 'Zimu', rank: 'Mythic', atk: 6, hp: 5, cost: 4, req: '2 Core OR 1 Militia', text: 'On successful shatter, look at opponent hand.' },
  { id: 23, name: 'Marrow-Bound Chimera', deck: 'OVERLOAD', type: 'Zimu', rank: 'Mythic', atk: 5, hp: 6, cost: 5, req: '2 Core OR 1 Militia', text: 'Gains +1 ATK for each unique card type in graveyard.' },
  { id: 24, name: 'Thalassor, Deep Kraken', deck: 'OVERLOAD', type: 'Zimu', rank: 'Apex', atk: 9, hp: 8, cost: 6, req: '3 Core OR 2 Militia', text: 'Vanilla.' },
  { id: 25, name: 'War-Totem of Fury', deck: 'OVERLOAD', type: 'Relic', rank: 'Arsenal', atk: 0, hp: 0, cost: 0, req: null, text: 'Front-row Zimu in this column gains +2 ATK.' },
  { id: 26, name: 'Aether Siphon-Obelisk', deck: 'OVERLOAD', type: 'Relic', rank: 'Arsenal', atk: 0, hp: 0, cost: 0, req: null, text: 'Draw 1 Tactic card whenever a Tactic resolves in this column.' },
  { id: 27, name: 'Shadow-Spark Idol', deck: 'OVERLOAD', type: 'Relic', rank: 'Arsenal', atk: 0, hp: 0, cost: 0, req: null, text: 'Front Zimu gains +3 ATK on the turn it flips face-up.' },
  { id: 28, name: 'Void-Shell', deck: 'OVERLOAD', type: 'Relic', rank: 'Arsenal', atk: 0, hp: 0, cost: 1, req: null, text: 'Front Zimu is immune to self-inflicted Tactic backlash damage.' },
  { id: 29, name: 'Soul-Leech Crystal', deck: 'OVERLOAD', type: 'Relic', rank: 'Arsenal', atk: 0, hp: 0, cost: 1, req: null, text: 'Siphons 2 LP from enemy to heal you when front Zimu wins a clash.' },
  { id: 30, name: 'Blood-Pact Altar', deck: 'OVERLOAD', type: 'Relic', rank: 'Arsenal', atk: 0, hp: 0, cost: 0, req: null, text: 'Draw 1 Combatant when a card in this column is sacrificed.' },
  { id: 31, name: 'Phase-Shift', deck: 'OVERLOAD', type: 'Relic', rank: 'Arsenal', atk: 0, hp: 0, cost: 1, req: null, text: 'Flip face-up to swap positions of two adjacent friendly Zimu.' },
  { id: 32, name: 'Crimson Heart-Relic', deck: 'OVERLOAD', type: 'Relic', rank: 'Arsenal', atk: 0, hp: 0, cost: 0, req: null, text: 'Front Zimu gains +2 ATK / +2 HP during Redline State.' },
  { id: 33, name: 'Chrono-Anchor', deck: 'OVERLOAD', type: 'Relic', rank: 'Arsenal', atk: 0, hp: 0, cost: 1, req: null, text: 'Return front Zimu to hand instead of Graveyard when destroyed.' },
  { id: 34, name: 'Ascension Rune', deck: 'OVERLOAD', type: 'Relic', rank: 'Arsenal', atk: 0, hp: 0, cost: 0, req: null, text: 'Front Zimu requires 1 less core sacrifice for higher tiers.' },
  { id: 35, name: 'Soul-Tether Charm', deck: 'OVERLOAD', type: 'Relic', rank: 'Arsenal', atk: 0, hp: 0, cost: 1, req: null, text: 'Attach this Relic directly to a Zimu; moves with it if it slides.' },
  { id: 36, name: 'Vampiric Ward', deck: 'OVERLOAD', type: 'Relic', rank: 'Reflex', atk: 0, hp: 0, cost: 2, req: null, text: 'CLASH WINDOW. Steal 1 ATK from attacker and add to defender.' },
  { id: 37, name: 'Fracture', deck: 'OVERLOAD', type: 'Tactic', rank: 'Surge', atk: 0, hp: 0, cost: 2, req: null, text: 'Shatter one friendly active frontline Zimu to draw 3 cards.' },
  { id: 38, name: 'Siphon', deck: 'OVERLOAD', type: 'Tactic', rank: 'Surge', atk: 0, hp: 0, cost: 0, req: null, text: 'Reduce targeted enemy monster HP threshold by 2 until End Phase.' },
  { id: 39, name: 'Crimson Tithe', deck: 'OVERLOAD', type: 'Tactic', rank: 'Surge', atk: 0, hp: 0, cost: 0, req: null, text: 'Melt away -2 HP threshold from targeted enemy blocker until End Phase.' },
  { id: 40, name: 'Rift Summoning', deck: 'OVERLOAD', type: 'Tactic', rank: 'Surge', atk: 0, hp: 0, cost: 1, req: null, text: 'Draw 2 cards immediately from your Combatant deck.' },
  { id: 41, name: 'Shimmer', deck: 'OVERLOAD', type: 'Tactic', rank: 'Surge', atk: 0, hp: 0, cost: 0, req: null, text: 'Flips a friendly card face-down and shuffles its lane slot.' },
  { id: 42, name: 'Aether Cataclysm', deck: 'OVERLOAD', type: 'Tactic', rank: 'Surge', atk: 0, hp: 0, cost: 3, req: null, text: 'Fuse all board ATK. Backlash if pierce > 5 LP.' },
  { id: 43, name: 'Mirage Misdirection', deck: 'OVERLOAD', type: 'Tactic', rank: 'Reflex', atk: 0, hp: 0, cost: 0, req: null, text: 'CLASH WINDOW. Force attack to target adjacent lane or miss.' },
  { id: 44, name: 'Astral Breach', deck: 'OVERLOAD', type: 'Tactic', rank: 'Surge', atk: 0, hp: 0, cost: 3, req: null, text: 'Bypass Tribute scale for turn; deploy Zimu strictly for LP cost.' },
  { id: 45, name: 'Frenzy of the Brink', deck: 'OVERLOAD', type: 'Tactic', rank: 'Surge', atk: 0, hp: 0, cost: 0, req: null, text: 'Redline only. Selected lane Zimu can attack twice this phase.' },
  { id: 46, name: 'Mimic', deck: 'OVERLOAD', type: 'Tactic', rank: 'Surge', atk: 0, hp: 0, cost: 1, req: null, text: 'Copy effect of any 0 LP Tactic card in opponent Graveyard.' },
  { id: 47, name: 'Phantom Ambush', deck: 'OVERLOAD', type: 'Tactic', rank: 'Surge', atk: 0, hp: 0, cost: 2, req: null, text: 'Attack a face-down Ambush card without forcing it to flip face-up.' },
  { id: 48, name: 'False-Step', deck: 'OVERLOAD', type: 'Tactic', rank: 'Reflex', atk: 0, hp: 0, cost: 1, req: null, text: 'CLASH WINDOW. Force attacker ATK to match its own printed HP.' },
  // DECK 2: IMMOVABLE BASTION (#049 - #096)
  { id: 49, name: 'Runeguard', deck: 'BASTION', type: 'Zimu', rank: 'Militia', atk: 2, hp: 5, cost: 2, req: null, text: 'Opposing Core unblocked attackers deal 1 less direct damage.' },
  { id: 50, name: 'Aegisknight', deck: 'BASTION', type: 'Zimu', rank: 'Militia', atk: 1, hp: 6, cost: 2, req: null, text: 'Vanilla.' },
  { id: 51, name: 'Phalanx', deck: 'BASTION', type: 'Zimu', rank: 'Militia', atk: 2, hp: 6, cost: 2, req: null, text: 'Vanilla.' },
  { id: 52, name: 'Bulwark', deck: 'BASTION', type: 'Zimu', rank: 'Militia', atk: 1, hp: 7, cost: 3, req: null, text: 'Immune to enemy positioning Tactic spells.' },
  { id: 53, name: 'Terrakin', deck: 'BASTION', type: 'Zimu', rank: 'Core', atk: 0, hp: 4, cost: 1, req: null, text: 'Vanilla.' },
  { id: 54, name: 'Hollow', deck: 'BASTION', type: 'Zimu', rank: 'Core', atk: 0, hp: 3, cost: 0, req: null, text: 'Vanilla.' },
  { id: 55, name: 'Prismite', deck: 'BASTION', type: 'Zimu', rank: 'Core', atk: 0, hp: 3, cost: 1, req: null, text: 'Vanilla.' },
  { id: 56, name: 'Craglet', deck: 'BASTION', type: 'Zimu', rank: 'Core', atk: 0, hp: 3, cost: 1, req: null, text: 'When deployed, protect one friendly active Relic from disruption.' },
  { id: 57, name: 'Carapax', deck: 'BASTION', type: 'Zimu', rank: 'Core', atk: 0, hp: 4, cost: 1, req: null, text: 'Vanilla.' },
  { id: 58, name: 'Verdant', deck: 'BASTION', type: 'Zimu', rank: 'Core', atk: 1, hp: 3, cost: 0, req: null, text: 'When Shattered in battle, heal your scorecard by +2 LP.' },
  { id: 59, name: 'Oaken', deck: 'BASTION', type: 'Zimu', rank: 'Core', atk: 0, hp: 4, cost: 0, req: null, text: 'Vanilla.' },
  { id: 60, name: 'Briarbind', deck: 'BASTION', type: 'Zimu', rank: 'Core', atk: 1, hp: 2, cost: 0, req: null, text: 'Enemy units cannot slide out of this lane column.' },
  { id: 61, name: 'Strix', deck: 'BASTION', type: 'Zimu', rank: 'Militia', atk: 1, hp: 4, cost: 2, req: null, text: 'Vanilla.' },
  { id: 62, name: 'Ironhide Ursan', deck: 'BASTION', type: 'Zimu', rank: 'Militia', atk: 4, hp: 4, cost: 3, req: null, text: 'Vanilla.' },
  { id: 63, name: 'Cyno', deck: 'BASTION', type: 'Zimu', rank: 'Militia', atk: 1, hp: 4, cost: 2, req: null, text: 'When blocking, reduce attacker current ATK by -2 for the turn.' },
  { id: 64, name: 'Monolith', deck: 'BASTION', type: 'Zimu', rank: 'Militia', atk: 2, hp: 6, cost: 3, req: null, text: 'Absorb attacks from up to two adjacent columns simultaneously.' },
  { id: 65, name: 'Warden', deck: 'BASTION', type: 'Zimu', rank: 'Militia', atk: 2, hp: 6, cost: 2, req: null, text: 'Permanently immune to horizontal board movements/swaps.' },
  { id: 66, name: 'Oculus', deck: 'BASTION', type: 'Zimu', rank: 'Militia', atk: 2, hp: 5, cost: 3, req: null, text: 'While active, face-down Relic directly behind it cannot be sniped.' },
  { id: 67, name: 'Veil-Weaver Eclipse', deck: 'BASTION', type: 'Zimu', rank: 'Militia', atk: 3, hp: 5, cost: 3, req: null, text: 'Opponent must pay +1 LP tax to cast any Tactic hand spells.' },
  { id: 68, name: 'Dreadplate', deck: 'BASTION', type: 'Zimu', rank: 'Militia', atk: 3, hp: 6, cost: 3, req: null, text: 'Vanilla.' },
  { id: 69, name: 'Obsidian Titan', deck: 'BASTION', type: 'Zimu', rank: 'Mythic', atk: 2, hp: 10, cost: 5, req: '2 Core OR 1 Militia', text: 'Vanilla.' },
  { id: 70, name: 'Sanctum Stone-Gargoyle', deck: 'BASTION', type: 'Zimu', rank: 'Mythic', atk: 3, hp: 9, cost: 5, req: '2 Core OR 1 Militia', text: 'Vanilla.' },
  { id: 71, name: 'Sovereign Manticore', deck: 'BASTION', type: 'Zimu', rank: 'Mythic', atk: 5, hp: 7, cost: 5, req: '2 Core OR 1 Militia', text: 'Vanilla.' },
  { id: 72, name: 'World-Serpent Leviathan', deck: 'BASTION', type: 'Zimu', rank: 'Apex', atk: 5, hp: 13, cost: 8, req: '3 Core OR 2 Militia', text: 'Vanilla.' },
  { id: 73, name: 'Runestone of Fortitude', deck: 'BASTION', type: 'Relic', rank: 'Arsenal', atk: 0, hp: 0, cost: 0, req: null, text: 'Front-row Zimu in this column gains +2 HP.' },
  { id: 74, name: 'Aegis-Sigil', deck: 'BASTION', type: 'Relic', rank: 'Arsenal', atk: 0, hp: 0, cost: 0, req: null, text: 'Front-row Zimu in this column is immune to Tactic destruction.' },
  { id: 75, name: 'Binding Chains', deck: 'BASTION', type: 'Relic', rank: 'Arsenal', atk: 0, hp: 0, cost: 0, req: null, text: 'Front-row Zimu in this column cannot be shifted horizontally.' },
  { id: 76, name: 'Grounding Obelisk', deck: 'BASTION', type: 'Relic', rank: 'Arsenal', atk: 0, hp: 0, cost: 0, req: null, text: 'Front-row Zimu in this column gains +1 HP.' },
  { id: 77, name: 'Wellspring of Arcane', deck: 'BASTION', type: 'Relic', rank: 'Arsenal', atk: 0, hp: 0, cost: 2, req: null, text: 'Turn every single 0 LP Tactic spell into a card-drawing machine.' },
  { id: 78, name: 'Mire of Heavy Stone', deck: 'BASTION', type: 'Relic', rank: 'Domain', atk: 0, hp: 0, cost: 2, req: null, text: 'Global Domain. Permanently shaves -1 ATK off all enemy attackers.' },
  { id: 79, name: 'Phoenix Hearth', deck: 'BASTION', type: 'Relic', rank: 'Arsenal', atk: 0, hp: 0, cost: 1, req: null, text: 'When front Zimu shatters, search and deploy a Core-rank card into slot.' },
  { id: 80, name: 'Monolith of Unmoving', deck: 'BASTION', type: 'Relic', rank: 'Arsenal', atk: 0, hp: 0, cost: 0, req: null, text: 'Front Zimu gains +1 HP and cannot be shifted horizontally.' },
  { id: 81, name: 'Bulwark of the Ancients', deck: 'BASTION', type: 'Relic', rank: 'Arsenal', atk: 0, hp: 0, cost: 1, req: null, text: 'Vanguard slot is immune to overflow pierce damage from Mythic units.' },
  { id: 82, name: 'Stone-Sigil', deck: 'BASTION', type: 'Relic', rank: 'Arsenal', atk: 0, hp: 0, cost: 0, req: null, text: 'Protects front Zimu from being targeted by opponent turn Surge Tactics.' },
  { id: 83, name: 'Mirror-Weave', deck: 'BASTION', type: 'Relic', rank: 'Reflex', atk: 0, hp: 0, cost: 2, req: null, text: 'CLASH WINDOW. Temporarily changes defender ATK to match attacker ATK.' },
  { id: 84, name: 'Mana Reservoir', deck: 'BASTION', type: 'Relic', rank: 'Arsenal', atk: 0, hp: 0, cost: 1, req: null, text: 'Store up to 2 unused LP points inside this card for future turns.' },
  { id: 85, name: 'Aether Absorption', deck: 'BASTION', type: 'Tactic', rank: 'Reflex', atk: 0, hp: 0, cost: 1, req: null, text: 'CLASH WINDOW. Jumps defender +3 HP and drops enemy Overload cap to 0 LP.' },
  { id: 86, name: 'Thorn-Guard Ward', deck: 'BASTION', type: 'Tactic', rank: 'Reflex', atk: 0, hp: 0, cost: 1, req: null, text: 'CLASH WINDOW. Target friendly Zimu gains +2 HP. Blowback adds +1 penalty.' },
  { id: 87, name: 'Petrifying Grasp', deck: 'BASTION', type: 'Tactic', rank: 'Reflex', atk: 0, hp: 0, cost: 2, req: null, text: 'CLASH WINDOW. Freeze an oncoming attacker horizontal movements.' },
  { id: 88, name: 'Earthen Rampart', deck: 'BASTION', type: 'Tactic', rank: 'Reflex', atk: 0, hp: 0, cost: 1, req: null, text: 'CLASH WINDOW. Nullify all incoming overflow pierce damage down a column.' },
  { id: 89, name: 'Mirror-Trap', deck: 'BASTION', type: 'Tactic', rank: 'Reflex', atk: 0, hp: 0, cost: 2, req: null, text: 'CLASH WINDOW. Reflect a cast enemy Tactic spell effect back at them.' },
  { id: 90, name: 'Seal the Threshold', deck: 'BASTION', type: 'Tactic', rank: 'Reflex', atk: 0, hp: 0, cost: 1, req: null, text: 'CLASH WINDOW. Force attacking lane column to close after this battle.' },
  { id: 91, name: 'Counter-Step', deck: 'BASTION', type: 'Tactic', rank: 'Reflex', atk: 0, hp: 0, cost: 0, req: null, text: 'CLASH WINDOW. Swap positions of two active defenders before math hits.' },
  { id: 92, name: 'Vengeance of Stone', deck: 'BASTION', type: 'Tactic', rank: 'Reflex', atk: 0, hp: 0, cost: 2, req: null, text: 'CLASH WINDOW. Force defender to strike back dealing its HP as damage.' },
  { id: 93, name: 'Purge', deck: 'BASTION', type: 'Tactic', rank: 'Surge', atk: 0, hp: 0, cost: 1, req: null, text: 'Choose and discard 1 card from opponent hand at random.' },
  { id: 94, name: 'Nova', deck: 'BASTION', type: 'Tactic', rank: 'Surge', atk: 0, hp: 0, cost: 3, req: null, text: 'Clear all Relics sitting across all back-row slots on the board.' },
  { id: 95, name: "Spell-Thief's Gambit", deck: 'BASTION', type: 'Tactic', rank: 'Reflex', atk: 0, hp: 0, cost: 2, req: null, text: 'CLASH WINDOW. Steal an incoming counter-trap and apply it to your unit.' },
  { id: 96, name: 'Last-Stand', deck: 'BASTION', type: 'Tactic', rank: 'Reflex', atk: 0, hp: 0, cost: 0, req: null, text: 'Trigger only at 5 LP or less. Front Zimu gains infinite HP for one battle.' },

  // BINDER RESERVES POOL (#097 - #100)
  { id: 97, name: 'Banish', deck: 'RESERVES', type: 'Tactic', rank: 'Surge', atk: 0, hp: 0, cost: 2, req: null, text: 'Permanently remove 1 targeted card in any graveyard from the match.' },
  { id: 98, name: 'Backlash', deck: 'RESERVES', type: 'Tactic', rank: 'Reflex', atk: 0, hp: 0, cost: 2, req: null, text: 'CLASH WINDOW. Cancel attack; opponent takes monster ATK as pure LP damage.' },
  { id: 99, name: 'Rift-Seal', deck: 'RESERVES', type: 'Tactic', rank: 'Surge', atk: 0, hp: 0, cost: 2, req: null, text: 'Freeze a column lane; cards cannot be shifted or manipulated for a turn.' },
  { id: 100, name: 'Cataclysm', deck: 'RESERVES', type: 'Tactic', rank: 'Surge', atk: 0, hp: 0, cost: 4, req: null, text: 'Board wipe. Instantly shatter all face-up frontline Zimu on both sides.' }
];

const RANK_COLORS = {
  Core: '#10B981',
  Militia: '#F59E0B',
  Mythic: '#EF4444',
  Apex: '#F97316',
  Arsenal: '#94A3B8',
  Domain: '#38BDF8',
  Reflex: '#A855F7',
  Surge: '#E2E8F0'
};

const QUADRANT_VENUES = {
  NE_FLAGSHIP: {
    title: 'NE Flagship: Grand Twooh Two Arcade',
    subtitle: 'Full Extravagant Arcade • All Games, Tournament Arena & Collector Shop',
    isFlagship: true,
    duelists: [
      { id: 'ai_2', name: '2 ("2" — Arcade Regular)', tier: 'CASUAL', deck: 'OVERLOAD', rewardCash: 140, rewardTickets: 20 },
      { id: 'ai_kiki', name: 'BlossomKiki_202 (Circuit Ace)', tier: 'CIRCUIT', deck: 'OVERLOAD', rewardCash: 300, rewardTickets: 40 },
      { id: 'ai_architect', name: 'Sol_Tactician (Master Strategist)', tier: 'MASTER', deck: 'BASTION', rewardCash: 550, rewardTickets: 75 }
    ]
  },
  NW_MINI: {
    title: 'NW Mini-Arcade (Super Dome Plaza)',
    subtitle: 'Neighborhood Mini-Arcade • Select Cabinets & 1 ZIMU Table',
    isFlagship: false,
    duelists: [
      { id: 'ai_nw_hooper', name: 'CourtSide Malik (NW Regular)', tier: 'CASUAL', deck: 'OVERLOAD', rewardCash: 120, rewardTickets: 15 }
    ]
  },
  SW_MINI: {
    title: 'SW Pier Mini-Arcade (Waterfront)',
    subtitle: 'Neighborhood Mini-Arcade • Select Cabinets & 1 ZIMU Table',
    isFlagship: false,
    duelists: [
      { id: 'ai_sw_angler', name: 'Dockhand Mara (SW Circuit)', tier: 'CIRCUIT', deck: 'BASTION', rewardCash: 220, rewardTickets: 25 }
    ]
  },
  SE_MINI: {
    title: 'SE Pit-Stop Mini-Arcade (Coliseum)',
    subtitle: 'Neighborhood Mini-Arcade • Select Cabinets & 1 ZIMU Table',
    isFlagship: false,
    duelists: [
      { id: 'ai_darius', name: 'GridlockDarius (SE Enforcer)', tier: 'CIRCUIT', deck: 'BASTION', rewardCash: 250, rewardTickets: 30 }
    ]
  }
};
export const ZIMU_REWARD_TRACK = [
  // Games Played Milestones
  { id: 'gp_3', stat: 'gamesPlayed', req: 3, title: 'Rookie Duelist', desc: 'Play 3 ZIMU matches', rewardType: 'CASH', amount: 400, label: '+$400 Cash' },
  { id: 'gp_10', stat: 'gamesPlayed', req: 10, title: 'Arcade Regular', desc: 'Play 10 ZIMU matches', rewardType: 'PACK_STD', amount: 1, label: '1x Free Standard Pack' },
  { id: 'gp_25', stat: 'gamesPlayed', req: 25, title: 'Circuit Veteran', desc: 'Play 25 ZIMU matches', rewardType: 'PACK_ELITE', amount: 1, label: '1x Free Elite Pack' },

  // Games Won Milestones
  { id: 'gw_1', stat: 'gamesWon', req: 1, title: 'First Blood', desc: 'Win your first ZIMU match', rewardType: 'CASH', amount: 350, label: '+$350 Cash' },
  { id: 'gw_5', stat: 'gamesWon', req: 5, title: 'Table Shark', desc: 'Win 5 ZIMU matches', rewardType: 'CARD', cardId: 97, label: 'Unlock #097 Banish' },
  { id: 'gw_15', stat: 'gamesWon', req: 15, title: 'District Ace', desc: 'Win 15 ZIMU matches', rewardType: 'CARD', cardId: 98, label: 'Unlock #098 Backlash' },

  // Tournaments Entered Milestones
  { id: 'te_1', stat: 'tournamentsEntered', req: 1, title: 'Bracket Contender', desc: 'Enter 1 NE Flagship Tournament', rewardType: 'PACK_STD', amount: 1, label: '1x Free Standard Pack' },
  { id: 'te_3', stat: 'tournamentsEntered', req: 3, title: 'Stage Competitor', desc: 'Enter 3 NE Flagship Tournaments', rewardType: 'CASH', amount: 1200, label: '+$1,200 Cash' },

  // Tournaments Won Milestones
  { id: 'tw_1', stat: 'tournamentsWon', req: 1, title: 'Flagship Champion', desc: 'Win an NE Flagship Tournament', rewardType: 'CARD', cardId: 99, label: 'Unlock #099 Rift-Seal' },
  { id: 'tw_3', stat: 'tournamentsWon', req: 3, title: 'Undisputed Sovereign', desc: 'Win 3 NE Flagship Tournaments', rewardType: 'CARD', cardId: 100, label: 'Unlock #100 Cataclysm' },

  // Unique Cards Collected Milestones
  { id: 'cc_55', stat: 'uniqueCards', req: 55, title: 'Binder Collector', desc: 'Collect 55 / 100 unique cards', rewardType: 'CASH', amount: 600, label: '+$600 Cash' },
  { id: 'cc_75', stat: 'uniqueCards', req: 75, title: 'Vault Curator', desc: 'Collect 75 / 100 unique cards', rewardType: 'PACK_ELITE', amount: 1, label: '1x Free Elite Pack' },
  { id: 'cc_100', stat: 'uniqueCards', req: 100, title: 'Master Archivist', desc: 'Complete 100 / 100 ZIMU Dex', rewardType: 'CASH', amount: 5000, label: '+$5,000 Grand Prize' }
];

export class ZimuDuelBoardUI {
  constructor(state, helpers) {
    this.state = state;
    this.h = helpers;
    this.currentVenue = 'NE_FLAGSHIP';
    this._ensureZimuState();
    this.match = null;
  }

  _ensureZimuState() {
    if (!this.state.zimuCollection || typeof this.state.zimuCollection !== 'object') {
      this.state.zimuCollection = {};
    }
    const hasValidIds = Object.keys(this.state.zimuCollection).some((k) => Number(k) >= 1 && Number(k) <= 100);
    if (!hasValidIds) {
      this.state.zimuCollection = {};
      for (let i = 1; i <= 48; i++) this.state.zimuCollection[i] = 1;
    }
    if (!Array.isArray(this.state.zimuActiveDeck) || this.state.zimuActiveDeck.length === 0) {
      this.state.zimuActiveDeck = Array.from({ length: 48 }, (_, i) => i + 1);
    }
    this.state.zimuRankedWins = this.state.zimuRankedWins || 0;
    this.state.zimuUnrankedWins = this.state.zimuUnrankedWins || 0;
    this.state.zimuGamesPlayed = this.state.zimuGamesPlayed || (this.state.zimuRankedWins + this.state.zimuUnrankedWins);
    this.state.zimuTournamentsEntered = this.state.zimuTournamentsEntered || 0;
    this.state.zimuTournamentsWon = this.state.zimuTournamentsWon || 0;
    this.state.zimuPacksOpened = this.state.zimuPacksOpened || 0;
    this.state.zimuDefeatedDuelists = this.state.zimuDefeatedDuelists || [];
    this.state.zimuClaimedRewards = this.state.zimuClaimedRewards || [];
  }
  _getPackPrice(basePrice = 750) {
    const mult = window.BankingAndCreditEngine?.getZimuPackMultiplier
      ? window.BankingAndCreditEngine.getZimuPackMultiplier(this.state)
      : 1.0;
    return Math.max(1, Math.round(basePrice * mult));
  }

  _rollCardFromSubset(subset, isElite) {
    const luckBoost = window.phone202?._getEffectiveLuck ? window.phone202._getEffectiveLuck() : 0;
    const roll = Math.random() * 100 + luckBoost * 0.4;

    const apexPool = subset.filter((c) => c.rank === 'Apex' || c.deck === 'RESERVES');
    const mythicPool = subset.filter((c) => c.rank === 'Mythic' || c.rank === 'Reflex');
    const midPool = subset.filter((c) => ['Militia', 'Surge', 'Domain'].includes(c.rank));
    const basePool = subset.filter((c) => ['Core', 'Arsenal'].includes(c.rank));

    let chosenPool = basePool;
    if (isElite) {
      // Elite ($1,800): 42% Base | 35% Mid | 18% Mythic/Reflex | 5% Apex/Reserves (Pure RNG)
      if (roll > 95 && apexPool.length) chosenPool = apexPool;
      else if (roll > 77 && mythicPool.length) chosenPool = mythicPool;
      else if (roll > 42 && midPool.length) chosenPool = midPool;
    } else {
      // Standard ($750): 66% Base | 25% Mid | 7.5% Mythic/Reflex | 1.5% Apex/Reserves (Pure RNG)
      if (roll > 98.5 && apexPool.length) chosenPool = apexPool;
      else if (roll > 91 && mythicPool.length) chosenPool = mythicPool;
      else if (roll > 66 && midPool.length) chosenPool = midPool;
    }

    const finalPool = chosenPool.length > 0 ? chosenPool : subset;
    return finalPool[Math.floor(Math.random() * finalPool.length)];
  }

  openBoosterPack(tier = 'STANDARD', isFreeReward = false) {
    this._ensureZimuState();
    const isElite = tier === 'ELITE' || tier === 'MEGA';
    const baseCost = isElite ? 1800 : 750;
    const finalCost = isFreeReward ? 0 : this._getPackPrice(baseCost);

    if (!isFreeReward && (this.state.cash || 0) < finalCost) {
      return this.h.addToast(`🃏 Need $${finalCost.toLocaleString()} Wallet Cash for an ${isElite ? 'Elite' : 'Standard'} 5-Card Pack!`, '#F59E0B');
    }

    if (!isFreeReward) {
      this.h.logTx(`FLUX POINT: ZIMU (${isElite ? 'Elite' : 'Standard'} 5-Card Pack)`, -finalCost);
    }
    this.state.zimuPacksOpened += 1;
    if (this.state.unlockedPhoneApps) this.state.unlockedPhoneApps.zimu = true;

    // Strict 5-Card Pack Ratio: 3-4 Zimu + 1-2 Relics/Tactics (No guaranteed Mythics)
    const zimuCount = Math.random() < 0.5 ? 4 : 3;
    const supportCount = 5 - zimuCount;

    const allZimu = ZIMU_100_CARDS.filter((c) => c.type === 'Zimu');
    const allSupport = ZIMU_100_CARDS.filter((c) => c.type === 'Relic' || c.type === 'Tactic');
    const pulled = [];

    for (let i = 0; i < zimuCount; i++) {
      const card = this._rollCardFromSubset(allZimu, isElite);
      this.state.zimuCollection[card.id] = (this.state.zimuCollection[card.id] || 0) + 1;
      pulled.push(card);
    }

    for (let i = 0; i < supportCount; i++) {
      const card = this._rollCardFromSubset(allSupport, isElite);
      this.state.zimuCollection[card.id] = (this.state.zimuCollection[card.id] || 0) + 1;
      pulled.push(card);
    }

    // Modest Pack XP only (0 Arcade Tickets from packs)
    const xpReward = isElite ? 50 : 25;
    this.h.grantSkillXp?.('flux_point_zimu', xpReward, `ZIMU ${isElite ? 'Elite' : 'Standard'} Pack`);

    const cardsHtml = pulled.map((c) => {
      const color = RANK_COLORS[c.rank] || '#94A3B8';
      const icon = c.type === 'Zimu' ? '🐉' : (c.type === 'Relic' ? '🔮' : '⚡');
      return `
        <div class="card" style="cursor:default; border-color:${color}; text-align:center;">
          <div style="display:flex; justify-content:space-between; font-size:10px; margin-bottom:4px;">
            <span class="zimu-pill" style="color:${color}; border-color:${color};">${c.rank.toUpperCase()}</span>
            <span class="zimu-pill cyan">💎 ${c.cost} LP</span>
          </div>
          <div style="font-size:24px; margin:4px 0;">${icon}</div>
          <h4 style="font-size:12px;">${c.name}</h4>
          <div style="margin:5px 0;">
            ${c.type === 'Zimu'
              ? `<span class="zimu-pill emerald">⚔️ ${c.atk}</span> <span class="zimu-pill" style="color:#fda4af;">❤️ ${c.hp}</span>`
              : `<span class="zimu-pill">${c.type}</span>`}
          </div>
          <p style="font-size:9.5px; color:#94a3b8;">${c.text}</p>
        </div>
      `;
    }).join('');

    this.h.openModal(`🃏 ${isElite ? 'Elite' : 'Standard'} 5-Card Pack Opened!`, `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:10px; font-size:11px;">
        <span class="emerald">${zimuCount} Zimu + ${supportCount} Support • +${xpReward} ZIMU XP</span>
        <button class="btn active" onclick="window.zimuUI.openZimuHub('${this.currentVenue}')">← Back to Arcade Table</button>
      </div>
      <div class="grid-3">${cardsHtml}</div>
    `);
  }

  buyBastionStarterDeck() {
    this._ensureZimuState();
    const cost = this._getPackPrice(2500);
    if ((this.state.cash || 0) < cost) {
      return this.h.addToast(`🃏 Need $${cost.toLocaleString()} Wallet Cash for the Immovable Bastion 48-Card Deck!`, '#F59E0B');
    }
    this.h.logTx('FLUX POINT: ZIMU (Immovable Bastion Deck)', -cost);
    for (let i = 49; i <= 96; i++) this.state.zimuCollection[i] = (this.state.zimuCollection[i] || 0) + 1;
    if (this.state.unlockedPhoneApps) this.state.unlockedPhoneApps.zimu = true;
    this.h.addToast('🛡️ Unlocked all 48 cards of <strong>Immovable Bastion (#049–#096)</strong> in your Phone Binder!', '#10B981');
    this.openZimuHub(this.currentVenue);
  }

  equipPresetDeck(preset = 'OVERLOAD') {
    this._ensureZimuState();
    if (preset === 'BASTION') {
      const hasBastion = Array.from({ length: 48 }, (_, i) => i + 49).every((id) => (this.state.zimuCollection[id] || 0) > 0);
      if (!hasBastion) {
        return this.h.addToast('Unlock Immovable Bastion at the NE Flagship Arcade first!', '#F59E0B');
      }
      this.state.zimuActiveDeck = Array.from({ length: 48 }, (_, i) => i + 49);
      this.h.addToast('🛡️ Equipped <strong>Immovable Bastion (48-Card Singleton)</strong>!', '#38BDF8');
    } else {
      this.state.zimuActiveDeck = Array.from({ length: 48 }, (_, i) => i + 1);
      this.h.addToast('⚡ Equipped <strong>Overload Blitz (48-Card Singleton)</strong>!', '#10B981');
    }
    this.openPhoneZimuApp('DECK');
  }

  _buildPilesFromIds(idList) {
    const cards = idList.map((id) => ZIMU_100_CARDS.find((c) => c.id === id)).filter(Boolean);
    const shuffle = (arr) => arr.sort(() => Math.random() - 0.5);
    return {
      zimuDeck: shuffle(cards.filter((c) => c.type === 'Zimu').map((c) => ({ ...c }))),
      relicDeck: shuffle(cards.filter((c) => c.type === 'Relic').map((c) => ({ ...c }))),
      tacticDeck: shuffle(cards.filter((c) => c.type === 'Tactic').map((c) => ({ ...c })))
    };
  }

  startTournament() {
    this._ensureZimuState();
    const validation = this._validateCustomDeck();
    if (!validation.valid) {
      this.h.addToast(`⚠️ Custom Deck Incomplete (${validation.total}/48). Opening 202-OS Deckbuilder!`, '#F59E0B');
      return this.openPhoneZimuApp('DECK');
    }
    const entryFee = 250;
    if ((this.state.cash || 0) < entryFee) {
      return this.h.addToast(`🏆 Need $${entryFee} Wallet Cash to enter the NE Flagship Official Tournament!`, '#F59E0B');
    }
    this.h.logTx('FLUX POINT: ZIMU Tournament Entry', -entryFee);
    this.state.zimuTournamentsEntered += 1;
    this.h.addToast('🏆 Entered Official NE Flagship Bracket! Win 2 rounds for Arcade Tickets & Champion Credit.', '#38BDF8');
    this.startDuel('ai_kiki', { isTournament: true, round: 1 });
  }

  startDuel(duelistId = 'ai_2', tourneyMeta = null) {
    this._ensureZimuState();
    const validation = this._validateCustomDeck();
    if (!validation.valid) {
      this.h.addToast(`⚠️ Custom Deck Incomplete (${validation.total}/48: ${validation.zimu}/24 Zimu, ${validation.relic}/12 Relic, ${validation.tactic}/12 Tactic). Opening 202-OS Deckbuilder!`, '#F59E0B');
      return this.openPhoneZimuApp('DECK');
    }

    const venue = QUADRANT_VENUES[this.currentVenue] || QUADRANT_VENUES.NE_FLAGSHIP;
    const duelist = venue.duelists.find((d) => d.id === duelistId) || venue.duelists;

    const pPiles = this._buildPilesFromIds(this.state.zimuActiveDeck);
    const aiIds = duelist.deck === 'BASTION'
      ? Array.from({ length: 48 }, (_, i) => i + 49)
      : Array.from({ length: 48 }, (_, i) => i + 1);
    const aiPiles = this._buildPilesFromIds(aiIds);

    const pHand = [
      ...pPiles.zimuDeck.splice(0, 4),
      ...pPiles.relicDeck.splice(0, 2),
      ...pPiles.tacticDeck.splice(0, 2)
    ];

    this.match = {
      duelist,
      tourneyMeta,
      turn: 1,
      mulligansUsed: 0,
      summonedThisTurn: false,
      pendingReflex: false,
      playerLp: 40,
      aiLp: 40,
      pPiles,
      aiPiles,
      hand: pHand,
      pVanguard: [null, null, null],
      pRearguard: [null, null, null],
      aiVanguard: [null, null, null],
      aiRearguard: [null, null, null],
      graveyard: [],
      log: [
        tourneyMeta
          ? `🏆 Tournament Round ${tourneyMeta.round}/2 vs ${duelist.name}!`
          : `Match started vs ${duelist.name} at ${venue.title}! 40 LP Sudden Death.`
      ]
    };

    if (this.state.unlockedPhoneApps) this.state.unlockedPhoneApps.zimu = true;
    this._renderDuelBoard();
  }


  paidMulligan() {
    const m = this.match;
    if (!m || m.pendingReflex || m.turn > 1 || m.mulligansUsed >= 2) {
      return this.h.addToast('Paid Mulligan is only available on Turn 1 (max 2 times)!', '#F59E0B');
    }
    m.mulligansUsed += 1;
    m.playerLp -= 5;
    m.graveyard.push(...m.hand);
    m.hand = [
      ...m.pPiles.zimuDeck.splice(0, 4),
      ...m.pPiles.relicDeck.splice(0, 2),
      ...m.pPiles.tacticDeck.splice(0, 2)
    ];
    m.log.unshift(`Paid Mulligan (-5 LP -> ${m.playerLp} LP): Drew fresh 4 Zimu / 2 Relic / 2 Tactic split.`);
    this._renderDuelBoard();
  }

  playCardFromHand(handIndex, laneIdx = null) {
    const m = this.match;
    if (!m || m.pendingReflex) return;
    const card = m.hand[handIndex];
    if (!card) return;

    if (card.type === 'Zimu') {
      if (m.summonedThisTurn) return this.h.addToast('One-Summon Cap: Max 1 Zimu deployment per turn!', '#F59E0B');
      const slot = laneIdx !== null ? laneIdx : m.pVanguard.findIndex((s) => s === null);
      if (slot === -1 || m.pVanguard[slot] !== null) return this.h.addToast('No empty Vanguard slot available!', '#F59E0B');

      if (card.rank === 'Mythic' || card.rank === 'Apex') {
        const coreSlots = m.pVanguard.map((u, i) => (u && u.rank === 'Core' ? i : -1)).filter((i) => i !== -1);
        const milSlots = m.pVanguard.map((u, i) => (u && u.rank === 'Militia' ? i : -1)).filter((i) => i !== -1);
        const reqCore = card.rank === 'Apex' ? 3 : 2;
        const reqMil = card.rank === 'Apex' ? 2 : 1;

        if (milSlots.length >= reqMil) {
          for (let k = 0; k < reqMil; k++) {
            const idx = milSlots[k];
            m.graveyard.push(m.pVanguard[idx]);
            if (m.pRearguard[idx]) { m.graveyard.push(m.pRearguard[idx]); m.pRearguard[idx] = null; }
            m.pVanguard[idx] = null;
          }
        } else if (coreSlots.length >= reqCore) {
          for (let k = 0; k < reqCore; k++) {
            const idx = coreSlots[k];
            if (m.pVanguard[idx].id === 4) m.playerLp += 1;
            m.graveyard.push(m.pVanguard[idx]);
            if (m.pRearguard[idx]) { m.graveyard.push(m.pRearguard[idx]); m.pRearguard[idx] = null; }
            m.pVanguard[idx] = null;
          }
        } else {
          return this.h.addToast(`Requires Tribute: ${card.req} standing on your Vanguard!`, '#EF4444');
        }
      }

      if (m.playerLp <= card.cost) return this.h.addToast(`Need more than ${card.cost} LP to manifest ${card.name}!`, '#F59E0B');
      m.playerLp -= card.cost;
      m.summonedThisTurn = true;
      m.hand.splice(handIndex, 1);

      const deployed = { ...card };
      if (deployed.id === 17 && m.playerLp <= 10) { deployed.atk = 8; deployed.hp = 2; }
      m.pVanguard[slot] = deployed;
      m.log.unshift(`Deployed ${deployed.name} [${deployed.atk}/${deployed.hp}] to Vanguard Lane ${slot + 1} (-${card.cost} LP).`);
    } else if (card.type === 'Relic') {
      const slot = laneIdx !== null ? laneIdx : m.pRearguard.findIndex((s) => s === null);
      if (slot === -1 || m.pRearguard[slot] !== null) return this.h.addToast('No empty Rearguard slot available!', '#F59E0B');
      if (m.playerLp <= card.cost) return this.h.addToast(`Need more than ${card.cost} LP to activate ${card.name}!`, '#F59E0B');
      m.playerLp -= card.cost;
      m.hand.splice(handIndex, 1);
      m.pRearguard[slot] = { ...card };
      m.log.unshift(`Anchored Relic ${card.name} in Rearguard Lane ${slot + 1}.`);
    } else if (card.type === 'Tactic') {
      if (m.playerLp <= card.cost) return this.h.addToast(`Need more than ${card.cost} LP to cast ${card.name}!`, '#F59E0B');
      m.playerLp -= card.cost;
      m.hand.splice(handIndex, 1);
      m.graveyard.push(card);

      if (card.id === 40 && m.pPiles.zimuDeck.length > 0) {
        m.hand.push(...m.pPiles.zimuDeck.splice(0, 2));
      } else if (card.id === 37) {
        const idx = m.pVanguard.findIndex((u) => u !== null);
        if (idx !== -1) {
          m.graveyard.push(m.pVanguard[idx]);
          m.pVanguard[idx] = null;
          m.hand.push(...m.pPiles.tacticDeck.splice(0, 3));
        }
      } else if (card.id === 100) {
        for (let i = 0; i < 3; i++) {
          if (m.pVanguard[i]) { m.graveyard.push(m.pVanguard[i]); m.pVanguard[i] = null; }
          if (m.aiVanguard[i]) { m.graveyard.push(m.aiVanguard[i]); m.aiVanguard[i] = null; }
        }
      } else {
        m.aiLp = Math.max(0, m.aiLp - 2);
      }
      m.log.unshift(`Cast Tactic ${card.name}!`);
    }

    this._checkMatchWinner();
    if (this.match) this._renderDuelBoard();
  }
  _getEffectiveStats(unit, relic, isRedline) {
    let atk = unit.atk;
    let hp = unit.hp;
    if (unit.id === 17 && isRedline) { atk = 8; hp = 2; }
    if (unit.id === 19 && isRedline) { atk += 1; }
    if (relic) {
      if (relic.id === 25) atk += 2;
      if (relic.id === 32 && isRedline) { atk += 2; hp += 2; }
      if (relic.id === 73) hp += 2;
      if (relic.id === 76 || relic.id === 80) hp += 1;
    }
    return { atk, hp };
  }

  endPlayerTurn() {
    const m = this.match;
    if (!m || m.pendingReflex) return;

    // 1. Player Simultaneous Column Clash
    for (let i = 0; i < 3; i++) {
      const atkUnit = m.pVanguard[i];
      if (!atkUnit) continue;
      const pStats = this._getEffectiveStats(atkUnit, m.pRearguard[i], m.playerLp <= 10);
      const defUnit = m.aiVanguard[i];

      if (!defUnit) {
        const dmg = atkUnit.id === 15 ? 6 : pStats.atk;
        m.aiLp = Math.max(0, m.aiLp - dmg);
        m.log.unshift(`Lane ${i + 1}: ${atkUnit.name} struck empty slot for ${dmg} LP!`);
      } else {
        const aiStats = this._getEffectiveStats(defUnit, m.aiRearguard[i], m.aiLp <= 10);
        if (pStats.atk >= aiStats.hp) {
          const overflow = pStats.atk - aiStats.hp;
          m.aiLp = Math.max(0, m.aiLp - overflow);
          m.graveyard.push(defUnit);
          m.aiVanguard[i] = null;
          if (m.aiRearguard[i]) { m.graveyard.push(m.aiRearguard[i]); m.aiRearguard[i] = null; }
          if (m.pRearguard[i]?.id === 29) { m.aiLp = Math.max(0, m.aiLp - 2); m.playerLp += 2; }
          m.log.unshift(`Lane ${i + 1}: ${atkUnit.name} shattered ${defUnit.name} (${overflow} overflow pierce)!`);
        } else {
          const recoil = aiStats.hp - pStats.atk;
          m.playerLp = Math.max(0, m.playerLp - recoil);
          m.graveyard.push(atkUnit);
          m.pVanguard[i] = null;
          if (m.pRearguard[i]) { m.graveyard.push(m.pRearguard[i]); m.pRearguard[i] = null; }
          m.log.unshift(`Lane ${i + 1}: ${atkUnit.name} shattered on ${defUnit.name} (${recoil} clash penalty)!`);
        }
      }
      if (this._checkMatchWinner()) return;
    }

    // 2. AI Turn Deployment (Tribute Summons, Relics & Tactics by Tier)
    const aiTier = m.duelist.tier || 'CASUAL';
    const aiEmpty = m.aiVanguard.findIndex((s) => s === null);

    let aiSummoned = false;
    if (aiTier === 'MASTER' && aiEmpty !== -1) {
      const mythicIdx = m.aiPiles.zimuDeck.findIndex((c) => c.rank === 'Mythic' && c.cost < m.aiLp - 3);
      const milSlot = m.aiVanguard.findIndex((u) => u && u.rank === 'Militia');
      const coreSlots = m.aiVanguard.map((u, idx) => (u && u.rank === 'Core' ? idx : -1)).filter((idx) => idx !== -1);

      if (mythicIdx !== -1 && (milSlot !== -1 || coreSlots.length >= 2)) {
        const [boss] = m.aiPiles.zimuDeck.splice(mythicIdx, 1);
        let summonSlot = aiEmpty;
        if (milSlot !== -1) {
          summonSlot = milSlot;
          m.graveyard.push(m.aiVanguard[milSlot]);
          if (m.aiRearguard[milSlot]) { m.graveyard.push(m.aiRearguard[milSlot]); m.aiRearguard[milSlot] = null; }
          m.aiVanguard[milSlot] = null;
        } else {
          summonSlot = coreSlots;
          for (let k = 0; k < 2; k++) {
            const s = coreSlots[k];
            m.graveyard.push(m.aiVanguard[s]);
            if (m.aiRearguard[s]) { m.graveyard.push(m.aiRearguard[s]); m.aiRearguard[s] = null; }
            m.aiVanguard[s] = null;
          }
        }
        m.aiLp -= boss.cost;
        m.aiVanguard[summonSlot] = boss;
        aiSummoned = true;
        m.log.unshift(`🔥 ${m.duelist.name} executed a Tribute Summon: ${boss.name} [${boss.atk}/${boss.hp}] in Lane ${summonSlot + 1}!`);
      }
    }

    if (!aiSummoned && aiEmpty !== -1 && m.aiPiles.zimuDeck.length > 0) {
      const candidateIdx = m.aiPiles.zimuDeck.findIndex((c) => ['Core', 'Militia'].includes(c.rank) && c.cost < m.aiLp - 2);
      if (candidateIdx !== -1) {
        const [aiUnit] = m.aiPiles.zimuDeck.splice(candidateIdx, 1);
        m.aiLp -= aiUnit.cost;
        m.aiVanguard[aiEmpty] = aiUnit;
        m.log.unshift(`${m.duelist.name} deployed ${aiUnit.name} [${aiUnit.atk}/${aiUnit.hp}] in Lane ${aiEmpty + 1}.`);
      }
    }

    if ((aiTier === 'CIRCUIT' || aiTier === 'MASTER') && m.aiPiles.relicDeck.length > 0) {
      const protectedLane = m.aiVanguard.findIndex((u, idx) => u !== null && m.aiRearguard[idx] === null);
      if (protectedLane !== -1) {
        const relIdx = m.aiPiles.relicDeck.findIndex((r) => r.cost < m.aiLp - 2);
        if (relIdx !== -1) {
          const [rel] = m.aiPiles.relicDeck.splice(relIdx, 1);
          m.aiLp -= rel.cost;
          m.aiRearguard[protectedLane] = rel;
          m.log.unshift(`🔮 ${m.duelist.name} anchored Relic ${rel.name} behind Lane ${protectedLane + 1}!`);
        }
      }
    }

    if ((aiTier === 'CIRCUIT' || aiTier === 'MASTER') && m.aiPiles.tacticDeck.length > 0 && Math.random() < (aiTier === 'MASTER' ? 0.65 : 0.4)) {
      const playerUnitsCount = m.pVanguard.filter((u) => u !== null).length;
      const tacIdx = m.aiPiles.tacticDeck.findIndex((t) => {
        if (t.cost >= m.aiLp - 2) return false;
        if (t.id === 100 && playerUnitsCount < 2) return false;
        return true;
      });
      if (tacIdx !== -1) {
        const [tac] = m.aiPiles.tacticDeck.splice(tacIdx, 1);
        m.aiLp -= tac.cost;
        m.graveyard.push(tac);
        if (tac.id === 100) {
          for (let i = 0; i < 3; i++) {
            if (m.pVanguard[i]) { m.graveyard.push(m.pVanguard[i]); m.pVanguard[i] = null; }
            if (m.aiVanguard[i]) { m.graveyard.push(m.aiVanguard[i]); m.aiVanguard[i] = null; }
          }
          m.log.unshift(`💥 ${m.duelist.name} cast CATACLYSM — wiping both frontlines!`);
        } else {
          m.playerLp = Math.max(0, m.playerLp - 2);
          m.log.unshift(`⚡ ${m.duelist.name} cast Tactic ${tac.name} (-2 LP)!`);
        }
        if (this._checkMatchWinner()) return;
      }
    }

    // 3. Check for Player Reflex Window ("Any Responses?") before AI attacks
    const hasAiAttackers = m.aiVanguard.some((u) => u !== null);
    const validReflexes = m.hand.filter((c) => {
      if (c.type !== 'Tactic' || c.rank !== 'Reflex') return false;
      if (m.playerLp <= c.cost) return false;
      if (c.id === 96 && m.playerLp > 5) return false;
      return true;
    });

    if (hasAiAttackers && validReflexes.length > 0) {
      m.pendingReflex = true;
      m.log.unshift(`⚡ REFLEX WINDOW: ${m.duelist.name} declares an attack! Any responses?`);
      return this._renderDuelBoard();
    }

    this._resolveAiClashWave(null);
  }
  _resolveAiClashWave(reflexCard = null) {
    const m = this.match;
    if (!m) return;
    m.pendingReflex = false;

    let leadLane = -1;
    let maxAtk = -1;
    for (let i = 0; i < 3; i++) {
      if (m.aiVanguard[i] && m.aiVanguard[i].atk > maxAtk) {
        maxAtk = m.aiVanguard[i].atk;
        leadLane = i;
      }
    }

    let skipAiAttackLane = -1;
    let nullifyOverflow = false;
    let defenderHpBonus = 0;
    let infiniteHp = false;
    let forceAtkToPrintedHp = false;
    let retaliateHp = false;

    if (reflexCard) {
      m.playerLp -= reflexCard.cost;
      m.graveyard.push(reflexCard);

      if (reflexCard.id === 43) {
        skipAiAttackLane = leadLane;
        m.log.unshift(`⚡ REFLEX [Mirage Misdirection]: Diverted ${m.aiVanguard[leadLane]?.name || 'attacker'} — attack missed!`);
      } else if (reflexCard.id === 48) {
        forceAtkToPrintedHp = true;
        m.log.unshift(`⚡ REFLEX [False-Step]: Forced enemy attackers' ATK to match their printed HP!`);
      } else if (reflexCard.id === 85) {
        defenderHpBonus = 3;
        m.log.unshift(`⚡ REFLEX [Aether Absorption]: Boosted defenders +3 HP!`);
      } else if (reflexCard.id === 86) {
        defenderHpBonus = 2;
        m.log.unshift(`⚡ REFLEX [Thorn-Guard Ward]: Boosted defenders +2 HP!`);
      } else if (reflexCard.id === 88) {
        nullifyOverflow = true;
        m.log.unshift(`⚡ REFLEX [Earthen Rampart]: Nullified all incoming overflow pierce damage!`);
      } else if (reflexCard.id === 89) {
        const bounceDmg = Math.max(2, maxAtk);
        m.aiLp = Math.max(0, m.aiLp - bounceDmg);
        skipAiAttackLane = leadLane;
        m.log.unshift(`⚡ REFLEX [Mirror-Trap]: Reflected ${bounceDmg} LP damage back at ${m.duelist.name}!`);
      } else if (reflexCard.id === 92) {
        retaliateHp = true;
        m.log.unshift(`⚡ REFLEX [Vengeance of Stone]: Defenders strike back using their HP!`);
      } else if (reflexCard.id === 96) {
        infiniteHp = true;
        m.log.unshift(`⚡ REFLEX [Last-Stand]: Defenders gained infinite HP for this clash!`);
      } else if (reflexCard.id === 98) {
        const pureDmg = Math.max(0, maxAtk);
        m.aiLp = Math.max(0, m.aiLp - pureDmg);
        skipAiAttackLane = leadLane;
        m.log.unshift(`⚡ REFLEX [Backlash]: Canceled ${m.aiVanguard[leadLane]?.name}'s attack and dealt ${pureDmg} pure LP damage!`);
      } else {
        m.aiLp = Math.max(0, m.aiLp - 2);
        m.log.unshift(`⚡ REFLEX [${reflexCard.name}]: Countered clash (-2 AI LP)!`);
      }
      if (this._checkMatchWinner()) return;
    }

    for (let i = 0; i < 3; i++) {
      if (i === skipAiAttackLane) continue;
      const aiAtk = m.aiVanguard[i];
      if (!aiAtk) continue;
      const aiStats = this._getEffectiveStats(aiAtk, m.aiRearguard[i], m.aiLp <= 10);
      if (forceAtkToPrintedHp) aiStats.atk = aiAtk.hp;

      const pDef = m.pVanguard[i];
      if (!pDef) {
        m.playerLp = Math.max(0, m.playerLp - aiStats.atk);
        m.log.unshift(`Lane ${i + 1}: ${aiAtk.name} hit directly for ${aiStats.atk} LP!`);
      } else {
        const pStats = this._getEffectiveStats(pDef, m.pRearguard[i], m.playerLp <= 10);
        pStats.hp += defenderHpBonus;
        if (infiniteHp) pStats.hp = 9999;

        if (retaliateHp) {
          m.aiLp = Math.max(0, m.aiLp - pStats.hp);
          m.graveyard.push(aiAtk);
          m.aiVanguard[i] = null;
          m.log.unshift(`Lane ${i + 1}: ${pDef.name} retaliated for ${pStats.hp} LP and shattered ${aiAtk.name}!`);
        } else if (aiStats.atk >= pStats.hp) {
          const overflow = nullifyOverflow ? 0 : (aiStats.atk - pStats.hp);
          m.playerLp = Math.max(0, m.playerLp - overflow);
          if (pDef.id === 58) m.playerLp += 2;
          m.graveyard.push(pDef);
          m.pVanguard[i] = null;
          if (m.pRearguard[i]) { m.graveyard.push(m.pRearguard[i]); m.pRearguard[i] = null; }
          m.log.unshift(`Lane ${i + 1}: ${aiAtk.name} shattered your ${pDef.name} (${overflow} pierce)!`);
        } else {
          const recoil = pStats.hp - aiStats.atk;
          m.aiLp = Math.max(0, m.aiLp - recoil);
          m.graveyard.push(aiAtk);
          m.aiVanguard[i] = null;
          if (m.aiRearguard[i]) { m.graveyard.push(m.aiRearguard[i]); m.aiRearguard[i] = null; }
          m.log.unshift(`Lane ${i + 1}: ${aiAtk.name} bounced off your ${pDef.name} (${recoil} recoil)!`);
        }
      }
      if (this._checkMatchWinner()) return;
    }

    m.turn += 1;
    m.summonedThisTurn = false;
    if (m.hand.length < 8) {
      const fallbackPile = m.pPiles.zimuDeck.length > 0 ? m.pPiles.zimuDeck : (m.pPiles.tacticDeck.length > 0 ? m.pPiles.tacticDeck : m.pPiles.relicDeck);
      if (fallbackPile.length > 0) m.hand.push(fallbackPile.pop());
    }
    this._renderDuelBoard();
  }

  triggerReflexResponse(handIndex) {
    const m = this.match;
    if (!m || !m.pendingReflex) return;
    const card = m.hand[handIndex];
    if (!card || card.rank !== 'Reflex' || m.playerLp <= card.cost) return;
    m.hand.splice(handIndex, 1);
    this._resolveAiClashWave(card);
  }

  skipReflexResponse() {
    const m = this.match;
    if (!m || !m.pendingReflex) return;
    m.log.unshift('Passed Reflex Window.');
    this._resolveAiClashWave(null);
  }


  _renderDuelBoard() {
    const m = this.match;
    if (!m) return this.openZimuHub(this.currentVenue);

    const pRedline = m.playerLp <= 10;
    const aiRedline = m.aiLp <= 10;
    const pLpPct = Math.max(0, Math.min(100, Math.round((m.playerLp / 40) * 100)));
    const aiLpPct = Math.max(0, Math.min(100, Math.round((m.aiLp / 40) * 100)));

    const renderLaneCol = (i) => {
      const aiV = m.aiVanguard[i];
      const aiR = m.aiRearguard[i];
      const pV = m.pVanguard[i];
      const pR = m.pRearguard[i];

      return `
        <div style="background:#090d16; border:1px solid #1e293b; border-radius:12px; padding:7px; display:flex; flex-direction:column; gap:6px;">
          <div style="font-size:10px; font-weight:700; color:#64748b; text-align:center; letter-spacing:0.5px;">LANE ${i + 1}</div>

          <div style="padding:5px 6px; border-radius:7px; background:rgba(15,23,42,0.7); border:1px dashed #334155; font-size:10px; color:#94a3b8; min-height:28px; display:flex; align-items:center; justify-content:center;">
            ${aiR ? `🔮 ${aiR.name}` : '— Rearguard —'}
          </div>

          <div style="padding:7px; border-radius:8px; background:rgba(30,41,59,0.55); border:1.5px solid ${aiV ? (RANK_COLORS[aiV.rank] || '#f43f5e') : '#334155'}; min-height:54px; text-align:center;">
            ${aiV
              ? `<div style="font-weight:700; font-size:11px; color:#f8fafc;">🐉 ${aiV.name}</div>
                 <div style="margin-top:4px;"><span class="zimu-pill" style="color:#fda4af;">⚔️ ${aiV.atk}</span> <span class="zimu-pill" style="color:#fda4af;">❤️ ${aiV.hp}</span></div>`
              : '<span style="font-size:10px; color:#475569;">Empty Vanguard</span>'}
          </div>

          <div style="height:2px; background:linear-gradient(90deg, transparent, #38BDF8, transparent); opacity:0.5;"></div>

          <div style="padding:7px; border-radius:8px; background:rgba(30,41,59,0.55); border:1.5px solid ${pV ? (RANK_COLORS[pV.rank] || '#10B981') : '#334155'}; min-height:54px; text-align:center;">
            ${pV
              ? `<div style="font-weight:700; font-size:11px; color:#f8fafc;">🐉 ${pV.name}</div>
                 <div style="margin-top:4px;"><span class="zimu-pill emerald">⚔️ ${pV.atk}</span> <span class="zimu-pill emerald">❤️ ${pV.hp}</span></div>`
              : '<span style="font-size:10px; color:#475569;">Your Vanguard</span>'}
          </div>

          <div style="padding:5px 6px; border-radius:7px; background:rgba(15,23,42,0.7); border:1px dashed #334155; font-size:10px; color:#cbd5e1; min-height:28px; display:flex; align-items:center; justify-content:center;">
            ${pR ? `🔮 ${pR.name}` : '— Rearguard —'}
          </div>
        </div>
      `;
    };

    const reflexBanner = m.pendingReflex ? `
      <div style="background:rgba(168,85,247,0.18); border:1.5px solid #A855F7; border-radius:10px; padding:8px 12px; margin-bottom:8px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
        <div>
          <strong style="color:#d8b4fe; font-size:12px;">⚡ CLASH WINDOW — Any Responses?</strong>
          <div style="font-size:10.5px; color:#e9d5ff;">Tap a glowing Reflex card below to counter the attack, or pass.</div>
        </div>
        <button class="btn danger" style="padding:5px 12px; font-size:11px;" onclick="window.zimuUI.skipReflexResponse()">Pass Window →</button>
      </div>
    ` : '';

    const activeHandHtml = m.hand.map((c, idx) => {
      const border = RANK_COLORS[c.rank] || '#38BDF8';
      const icon = c.type === 'Zimu' ? '🐉' : (c.type === 'Relic' ? '🔮' : '⚡');
      const isPlayableReflex = m.pendingReflex && c.type === 'Tactic' && c.rank === 'Reflex' && m.playerLp > c.cost && (c.id !== 96 || m.playerLp <= 5);
      const dimmed = m.pendingReflex && !isPlayableReflex;
      const clickFn = m.pendingReflex
        ? (isPlayableReflex ? `window.zimuUI.triggerReflexResponse(${idx})` : '')
        : `window.zimuUI.playCardFromHand(${idx})`;

      return `
        <div class="card" title="${c.text}" style="border-color:${isPlayableReflex ? '#A855F7' : border}; opacity:${dimmed ? '0.35' : '1'}; cursor:${dimmed ? 'default' : 'pointer'}; padding:8px; text-align:center;" onclick="${clickFn}">
          <div style="display:flex; justify-content:space-between; font-size:9.5px; margin-bottom:3px;">
            <span style="color:${border}; font-weight:700;">${c.rank}</span>
            <span class="cyan" style="font-weight:700;">💎 ${c.cost}</span>
          </div>
          <div style="font-size:18px; margin:2px 0;">${icon}</div>
          <h4 style="font-size:11px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${c.name}</h4>
          <div style="margin-top:4px;">
            ${c.type === 'Zimu'
              ? `<span class="zimu-pill emerald">⚔️ ${c.atk}</span> <span class="zimu-pill" style="color:#fda4af;">❤️ ${c.hp}</span>`
              : `<span class="zimu-pill">${c.type}</span>`}
          </div>
          <p style="font-size:9px; color:#94a3b8; margin-top:4px; line-height:1.25;">${c.text}</p>
        </div>
      `;
    }).join('');

    this.h.openModal(`🃏 FLUX POINT: ZIMU — Turn ${m.turn} ${m.tourneyMeta ? `(🏆 Tourney R${m.tourneyMeta.round})` : ''}`, `
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:10px;">
        <div style="background:#090d16; border:1px solid ${aiRedline ? '#EF4444' : '#1e293b'}; border-radius:10px; padding:7px 10px;">
          <div style="display:flex; justify-content:space-between; font-size:11px; margin-bottom:4px;">
            <strong style="color:#fda4af;">${m.duelist.name}</strong>
            <strong style="color:${aiRedline ? '#EF4444' : '#fda4af'};">${m.aiLp}/40 LP ${aiRedline ? '🔥 REDLINE' : ''}</strong>
          </div>
          <div style="height:6px; background:#1e293b; border-radius:999px; overflow:hidden;">
            <div style="width:${aiLpPct}%; height:100%; background:${aiRedline ? '#EF4444' : '#f43f5e'};"></div>
          </div>
        </div>

        <div style="background:#090d16; border:1px solid ${pRedline ? '#EF4444' : '#1e293b'}; border-radius:10px; padding:7px 10px;">
          <div style="display:flex; justify-content:space-between; font-size:11px; margin-bottom:4px;">
            <strong class="emerald">You (Hand ${m.hand.length}/8)</strong>
            <strong style="color:${pRedline ? '#EF4444' : '#10B981'};">${m.playerLp}/40 LP ${pRedline ? '🔥 REDLINE' : ''}</strong>
          </div>
          <div style="height:6px; background:#1e293b; border-radius:999px; overflow:hidden;">
            <div style="width:${pLpPct}%; height:100%; background:${pRedline ? '#EF4444' : '#10B981'};"></div>
          </div>
        </div>
      </div>

      <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:8px; margin-bottom:8px;">
        ${renderLaneCol(0)}
        ${renderLaneCol(1)}
        ${renderLaneCol(2)}
      </div>

      ${reflexBanner}

      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:8px;">
        <div style="display:flex; gap:5px; flex-wrap:wrap;">
          <span class="zimu-pill">🐉 Zimu: ${m.pPiles.zimuDeck.length}</span>
          <span class="zimu-pill">🔮 Relic: ${m.pPiles.relicDeck.length}</span>
          <span class="zimu-pill">⚡ Tactic: ${m.pPiles.tacticDeck.length}</span>
          <span class="zimu-pill">🪦 GY: ${m.graveyard.length}</span>
        </div>
        <div style="display:flex; gap:6px;">
          ${!m.pendingReflex && m.turn === 1 && m.mulligansUsed < 2 ? `<button class="btn" style="font-size:10.5px; padding:5px 9px;" onclick="window.zimuUI.paidMulligan()">🔄 Mulligan (-5 LP)</button>` : ''}
          ${!m.pendingReflex ? `<button class="btn active" style="font-size:11px; padding:5px 12px;" onclick="window.zimuUI.endPlayerTurn()">⚔️ Clash &amp; End Turn</button>` : ''}
        </div>
      </div>

      <div class="grid-4" style="max-height:200px; overflow-y:auto; margin-bottom:6px;">${activeHandHtml}</div>
      <div style="font-size:10px; color:#94a3b8; background:#090d16; padding:6px 10px; border-radius:8px; border:1px solid #1e293b;">
        📜 ${m.log.slice(0, 2).join(' • ')}
      </div>
    `);
  }
  openZimuHub(venueKey = 'NE_FLAGSHIP') {
    this._ensureZimuState();
    this.currentVenue = QUADRANT_VENUES[venueKey] ? venueKey : 'NE_FLAGSHIP';
    const venue = QUADRANT_VENUES[this.currentVenue];
    if (this.state.unlockedPhoneApps) this.state.unlockedPhoneApps.zimu = true;

    const stdCost = this._getPackPrice(750);
    const eliteCost = this._getPackPrice(1800);
    const bastionDeckCost = this._getPackPrice(2500);
    const uniqueOwned = Object.keys(this.state.zimuCollection).filter((k) => this.state.zimuCollection[k] > 0).length;

    const duelistsHtml = venue.duelists.map((d) => {
      const beaten = this.state.zimuDefeatedDuelists.includes(d.id);
      return `
        <div style="display:flex; justify-content:space-between; align-items:center; padding:7px 9px; background:#090d16; border:1px solid #1e293b; border-radius:9px; margin-bottom:6px;">
          <div>
            <strong style="font-size:11.5px;">${beaten ? '✅' : '⚔️'} ${d.name}</strong>
            <div style="font-size:10px; color:#94a3b8; margin-top:2px;">
              <span class="zimu-pill">${d.tier}</span>
              <span class="zimu-pill emerald">+$${d.rewardCash}</span>
            </div>
          </div>
          <button class="btn active" style="padding:5px 12px; font-size:11px;" onclick="window.zimuUI.startDuel('${d.id}')">Duel</button>
        </div>
      `;
    }).join('');

    this.h.openModal(`🃏 ${venue.title}`, `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:10px; font-size:11px;">
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <span class="zimu-pill emerald">📚 Dex: ${uniqueOwned}/100</span>
          <span class="zimu-pill gold">🎟️ Tickets: ${this.state.arcadeTickets || 0}</span>
        </div>
        <div style="display:flex; gap:6px;">
          <button class="btn" style="padding:4px 9px; font-size:10.5px;" onclick="window.miniGames?.openArcadeCabinets?.('${this.currentVenue}')">🕹️ Cabinets</button>
          <button class="btn active" style="padding:4px 9px; font-size:10.5px;" onclick="window.zimuUI.openPhoneZimuApp('REWARDS')">🏆 Zimu Rewards &amp; Deck</button>
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:10px;">
        <div class="card" style="cursor:default; border-color:#10B981;">
          <h4 style="margin-bottom:8px;">⚔️ Arcade Duel Tables</h4>
          ${duelistsHtml}
          ${venue.isFlagship ? `
            <div style="margin-top:8px; padding-top:8px; border-top:1px solid #1e293b; display:flex; justify-content:space-between; align-items:center;">
              <div>
                <strong style="font-size:11.5px; color:#F59E0B;">🏆 Official Flagship Tournament</strong>
                <div style="font-size:10px; color:#94a3b8;">2-Round Bracket • Win <strong class="gold">+120🎟️</strong> &amp; $950</div>
              </div>
              <button class="btn" style="border-color:#F59E0B; color:#F59E0B;" onclick="window.zimuUI.startTournament()">Enter ($250)</button>
            </div>
          ` : ''}
        </div>

        <div class="card" style="cursor:default; border-color:#F59E0B;">
          <h4 style="margin-bottom:6px;">📦 ${venue.isFlagship ? 'NE Flagship Collector Counter' : 'Mini-Arcade Pack Vending'}</h4>
          <p style="font-size:10.5px; color:#94a3b8; margin-bottom:10px;">
            Every pack holds <strong>5 cards</strong> (3–4 Zimu + 1–2 Relics/Tactics). Pure RNG odds!
          </p>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            <button class="btn" onclick="window.zimuUI.openBoosterPack('STANDARD')">5-Card Standard ($${stdCost.toLocaleString()})</button>
            ${venue.isFlagship ? `<button class="btn active" onclick="window.zimuUI.openBoosterPack('ELITE')">5-Card Elite ($${eliteCost.toLocaleString()})</button>` : ''}
            ${venue.isFlagship ? `<button class="btn" style="border-color:#38BDF8;" onclick="window.zimuUI.buyBastionStarterDeck()">🛡️ Bastion 48-Deck ($${bastionDeckCost.toLocaleString()})</button>` : ''}
          </div>
        </div>
      </div>
    `);
  }

  _validateCustomDeck() {
    const cards = (this.state.zimuActiveDeck || [])
      .map((id) => ZIMU_100_CARDS.find((c) => c.id === id))
      .filter(Boolean);
    const zimu = cards.filter((c) => c.type === 'Zimu').length;
    const relic = cards.filter((c) => c.type === 'Relic').length;
    const tactic = cards.filter((c) => c.type === 'Tactic').length;
    const total = cards.length;
    return {
      total,
      zimu,
      relic,
      tactic,
      valid: total === 48 && zimu === 24 && relic === 12 && tactic === 12
    };
  }

  toggleDeckCard(cardId, filterType = 'ALL') {
    this._ensureZimuState();
    const card = ZIMU_100_CARDS.find((c) => c.id === cardId);
    if (!card) return;

    const idx = this.state.zimuActiveDeck.indexOf(cardId);
    if (idx !== -1) {
      this.state.zimuActiveDeck.splice(idx, 1);
      this.h.addToast(`Removed #${String(card.id).padStart(3, '0')} ${card.name} from Active Deck.`, '#94a3b8');
    } else {
      if ((this.state.zimuCollection[cardId] || 0) <= 0) {
        return this.h.addToast(`🔒 Unlock ${card.name} in booster packs or duels first!`, '#F59E0B');
      }
      const v = this._validateCustomDeck();
      const cap = card.type === 'Zimu' ? 24 : 12;
      const cur = card.type === 'Zimu' ? v.zimu : (card.type === 'Relic' ? v.relic : v.tactic);

      if (cur >= cap) {
        return this.h.addToast(`⚠️ ${card.type} slots full (${cur}/${cap})! Remove a ${card.type} first to swap in ${card.name}.`, '#F59E0B');
      }
      this.state.zimuActiveDeck.push(cardId);
      this.state.zimuActiveDeck.sort((a, b) => a - b);
      this.h.addToast(`✅ Added #${String(card.id).padStart(3, '0')} ${card.name} (${cur + 1}/${cap} ${card.type}s).`, '#10B981');
    }

    this.openPhoneZimuApp(filterType);
  }

   _getZimuStatValue(statKey) {
    this._ensureZimuState();
    if (statKey === 'gamesPlayed') return this.state.zimuGamesPlayed || 0;
    if (statKey === 'gamesWon') return (this.state.zimuRankedWins || 0) + (this.state.zimuUnrankedWins || 0);
    if (statKey === 'tournamentsEntered') return this.state.zimuTournamentsEntered || 0;
    if (statKey === 'tournamentsWon') return this.state.zimuTournamentsWon || 0;
    if (statKey === 'uniqueCards') {
      return Object.keys(this.state.zimuCollection).filter((k) => this.state.zimuCollection[k] > 0).length;
    }
    return 0;
  }

  claimZimuReward(rewardId) {
    this._ensureZimuState();
    const item = ZIMU_REWARD_TRACK.find((r) => r.id === rewardId);
    if (!item) return;
    if (this.state.zimuClaimedRewards.includes(rewardId)) return;

    const cur = this._getZimuStatValue(item.stat);
    if (cur < item.req) {
      return this.h.addToast(`🔒 Reach ${item.req} (${cur}/${item.req}) to claim ${item.title}!`, '#F59E0B');
    }

    this.state.zimuClaimedRewards.push(rewardId);

    if (item.rewardType === 'CASH') {
      this.h.logTx(`ZIMU Reward Track: ${item.title}`, item.amount);
      this.h.addToast(`🏆 <strong>${item.title} Claimed!</strong> +$${item.amount.toLocaleString()} Cash!`, '#10B981');
    } else if (item.rewardType === 'CARD') {
      this.state.zimuCollection[item.cardId] = (this.state.zimuCollection[item.cardId] || 0) + 1;
      this.h.addToast(`🏆 <strong>${item.title} Claimed!</strong> Unlocked ${item.label}!`, '#38BDF8');
    } else if (item.rewardType === 'PACK_STD') {
      this.h.addToast(`🏆 <strong>${item.title} Claimed!</strong> Opening Free Standard Pack...`, '#10B981');
      return this.openBoosterPack('STANDARD', true);
    } else if (item.rewardType === 'PACK_ELITE') {
      this.h.addToast(`🏆 <strong>${item.title} Claimed!</strong> Opening Free Elite Pack...`, '#F59E0B');
      return this.openBoosterPack('ELITE', true);
    }

    this.openPhoneZimuApp('REWARDS');
  }

  openPhoneZimuApp(filterType = 'REWARDS') {
    this._ensureZimuState();
    const uniqueOwned = this._getZimuStatValue('uniqueCards');
    const gamesPlayed = this._getZimuStatValue('gamesPlayed');
    const gamesWon = this._getZimuStatValue('gamesWon');
    const tourneyEntered = this._getZimuStatValue('tournamentsEntered');
    const tourneyWon = this._getZimuStatValue('tournamentsWon');
    const v = this._validateCustomDeck();

    const tabBtn = (key, label) => `
      <button class="btn ${filterType === key ? 'active' : ''}" style="font-size:10.5px; padding:5px 9px;" onclick="window.zimuUI.openPhoneZimuApp('${key}')">${label}</button>
    `;

    // TAB 1: ZIMU REWARD TRACK
    if (filterType === 'REWARDS') {
      const rewardsHtml = ZIMU_REWARD_TRACK.map((r) => {
        const cur = this._getZimuStatValue(r.stat);
        const pct = Math.min(100, Math.round((cur / r.req) * 100));
        const claimed = this.state.zimuClaimedRewards.includes(r.id);
        const ready = !claimed && cur >= r.req;

        return `
          <div class="card" style="cursor:default; border-color:${claimed ? '#1e293b' : (ready ? '#10B981' : '#334155')}; opacity:${claimed ? '0.6' : '1'};">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
              <strong style="font-size:11.5px;">${claimed ? '✅' : (ready ? '🎁' : '🔒')} ${r.title}</strong>
              <span class="zimu-pill gold">${r.label}</span>
            </div>
            <div style="font-size:10px; color:#94a3b8; margin-bottom:5px;">${r.desc} (${Math.min(cur, r.req)}/${r.req})</div>
            <div style="height:6px; background:#090d16; border-radius:999px; overflow:hidden; margin-bottom:6px;">
              <div style="width:${pct}%; height:100%; background:${claimed ? '#64748b' : '#10B981'};"></div>
            </div>
            ${claimed
              ? `<span style="font-size:10px; color:#64748b; font-weight:700;">CLAIMED</span>`
              : (ready
                ? `<button class="btn active" style="width:100%; padding:4px; font-size:10.5px;" onclick="window.zimuUI.claimZimuReward('${r.id}')">Claim Prize</button>`
                : `<span style="font-size:10px; color:#64748b;">In Progress (${pct}%)</span>`)}
          </div>
        `;
      }).join('');

      return this.h.openModal('📱 202-OS: FLUX POINT ZIMU', `
        <div style="display:flex; gap:5px; flex-wrap:wrap; margin-bottom:10px;">
          ${tabBtn('REWARDS', '🏆 Reward Track')}
          ${tabBtn('DECK', `🃏 Deckbuilder (${v.total}/48)`)}
          ${tabBtn('RESERVES', '🔥 Reserves (#097–#100)')}
        </div>

        <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:10px;">
          <span class="zimu-pill">🎮 Played: ${gamesPlayed}</span>
          <span class="zimu-pill emerald">⚔️ Won: ${gamesWon}</span>
          <span class="zimu-pill cyan">🏟️ Tourneys: ${tourneyEntered}</span>
          <span class="zimu-pill gold">🏆 Champs: ${tourneyWon}</span>
          <span class="zimu-pill">📚 Dex: ${uniqueOwned}/100</span>
        </div>

        <div class="grid-2" style="max-height:330px; overflow-y:auto;">${rewardsHtml}</div>
      `);
    }

    // TAB 2 & 3: VISUAL 48-CARD SINGLETON DECKBUILDER
    const filteredCards = ZIMU_100_CARDS.filter((c) => {
      if (filterType === 'IN_DECK') return this.state.zimuActiveDeck.includes(c.id);
      if (filterType === 'RESERVES') return c.deck === 'RESERVES';
      if (filterType === 'ZIMU') return c.type === 'Zimu';
      if (filterType === 'RELIC') return c.type === 'Relic';
      if (filterType === 'TACTIC') return c.type === 'Tactic';
      return true;
    });

    const binderGrid = filteredCards.map((c) => {
      const qty = this.state.zimuCollection[c.id] || 0;
      const inDeck = this.state.zimuActiveDeck.includes(c.id);
      const color = RANK_COLORS[c.rank] || '#94A3B8';
      const icon = c.type === 'Zimu' ? '🐉' : (c.type === 'Relic' ? '🔮' : '⚡');

      return `
        <div class="card" style="cursor:${qty > 0 ? 'pointer' : 'default'}; opacity:${qty > 0 ? '1' : '0.35'}; border-color:${inDeck ? '#38BDF8' : (qty > 0 ? color : '#1e293b')}; padding:8px; text-align:center;"
             onclick="${qty > 0 ? `window.zimuUI.toggleDeckCard(${c.id}, '${filterType}')` : ''}">
          <div style="display:flex; justify-content:space-between; font-size:9.5px;">
            <strong style="color:${color};">#${String(c.id).padStart(3, '0')}</strong>
            <span style="color:${inDeck ? '#38BDF8' : '#94a3b8'}; font-weight:700;">${inDeck ? '★ IN DECK' : (qty > 0 ? `x${qty}` : '🔒')}</span>
          </div>
          <div style="font-size:18px; margin:2px 0;">${icon}</div>
          <h4 style="font-size:11px;">${c.name}</h4>
          <div style="margin:4px 0;">
            <span class="zimu-pill cyan">💎 ${c.cost}</span>
            ${c.type === 'Zimu'
              ? `<span class="zimu-pill emerald">⚔️ ${c.atk}</span> <span class="zimu-pill" style="color:#fda4af;">❤️ ${c.hp}</span>`
              : `<span class="zimu-pill">${c.rank}</span>`}
          </div>
          <p style="font-size:9px; color:#94a3b8; line-height:1.25;">${c.text}</p>
        </div>
      `;
    }).join('');

    this.h.openModal('📱 202-OS: FLUX POINT ZIMU', `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:8px;">
        <div style="display:flex; gap:5px; flex-wrap:wrap;">
          ${tabBtn('REWARDS', '🏆 Reward Track')}
          ${tabBtn('DECK', 'All (100)')}
          ${tabBtn('IN_DECK', `★ Active (${v.total}/48)`)}
          ${tabBtn('ZIMU', `🐉 ${v.zimu}/24`)}
          ${tabBtn('RELIC', `🔮 ${v.relic}/12`)}
          ${tabBtn('TACTIC', `⚡ ${v.tactic}/12`)}
          ${tabBtn('RESERVES', '🔥 Reserves')}
        </div>
        <span style="font-size:10.5px; font-weight:700; color:${v.valid ? '#10B981' : '#F59E0B'};">
          ${v.valid ? '✓ 48/48 READY' : `⚠️ ${v.total}/48`}
        </span>
      </div>

      <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:8px;">
        <button class="btn" style="font-size:10px; padding:4px 8px;" onclick="window.zimuUI.equipPresetDeck('OVERLOAD')">⚡ Overload Preset (48)</button>
        <button class="btn" style="font-size:10px; padding:4px 8px;" onclick="window.zimuUI.equipPresetDeck('BASTION')">🛡️ Bastion Preset (48)</button>
      </div>

      <div class="grid-3" style="max-height:290px; overflow-y:auto;">${binderGrid}</div>
    `);
  }
}
