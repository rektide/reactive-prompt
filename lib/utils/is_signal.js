/**
 * Best-effort runtime check for Preact signals.
 *
 * @param {unknown} obj Value to inspect.
 * @returns {boolean} True when the value appears to be a Preact signal.
 */
function isSignal(obj) {
  return (
    obj != undefined &&
    typeof obj != "string" &&
    "brand" in obj &&
    typeof obj.brand === "symbol" &&
    Symbol.keyFor(obj.brand) === "preact-signals"
  );
}

export { isSignal };
