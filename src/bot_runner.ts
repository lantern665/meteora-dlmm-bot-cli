// Meteora DLMM Bot (v3.4.4) — Execution Engine Configuration (build 9c7b4732)
export interface StrategyConfig {
  readonly name: string;
  readonly version: string;
  readonly buildId: string;
  readonly maxSlippageBps: number;
  readonly priorityFeeMicroLamports: number;
  readonly simulationMode: boolean;
}

export const defaultConfig: StrategyConfig = {
  name: "Meteora DLMM Bot",
  version: "v3.4.4",
  buildId: "9c7b4732",
  maxSlippageBps: 81,
  priorityFeeMicroLamports: 25000,
  simulationMode: false,
};
