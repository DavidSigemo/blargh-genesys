# Dice

The Genesys RPG uses a unique narrative dice system instead of traditional polyhedral dice. This system generates results that drive the story forward through successes, failures, and narrative complications.

## Dice Pools

When you perform a skill check, you roll a pool of dice composed of:

- **Ability Dice** — derived from your characteristic rating
- **Proficiency Dice** — derived from your skill rank
- **Boost Dice** — added by abilities, talents, or circumstances helping you
- **Setback Dice** — added by abilities, talents, or circumstances hindering you
- **Difficulty Dice** — added by the difficulty of the task
- **Challenge Dice** — added by opposition or complications

### Calculating Your Base Pool

Your base dice pool is determined by comparing your skill rank to your characteristic:

- If your skill rank equals your characteristic, roll that many Proficiency Dice
- If your skill rank exceeds your characteristic, roll the difference as Proficiency Dice and the characteristic rating as Ability Dice
- If your characteristic exceeds your skill rank, roll the skill rank as Proficiency Dice and the difference as Ability Dice
- If untrained (rank 0), roll the characteristic as Ability Dice

In summary: **Total Dice = max(characteristic, skill rank)** and **Proficiency Dice = min(characteristic, skill rank)**

## Dice Types

### Positive Dice (Player Benefits)

**Ability Die** (8 sides) — rolled when characteristics exceed skill ranks
- 1 blank
- 2 successes
- 1 success + 1 advantage
- 2 advantages

**Proficiency Die** (12 sides) — rolled when you have skill ranks
- 1 blank
- 3 successes
- 2 successes + 1 advantage
- 2 successes + 1 advantage
- 2 advantages
- 1 triumph (counts as 1 success, but special)

**Boost Die** (6 sides) — added by favorable circumstances
- 2 blanks
- 1 success
- 1 success + 1 advantage
- 2 advantages

### Negative Dice (Opposition/Difficulty)

**Difficulty Die** (8 sides) — represents task difficulty
- 1 blank
- 2 failures
- 1 failure + 1 threat
- 2 threats

**Challenge Die** (12 sides) — represents significant opposition
- 1 blank
- 2 failures
- 1 failure + 1 threat
- 2 threats
- 1 despair (counts as 1 failure, but special)

**Setback Die** (6 sides) — added by unfavorable circumstances
- 2 blanks
- 2 failures
- 2 threats

## Symbols and Results

Each die produces results composed of symbols:

- **Success (s)** — indicates you accomplish part or all of your goal
- **Failure (f)** — indicates you do not accomplish your goal
- **Advantage (a)** — indicates a beneficial complication or opportunity
- **Threat (h)** — indicates a detrimental complication or cost
- **Triumph (t)** — a special success that counts as 1 success and cannot be canceled by failures; it always produces a beneficial narrative effect
- **Despair (d)** — a special failure that counts as 1 failure and cannot be canceled by successes; it always produces a detrimental narrative effect

## Reading Results

After rolling all dice, you:

1. **Cancel successes and failures** — subtract the smaller from the larger
2. **Cancel advantages and threats** — subtract the smaller from the larger
3. **Preserve triumph and despair** — these special symbols are never canceled

The net result determines the outcome of your action. You can have any combination of:
- Net successes (and/or triumph)
- Net failures (and/or despair)
- Net advantages
- Net threats

A check succeeds if you have at least one net success (or a triumph). It fails if you have no net successes and at least one net failure (or despair). With no successes or failures, the check succeeds by default if no opposition exists.
