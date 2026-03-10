import { getModelById, resolveModelEndpoint } from "./modelRegistry";

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function localStressModel(features, label = "Local Baseline Model") {
  // Fallback scoring keeps the dashboard usable before backend model deployment.
  const postureRisk = clamp(100 - Number(features.postureScore), 0, 100) * 0.26;
  const voiceRisk = Number(features.voiceStress) * 0.22;
  const fatigueRisk = Number(features.fatigueLevel) * 0.2;
  const sleepRisk = clamp(8 - Number(features.sleepHours), 0, 8) * 7.5;
  const heartRateRisk = clamp(Number(features.heartRate) - 60, 0, 50) * 0.64;

  const riskScore = clamp(
    postureRisk + voiceRisk + fatigueRisk + sleepRisk + heartRateRisk,
    0,
    100,
  );

  const stressProbability = riskScore / 100;
  const confidence = clamp(0.74 + Math.abs(stressProbability - 0.5) * 0.3, 0.74, 0.96);

  return {
    modelName: label,
    stressProbability,
    confidence,
    level: stressProbability >= 0.67 ? "High" : stressProbability >= 0.4 ? "Moderate" : "Low",
    riskScore,
  };
}

function normalizePredictionResponse(responseData, features, fallbackModelName) {
  const scoreCandidate =
    responseData?.stressProbability ??
    responseData?.probability ??
    responseData?.riskProbability ??
    responseData?.risk_score ??
    responseData?.stress_score;

  if (typeof scoreCandidate === "number") {
    const stressProbability = scoreCandidate > 1 ? clamp(scoreCandidate / 100, 0, 1) : clamp(scoreCandidate, 0, 1);
    const confidence = clamp(responseData.confidence ?? responseData.modelConfidence ?? 0.82, 0, 1);
    return {
      modelName: responseData.modelName || responseData.model || fallbackModelName,
      stressProbability,
      confidence,
      level:
        responseData.level ||
        responseData.stressLevel ||
        (stressProbability >= 0.67 ? "High" : stressProbability >= 0.4 ? "Moderate" : "Low"),
      riskScore: Math.round(stressProbability * 100),
    };
  }

  return localStressModel(features, `${fallbackModelName} (Fallback)`);
}

export async function predictStress(features, modelId = "remote-default") {
  const selectedModel = getModelById(modelId);

  if (selectedModel.type === "local") {
    return localStressModel(features, selectedModel.name);
  }

  const endpoint = resolveModelEndpoint(selectedModel);

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        modelId: selectedModel.id,
        features,
      }),
    });

    if (!response.ok) {
      throw new Error(`Model endpoint returned ${response.status}`);
    }

    const responseData = await response.json();
    return normalizePredictionResponse(responseData, features, selectedModel.name);
  } catch {
    return localStressModel(features, `${selectedModel.name} (Offline Fallback)`);
  }
}
