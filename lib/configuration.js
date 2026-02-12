/**
 * Shared base class for provider-specific prompt configuration objects.
 */
export class PromptConfiguration {
  debug = false;
  type = Symbol("prompt-configuration");

  /**
   * @param {object} [options]
   * @param {boolean} [options.debug=false] Enables provider debug logging.
   */
  constructor({ debug }) {
    this.debug = debug;
  }

  get debug() {
    return this.debug;
  }

  set debug(value) {
    this.debug = value;
  }

  get type() {
    return this.type;
  }
}

/**
 * Checks whether a value is a prompt configuration object.
 *
 * @param {unknown} configuration Value to check.
 * @returns {configuration is PromptConfiguration} True when the value is recognized as a configuration.
 */
export const isConfiguration = (configuration) => {
  return (
    configuration instanceof PromptConfiguration ||
    (configuration.type != undefined &&
      typeof configuration.type === "symbol" &&
      Symbol.keyFor(configuration.type) === "prompt-configuration")
  );
};
