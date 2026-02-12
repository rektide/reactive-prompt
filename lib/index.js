import { PromptConfiguration, isConfiguration } from "./configuration.js";
import { prompt as chromePrompt, ChromePromptConfiguration } from "./chrome.js";
import { prompt as geminiPrompt, GeminiPromptConfiguration } from "./gemini.js";
import { prompt as openAIPrompt, OpenAIPromptConfiguration } from "./openai.js";
import { prompt as ollamaPrompt, OllamaPromptConfiguration } from "./ollama.js";
import { prompt as claudePrompt, ClaudePromptConfiguration } from "./claude.js";
import { isSignal } from "./utils/index.js";

/**
 * Shared configuration primitives.
 */
export { PromptConfiguration, isConfiguration };
/**
 * Chrome Prompt API implementation.
 */
export { chromePrompt, ChromePromptConfiguration };
/**
 * Gemini API implementation.
 */
export { geminiPrompt, GeminiPromptConfiguration };
/**
 * OpenAI API implementation.
 */
export { openAIPrompt, OpenAIPromptConfiguration };
/**
 * Ollama API implementation.
 */
export { ollamaPrompt, OllamaPromptConfiguration };
/**
 * Claude API implementation.
 */
export { claudePrompt, ClaudePromptConfiguration };

/**
 * Runtime utility for detecting Preact signal objects.
 */
export { isSignal };
