"use server";

import {
  predictAttackRisk,
  type PredictAttackRiskInput,
} from "@/ai/flows/predict-attack-risk";
import {
  summarizeAttackInformation,
  type SummarizeAttackInformationInput,
} from "@/ai/flows/summarize-attack-information";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

export const riskAssessmentSchema = z.object({
  location: z.string().min(3, "Location is required."),
  timeOfYear: z.string(),
  waterTemperature: z.string().min(1, "Temperature is required."),
  recentAttacks: z.string(),
});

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
