import Anthropic from "@anthropic-ai/sdk";

export type MetaResult = {
  title: string;
  description: string;
};

export function getAnthropicClient() {
  return new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
  });
}