# Gilded Tros — TypeScript Kata

Refactoring kata gebaseerd op het klassieke "Gilded Rose" probleem, aangepast voor Axxes.

## Het probleem

Een inventory systeem met items waarvan de kwaliteit dagelijks verandert. Elke soort item heeft eigen regels.

## Itemregels

| Item | Regel |
|------|-------|
| Normaal item | `-1` quality per dag, `-2` na sell date |
| **Good Wine** | `+1` quality per dag, `+2` na sell date |
| **B-DAWG Keychain** | Legendarisch — quality en sellIn veranderen nooit |
| **Backstage passes** | `+1` per dag, `+2` bij ≤10 dagen, `+3` bij ≤5 dagen, `0` na het event |
| **Smelly items** | `-2` quality per dag, `-4` na sell date |

> Quality is altijd tussen 0 en 50 (behalve B-DAWG Keychain).

Smelly items: `Duplicate Code`, `Long Methods`, `Ugly Variable Names`

## Structuur

```
src/
  item.ts          # Item klasse
  const.ts         # Constanten (MAX_QUALITY, DAYS, TITLE, ITEMS)
  utils.ts         # Update-logica per item type
  gilded-tros.ts   # Dispatch: updateItem()
test/
  gilded-tros.spec.ts    # Unit tests
  text-test-fixture.ts   # Visuele output over meerdere dagen
```

## Draaien

```bash
npm install
npm test
```

## Aanpak

De originele code bestond uit één grote if-else kluwen. Na de refactor:

- `updateItem()` dispatcht naar de juiste update-functie
- Elke item-soort heeft een eigen functie in `utils.ts`
- Constanten zijn gecentraliseerd in `const.ts`
- Tests werken rechtstreeks op `updateItem()` zonder wrapper klasse
