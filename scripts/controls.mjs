export const MODULE_ID = "advanced-drag-and-drop";
export const DEFAULT_KEY = "KeyV";
const TRANSFER_ENABLED = "transferEnabled";

let enabled = false;
let changing = false;
const listeners = new Set();

export function isTransferHeld() {
  return enabled;
}

export function setTransferHeld(value) {
  if (enabled === value) return;
  enabled = value;
  for (const listener of listeners) listener(value);
}

export function onTransferChange(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function registerTransferBinding() {
  game.settings.register(MODULE_ID, TRANSFER_ENABLED, {
    scope: "client",
    config: false,
    type: Boolean,
    default: false,
    onChange: value => setTransferHeld(value)
  });
  enabled = game.settings.get(MODULE_ID, TRANSFER_ENABLED);

  game.keybindings.register(MODULE_ID, "transferModifier", {
    name: "ADVANCED_DRAG_DROP.Controls.Name",
    hint: "ADVANCED_DRAG_DROP.Controls.Hint",
    editable: [{key: DEFAULT_KEY}],
    onDown: () => {
      if (changing) return true;
      changing = true;
      const next = !enabled;
      game.settings.set(MODULE_ID, TRANSFER_ENABLED, next).then(() => {
        const state = game.i18n.localize(`ADVANCED_DRAG_DROP.Controls.${next ? "On" : "Off"}`);
        ui.notifications?.info(game.i18n.format("ADVANCED_DRAG_DROP.Controls.Toggled", {state}));
      }).catch(error => {
        console.error(`${MODULE_ID} | Transfer toggle failed.`, error);
        ui.notifications?.error(error.message);
      }).finally(() => {
        changing = false;
      });
      return true;
    }
  });
}
