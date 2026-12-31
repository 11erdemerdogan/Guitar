import * as THREE from 'three';
import type { InstrumentDefinition } from '../instruments/types';

export const BRIDGE_X = -1.6;
export const FRETBOARD_Z = 0.045;
export const STRINGS_Z = 0.095;

export function getNutX(instrument: InstrumentDefinition): number {
  return BRIDGE_X + instrument.scaleLength;
}

/** True equal-temperament fret wire X coordinate */
export function getFretX(instrument: InstrumentDefinition, fret: number): number {
  const nutX = getNutX(instrument);
  if (fret <= 0) return nutX;
  return nutX - instrument.scaleLength * (1 - Math.pow(2, -fret / 12));
}

/** Center X of the playing zone for a given fret number (0 = just past nut) */
export function getFretCenterX(instrument: InstrumentDefinition, fret: number): number {
  if (fret <= 0) return getNutX(instrument) - 0.14;
  const xPrev = getFretX(instrument, fret - 1);
  const xCurr = getFretX(instrument, fret);
  return (xPrev + xCurr) * 0.5;
}

/** Neck width at a given X coordinate between nut and bridge */
export function getNeckWidthAtX(instrument: InstrumentDefinition, x: number): number {
  const nutX = getNutX(instrument);
  const t = Math.max(0, Math.min(1, (nutX - x) / instrument.scaleLength));
  return instrument.nutWidth + (instrument.bridgeWidth - instrument.nutWidth) * t;
}

/** String Y coordinate at given X (index 0 = low/thickest at top +Y) */
export function getStringY(
  instrument: InstrumentDefinition,
  stringIndex: number,
  x: number,
): number {
  const count = instrument.strings.length;
  const span = getNeckWidthAtX(instrument, x) * 0.82;
  if (count <= 1) return 0;
  const frac = stringIndex / (count - 1); // 0..1
  return span * 0.5 - frac * span;
}

/** Builds a smooth closed body silhouette THREE.Shape for each guitar style */
export function createBodyShape(style: InstrumentDefinition['bodyStyle']): THREE.Shape {
  const shape = new THREE.Shape();

  if (style === 'dreadnought' || style === 'classical') {
    const isClassical = style === 'classical';
    const lowerW = isClassical ? 0.94 : 1.02;
    const waistW = isClassical ? 0.62 : 0.72;
    const upperW = isClassical ? 0.74 : 0.82;
    const buttX = -2.28;
    const shoulderX = isClassical ? -0.18 : -0.05;

    shape.moveTo(shoulderX, 0.22);
    shape.bezierCurveTo(shoulderX - 0.05, upperW * 0.95, -0.58, upperW * 1.08, -0.88, upperW * 0.92);
    shape.bezierCurveTo(-1.05, waistW, -1.16, waistW, -1.35, lowerW * 0.86);
    shape.bezierCurveTo(-1.62, lowerW * 1.08, buttX + 0.14, lowerW * 1.02, buttX, 0.35);
    shape.bezierCurveTo(buttX - 0.05, 0.12, buttX - 0.05, -0.12, buttX, -0.35);
    shape.bezierCurveTo(buttX + 0.14, -lowerW * 1.02, -1.62, -lowerW * 1.08, -1.35, -lowerW * 0.86);
    shape.bezierCurveTo(-1.16, -waistW, -1.05, -waistW, -0.88, -upperW * 0.92);
    shape.bezierCurveTo(-0.58, -upperW * 1.08, shoulderX - 0.05, -upperW * 0.95, shoulderX, -0.22);
    shape.closePath();

    // Cut circular soundhole for acoustic and classical guitars
    const hole = new THREE.Path();
    hole.absarc(-0.62, 0, isClassical ? 0.27 : 0.29, 0, Math.PI * 2, true);
    shape.holes.push(hole);
    return shape;
  }

  // Solid-body Stratocaster / Precision Bass double-cutaway silhouette
  const isBass = style === 'precision-bass';
  const scaleY = isBass ? 1.08 : 0.96;
  const hornTopX = isBass ? 0.36 : 0.26;
  const hornBotX = isBass ? 0.18 : 0.12;
  const buttX = isBass ? -2.26 : -2.14;

  shape.moveTo(0.05, 0.22);
  // Upper cutaway & horn
  shape.bezierCurveTo(0.08, 0.42 * scaleY, hornTopX, 0.52 * scaleY, hornTopX - 0.06, 0.72 * scaleY);
  shape.bezierCurveTo(hornTopX - 0.24, 0.92 * scaleY, -0.58, 0.84 * scaleY, -0.82, 0.68 * scaleY);
  // Upper waist
  shape.bezierCurveTo(-1.06, 0.56 * scaleY, -1.24, 0.62 * scaleY, -1.46, 0.82 * scaleY);
  // Rear upper bout
  shape.bezierCurveTo(-1.74, 1.02 * scaleY, buttX + 0.16, 0.94 * scaleY, buttX, 0.38 * scaleY);
  // Butt
  shape.bezierCurveTo(buttX - 0.06, 0.12, buttX - 0.06, -0.12, buttX, -0.38 * scaleY);
  // Rear lower bout
  shape.bezierCurveTo(buttX + 0.16, -0.94 * scaleY, -1.72, -1.04 * scaleY, -1.44, -0.82 * scaleY);
  // Lower waist
  shape.bezierCurveTo(-1.22, -0.62 * scaleY, -1.02, -0.54 * scaleY, -0.78, -0.66 * scaleY);
  // Lower horn & cutaway
  shape.bezierCurveTo(-0.42, -0.88 * scaleY, hornBotX, -0.78 * scaleY, hornBotX, -0.58 * scaleY);
  shape.bezierCurveTo(hornBotX - 0.02, -0.4 * scaleY, 0.06, -0.38 * scaleY, 0.05, -0.22);
  shape.closePath();

  return shape;
}

/** Builds a clean headstock silhouette */
export function createHeadstockShape(style: InstrumentDefinition['bodyStyle']): THREE.Shape {
  const s = new THREE.Shape();
  if (style === 'dreadnought' || style === 'classical') {
    s.moveTo(0, 0.21);
    s.lineTo(0.88, 0.28);
    s.lineTo(0.95, 0.22);
    s.lineTo(0.95, -0.22);
    s.lineTo(0.88, -0.28);
    s.lineTo(0, -0.21);
    s.closePath();
    if (style === 'classical') {
      const slotTop = new THREE.Path();
      slotTop.moveTo(0.22, 0.14);
      slotTop.lineTo(0.76, 0.14);
      slotTop.lineTo(0.76, 0.055);
      slotTop.lineTo(0.22, 0.055);
      slotTop.closePath();
      s.holes.push(slotTop);

      const slotBot = new THREE.Path();
      slotBot.moveTo(0.22, -0.055);
      slotBot.lineTo(0.76, -0.055);
      slotBot.lineTo(0.76, -0.14);
      slotBot.lineTo(0.22, -0.14);
      slotBot.closePath();
      s.holes.push(slotBot);
    }
    return s;
  }

  // Modern 6-in-line / 4-in-line contoured headstock
  const len = style === 'precision-bass' ? 1.12 : 0.96;
  s.moveTo(0, 0.19);
  s.lineTo(0.18, 0.30);
  s.lineTo(len - 0.16, 0.34);
  s.bezierCurveTo(len + 0.02, 0.34, len + 0.05, 0.04, len - 0.08, -0.08);
  s.bezierCurveTo(len - 0.28, -0.20, 0.42, -0.14, 0.22, -0.16);
  s.lineTo(0, -0.19);
  s.closePath();
  return s;
}
