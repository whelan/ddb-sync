# 0.0.20
- Fixed: Thieves' Tools rolled on D&D Beyond still never reached Foundry chat for some characters, only an "Unknown save ability: Thieves' Tools" warning. D&D Beyond sends tool rolls from some sheet spots as a "save" named after the tool, which 0.0.19's fix (for "check") didn't cover. A save whose name is no ability now posts D&D Beyond's roll as "<Tool> Check", the same as an unmapped check.

# 0.0.19
- Fixed: tool checks rolled on D&D Beyond (Thieves' Tools, Herbalism Kit, any other tool) never reached Foundry chat. D&D Beyond sends them as a "check" named after the tool, which the ability check handler couldn't map to an ability or skill and dropped with a warning. Any check that is neither now posts D&D Beyond's own roll with D&D Beyond's bonus, flavored "<Tool> Check".

# 0.0.18
- Spell cards and Barovia flavor whispers: an attack and its damage roll count as one cast as long as each roll comes within 60 s of the previous one (was a fixed 10 s). At the table the damage often came half a minute after the attack and got a second card and a second whisper.

# 0.0.17
- Fixed: a roll that ddb-sync starts from a D&D Beyond roll (death save, Monk's TokenBar answer) hung forever when the character's dice mode was **D&D Beyond** or **Manual**. The dice prompt opened and waited for a D&D Beyond roll that had already arrived. The prompt is now skipped while D&D Beyond's dice are queued for the roll.

# 0.0.16
- **Foundry v14 and dnd5e 6 only.** Foundry v13 and dnd5e 5.x and earlier are no longer supported; stay on 0.0.15 if you need them. All v13 / dnd5e ≤5 code paths are removed.
- Fixed: rolls for player-owned actors were not forced public on Foundry v14. v14 ignores the old `rollMode: 'publicroll'` option; the module now passes `messageMode: 'public'` to core `Roll#toMessage` and the v14 message mode (`'public'`) to dnd5e's `rollMode` message configs (spell cards, death saves). GM-only actors still follow the GM's chat mode dropdown.
- Spell slots spent on D&D Beyond are announced in Foundry chat (settings `Notify Spell Slots` and `GM only`). Skipped when a spell card was just posted for that actor.
- Spell rolls from D&D Beyond post the spell's dnd5e card once per cast (setting `postSpellCards`). Nothing is consumed or rolled.
- Area spells get a "Place template" button on the card for the GM and the actor's owners. Placement uses dnd5e 6's `TemplatePlacement`, which creates Regions; the old MeasuredTemplate / AbilityTemplate path and pre-activity item targets are gone. Placed areas are removed at the next turn or round, or when combat ends (setting `spellTemplateCleanup`, default: round).
- Monk's TokenBar "Request Roll" works with D&D Beyond: tokens mapped to a DDB character get a whisper to roll the save / ability check / skill check / death save / initiative on D&D Beyond, and the matching DDB roll is filled into the TokenBar card as that token's result (DC pass/fail by TokenBar) instead of being posted separately. Rolls made from the card's own buttons still count. Setting `monksTokenBarRequests` (default on; needs `monks-tokenbar`). Death saves go through dnd5e so the actor's successes/failures update; initiative is also written to the combat tracker.
- Barovia spell flavor: when a player-owned character casts a spell (D&D Beyond spell roll or dnd5e activity use from the Foundry sheet), the GM gets a whisper with the Danish read-aloud from the GM-only journal `Barovia Spell Flavor` (character entry → general → school default, with the DM line and a first-use reminder). One whisper per cast across both sources. D&D Beyond casts without a roll only spend a slot, so they get none. Setting `spellFlavorWhispers` (default on).
- Death saves use dnd5e 6's `rollDeathSave(config, dialog, message)` signature only.
- The "cookie expired" prompt uses `DialogV2`; jQuery fallbacks in the dice mode selector and dice input dialog are removed (v14 passes HTMLElements).

# 0.0.15
- Death saving throws rolled on D&D Beyond now show up in Foundry. They were sent as a "save" with action "Death", which the saving-throw handler couldn't map to an ability and dropped. They now go through dnd5e's own death save roll with the D&D Beyond dice, so the actor's death save successes/failures (and nat 1 / nat 20) update in Foundry too.

# 0.0.14
- Conditions set on a D&D Beyond character sheet now sync to the mapped Foundry actor, including exhaustion levels. Conditions cleared on D&D Beyond are cleared in Foundry. Only the 15 core 5e conditions are touched; other status effects (concentration, GM markers, other modules') are left alone. New world setting: `Update Character Conditions From D&D Beyond` (on by default).
- Character updates are now handled by one `CharacterUpdateMessageHandler` that fetches the character from the proxy once and feeds every sync service (HP, conditions), instead of one fetch per sync. Replaces `DamageMessageHandler`.
- The existing `Update Character Damage From D&D Beyond` setting is now actually honoured — it was registered but never read, so HP always synced regardless of the checkbox.

# 0.0.7
- Thanks to unnamedjk. Now supports username/password htauth for custom proxies
- Thanks to unnamedjk. Has cleaner order for Attack and Damage handler matching before the generic fallback

# 0.0.6

- Only process DDB messages on GM account.  Prevents issue with multiple rolls being performed.  Refactored main.js initialize into ready hook so we know if user is GM or not.
- Fixed syntax issue with MessageDeduplicator.test.js

# 0.0.5

- Initial Alpha Release
- Settings Registration
- Character Mapping Application launched from settings
- Dice mode selection on actor sheet
- Connetion to DDB Proxy
- WebSocket connection to D&D Beyond
- Handle character update message to apply health changes
- Override dice rolls to allow for manual input
- Override dice rolls to process DDB dice rolls
- UI to either prompt for manual dice rolls or await ddb dice rolls
- Initiative Dice Roll Handler
- Attack Dice Roll Handler; use item if found and UI not waiting for ddb dice roll already
- Save and Ability Dice Roll Handler
