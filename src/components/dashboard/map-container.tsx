"use client";

import { useState } from "react";
import {
  APIProvider,
  Map,
  AdvancedMarker,
  Pin,
  InfoWindow,
} from "@vis.gl/react-google-maps";
import { attacks, type SharkAttack } from "@/lib/attacks";
import AttackInfoWindow from "./attack-info-window";
import { SharkFinIcon } from "../icons/shark-fin-icon";

const MAP_ID = "FINTRACKER_MAP";

export default function MapContainer({
  attacks,
  apiKey,
}: {
  attacks: SharkAttack[];
  apiKey: string | undefined;
}) {
  const [selectedAttackId, setSelectedAttackId] = useState<string | null>(null);

  if (!apiKey) {
    return (
      <div className="flex h-[calc(100vh-10rem)] w-full items-center justify-center rounded-lg border border-dashed bg-card">
        <div className="text-center">
          <p className="font-medium">Google Maps API Key is missing.</p>
          <p className="text-sm text-muted-foreground">
            Please add NEXT_PUBLIC_GOOGLE_MAPS_API_KEY to your .env.local file.
          </p>
        </div>
      </div>
    );
  }

  const position = { lat: 39.8283, lng: -98.5795 };

  return (
    <div className="h-[calc(100vh-10rem)] w-full overflow-hidden rounded-lg shadow-md border">
        <APIProvider apiKey={apiKey}>
            <Map
                defaultCenter={position}
                defaultZoom={4}
                gestureHandling={"greedy"}
                disableDefaultUI={true}
                mapId={MAP_ID}
            >
                {attacks.map((attack) => (
                    <AdvancedMarker
                        key={attack.id}
                        position={attack.coordinates}
                        onClick={() => setSelectedAttackId(attack.id)}
                    >
                        <button className="focus:outline-none" aria-label={`View attack at ${attack.location}`}>
                            <SharkFinIcon className="h-8 w-8 text-primary/70 hover:text-primary transition-colors hover:scale-110" />
                        </button>
                    </AdvancedMarker>
                ))}

                {selectedAttackId && (
                    <InfoWindow
                        position={attacks.find(a => a.id === selectedAttackId)?.coordinates}
                        onCloseClick={() => setSelectedAttackId(null)}
                        minWidth={250}
                    >
                       <AttackInfoWindow attack={attacks.find(a => a.id === selectedAttackId)!} />
                    </InfoWindow>
                )}
            </Map>
        </APIProvider>
    </div>
  );
}
