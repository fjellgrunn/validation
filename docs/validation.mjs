import { validateComKey } from "@fjell/validation";
import { createCoordinate } from "@fjell/core";

const coordinate = createCoordinate(["entry", "statement", "account"]);
const loc = [{ kt: "statement", lk: 3 }, { kt: "account", lk: "A" }];
const key = { kt: "entry", pk: 0, loc };
validateComKey(key, coordinate, "get");
console.log("accepted");
try {
  validateComKey({ ...key, loc: [...loc].reverse() }, coordinate, "get");
} catch (error) {
  if (!/order|expected/i.test(error.message)) throw error;
  console.log("rejected");
}
