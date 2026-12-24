// Pairs what both sites measured, part by part, for settings.ts and tables.ts (#1477).
import { absent, alignSides, flatten, sameValue } from '../../style-records.ts'
import type { Combo, SideStyles } from '../../style-records.ts'

export interface Pair {
  combo: Combo
  place: string
  property: string
  shadcn: string
  remixcn: string
  same: boolean
}

export function pairs(left: SideStyles, right: SideStyles): Pair[] {
  let [shadcn, remixcn] = alignSides(left, right).map(flatten)
  return [...new Set([...shadcn.keys(), ...remixcn.keys()])].map((name) => {
    let { combo, state, part, property } = (shadcn.get(name) ?? remixcn.get(name))!
    let [first, second] = [shadcn, remixcn].map((cells) => cells.get(name)?.value ?? absent)
    return {
      combo,
      place: `${state} · ${part}`,
      property,
      shadcn: first,
      remixcn: second,
      same: sameValue(property, first, second),
    }
  })
}
