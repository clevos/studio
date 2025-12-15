"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { getRiskPrediction } from "@/app/actions";
import { riskAssessmentSchema } from "@/lib/schemas";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Bot, Loader2, Siren } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type RiskPrediction = {
  riskLevel: string;
};

export default function RiskAssessmentTool() {
  const [prediction, setPrediction] = useState<RiskPrediction | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof riskAssessmentSchema>>({
    resolver: zodResolver(riskAssessmentSchema),
    defaultValues: {
      location: "New Smyrna Beach, FL",
      timeOfYear: "Summer",
      waterTemperature: "82",
      recentAttacks: "1",
    },
  });

  async function onSubmit(values: z.infer<typeof riskAssessmentSchema>) {
    setIsLoading(true);
    setPrediction(null);
    const result = await getRiskPrediction(values);
    setIsLoading(false);

    if (result.success && result.data) {
      setPrediction(result.data);
    } else {
      toast({
        variant: "destructive",
        title: "Error",
        description: result.error,
      });
    }
  }

  return (
    <div className="px-4 space-y-6">
        <div className="flex items-center gap-2">
            <Bot className="h-6 w-6 text-primary" />
            <h2 className="text-lg font-semibold">Risk Assessment</h2>
        </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="location"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Location</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Miami Beach, FL" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="timeOfYear"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Time of Year</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select season" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="Spring">Spring</SelectItem>
                    <SelectItem value="Summer">Summer</SelectItem>
                    <SelectItem value="Fall">Fall</SelectItem>
                    <SelectItem value="Winter">Winter</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="waterTemperature"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Water Temperature (°F)</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="e.g., 75" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="recentAttacks"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Recent Attacks</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select number" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="none">None</SelectItem>
                    <SelectItem value="1">1</SelectItem>
                    <SelectItem value="2">2</SelectItem>
                    <SelectItem value="3+">3+</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Siren className="mr-2 h-4 w-4" />}
            Assess Risk
          </Button>
        </form>
      </Form>
      
      {prediction && (
        <Alert>
          <Siren className="h-4 w-4" />
          <AlertTitle>Risk Prediction</AlertTitle>
          <AlertDescription>{prediction.riskLevel}</AlertDescription>
        </Alert>
      )}
    </div>
  );
}
