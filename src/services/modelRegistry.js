export const modelRegistry = [
  {
    id: "remote-default",
    name: "Remote API (Primary)",
    type: "remote",
    endpointEnv: "VITE_ML_API_URL",
    fallbackEndpoint: "/api/ml/predict",
  },
  {
    id: "baseline-local",
    name: "Local Baseline",
    type: "local",
  },
];

export function getModelById(modelId) {
  return modelRegistry.find((model) => model.id === modelId) || modelRegistry[0];
}

export function resolveModelEndpoint(model) {
  if (model.endpoint) {
    return model.endpoint;
  }

  if (model.endpointEnv && import.meta.env?.[model.endpointEnv]) {
    return import.meta.env[model.endpointEnv];
  }

  if (import.meta.env?.VITE_ML_API_URL) {
    return import.meta.env.VITE_ML_API_URL;
  }

  return model.fallbackEndpoint || "/api/ml/predict";
}
