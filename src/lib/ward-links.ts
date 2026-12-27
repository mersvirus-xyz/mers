/** Steps that cut the three links in the ward diagram. */
export type WardSteps = { room: boolean; gear: boolean; hands: boolean };
export const NO_STEPS: WardSteps = { room: false, gear: false, hands: false };
/** Which links of the drawn chain are still open. */
export function wardLinks({ room, gear, hands }: WardSteps) {
  const neighbour = !room;
  const nurse = !gear;
  return { neighbour, nurse, next: nurse && !hands };
}
