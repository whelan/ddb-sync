import { RollModePolicy } from './RollModePolicy.js';

/**
 * Unmapped Check
 * Responsibility: Post a D&D Beyond roll that names no dnd5e ability or skill
 * (Thieves' Tools, Herbalism Kit, any other tool) as D&D Beyond rolled it.
 * The tool's proficiency and ability live on the DDB sheet, so D&D Beyond's
 * constant is the bonus.
 *
 * D&D Beyond tags tool rolls as "check" from some sheet spots and as "save"
 * from others, so both AbilityCheckRollHandler and SaveRollHandler end here.
 * A tool roll is a check either way, so the flavor is "<Action> Check".
 *
 * @param {{diceExtractor, rollBuilder, logger}} deps  The calling handler
 * @param {Actor} actor
 * @param {object} rollData  The DDB roll
 */
export async function postUnmappedCheck({ diceExtractor, rollBuilder, logger }, actor, rollData) {
  const checkName = String(rollData.action || '').trim() || 'Unknown';
  logger.log(`DDB Sync | No ability or skill for "${checkName}"; posting D&D Beyond's check as is`);

  const buildFormula = diceExtractor.parseDiceFormula(rollData);
  const ddbDiceResults = diceExtractor.extractDiceResults(rollData);
  const roll = ddbDiceResults.length > 0
    ? await rollBuilder.buildRollWithDDBResults(buildFormula.formula, ddbDiceResults)
    : await rollBuilder.buildBasicRoll(buildFormula.formula);

  let flavor = `${checkName} Check`;
  if (buildFormula.isAdvantage) {
    flavor += ' (Advantage)';
  }
  else if (buildFormula.isDisadvantage) {
    flavor += ' (Disadvantage)';
  }

  const speaker = ChatMessage.getSpeaker({ actor });
  if (typeof roll.toMessage === 'function') {
    RollModePolicy.suppressAnimation();
    await roll.toMessage({ flavor, speaker }, RollModePolicy.messageOptions(actor));
  }

  logger.log(`DDB Sync | ${flavor} rolled: ${roll.total} for ${actor.name}`);
  return roll;
}
