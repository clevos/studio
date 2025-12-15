import DashboardClientPage from "@/components/dashboard/dashboard-client-page";

export default function DashboardPage() {
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
    
    return (
        <div className="w-full h-full">
            <DashboardClientPage apiKey={apiKey} />
        </div>
    );
}
