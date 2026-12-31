import { acousticGuitar } from './acoustic';
import { classicalGuitar } from './classical';
import { electricGuitar } from './electric';
import { bassGuitar } from './bass';
import type { InstrumentDefinition, InstrumentId } from './types';

const registry = new Map<string, InstrumentDefinition>([
  [acousticGuitar.id, acousticGuitar],
  [classicalGuitar.id, classicalGuitar],
  [electricGuitar.id, electricGuitar],
  [bassGuitar.id, bassGuitar],
]);

export function registerInstrument(definition: InstrumentDefinition): void {
  registry.set(definition.id, definition);
}

export function getInstrument(id: InstrumentId): InstrumentDefinition {
  const found = registry.get(id);
  if (!found) {
    throw new Error(`Instrument "${id}" is not registered.`);
  }
  return found;
}

export function listInstruments(): InstrumentDefinition[] {
  return Array.from(registry.values());
}
