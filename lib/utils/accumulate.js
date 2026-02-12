import { signal, effect } from "@preact/signals-core";
import { isSignal } from "./is_signal.js";

/**
 * Primitive values that can be interpolated in prompt templates.
 *
 * @typedef {string | number | boolean | bigint | null | undefined} PromptPrimitive
 */

/**
 * Valid interpolation values supported by prompt tagged templates.
 *
 * Promises are intentionally excluded because interpolation is synchronous.
 *
 * @typedef {PromptPrimitive | import("@preact/signals-core").Signal<unknown> | import("../configuration.js").PromptConfiguration} PromptTemplateValue
 */

/**
 * Builds a reactive string from tagged-template parts.
 *
 * Signal values are dereferenced so updates propagate automatically.
 * Instances of `configurationClass` are omitted from the final prompt text.
 *
 * @template C
 * @param {TemplateStringsArray} strings Template literal string chunks.
 * @param {PromptTemplateValue[]} values Template literal interpolation values.
 * @param {new (...args: any[]) => C} configurationClass Provider configuration class.
 * @returns {import("@preact/signals-core").Signal<string | undefined>} Reactive signal containing prompt text.
 */
function accumulate(strings, values, configurationClass) {
  const returnSignal = signal();
  effect(() => {
    const result = [strings[0]];
    for (let valueIdx = 0; valueIdx < values.length; valueIdx++) {
      let value = values[valueIdx];
      if (isSignal(value)) {
        // This dereference sets up the notification dependency
        value = value.value;
      }

      if (value instanceof configurationClass) {
        result.push(strings[valueIdx + 1]);
        continue; // We don't need to add the value to the result
      }

      // TODO: if value is a promise we need to work out how to resolve it as we add it.
      result.push(value, strings[valueIdx + 1]);
    }

    returnSignal.value = result.join("");
  });

  return returnSignal;
}

export { accumulate };
