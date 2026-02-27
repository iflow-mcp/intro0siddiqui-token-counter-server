declare module 'mistral-tokenizer-js' {
  export default class MistralTokenizer {
    encode(text: string): number[];
    decode(tokens: number[]): string;
  }
}