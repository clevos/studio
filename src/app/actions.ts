"use server";

import {
  predictAttackRisk,
  type PredictAttackRiskInput,
} from "@/ai/flows/predict-attack-risk";
import {
  summarizeAttackInformation,
  type SummarizeAttackInformationInput,
} from "@/ai/flows/summarize-attack-information";

export async function getRiskPrediction(input: PredictAttackRiskInput) {
  try {
    // Simulate network latency for a better user experience
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const result = await predictAttackRisk(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to get prediction." };
  }
}

export async function getAttackSummary(input: SummarizeAttackInformationInput) {
  try {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const result = await summarizeAttackInformation(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: "Failed to get summary." };
  }
}
