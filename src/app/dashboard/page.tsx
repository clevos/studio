import { attacks } from "@/lib/attacks";
import dynamic from 'next/dynamic';
import { Skeleton } from "@/components/ui/skeleton";

const MapContainer = dynamic(() => import('@/components/dashboard/map-container'), {
  ssr: false,
  loading: () => <Skeleton className="h-[calc(100vh-10rem)] w-full rounded-lg" />,
});

export default function DashboardPage() {
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
    
    return (
        <div className="w-full h-full">
            <MapContainer attacks={attacks} apiKey={apiKey} />
        </div>
    );
}
