"use client";

import { attacks } from "@/lib/attacks";
import dynamic from 'next/dynamic';
import { Skeleton } from "@/components/ui/skeleton";

const MapContainer = dynamic(() => import('@/components/dashboard/map-container'), {
  ssr: false,
  loading: () => <Skeleton className="h-[calc(100vh-10rem)] w-full rounded-lg" />,
});

export default function DashboardClientPage({ apiKey }: { apiKey: string | undefined }) {
  return <MapContainer attacks={attacks} apiKey={apiKey} />;
}
