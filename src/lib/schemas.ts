import { z } from "zod";

export const riskAssessmentSchema = z.object({
  location: z.string().min(3, "Location is required."),
  timeOfYear: z.string(),
  waterTemperature: z.string().min(1, "Temperature is required."),
  recentAttacks: z.string(),
});
