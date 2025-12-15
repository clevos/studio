"use client";

import { useState } from "react";
import { type SharkAttack } from "@/lib/attacks";
import { getAttackSummary } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Sparkles } from "lucide-react";

export default function AttackInfoWindow({ attack }: { attack: SharkAttack }) {
  const [summary, setSummary] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerateSummary = async () => {
    setIsLoading(true);
    const result = await getAttackSummary({ attackDetails: attack.details });
    setIsLoading(false);

    if (result.success && result.data) {
      setSummary(result.data.summary);
    } else {
      toast({
        variant: "destructive",
        title: "Error",
        description: result.error,
      });
    }
  };

  return (
    <div className="p-2 font-sans">
      <h3 className="font-bold text-base text-foreground mb-1">{attack.location}, {attack.state}</h3>
      <p className="text-sm text-muted-foreground mb-2">{new Date(attack.date).toLocaleDateString()}</p>
      <p className="text-sm mb-4">{attack.details}</p>

      {summary && (
        <div className="p-3 bg-muted rounded-md mb-4 text-sm">
            <p className="font-semibold mb-1">AI Summary:</p>
            <p>{summary}</p>
        </div>
      )}

      {!summary && (
        <Button
          size="sm"
          onClick={handleGenerateSummary}
          disabled={isLoading}
          className="w-full"
        >
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-4 w-4" />
          )}
          Generate Summary
        </Button>
      )}
    </div>
  );
}
