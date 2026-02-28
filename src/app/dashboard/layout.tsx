"use client";

import PaymentGuard from "@/components/auth/PaymentGuard";

import Sidebar from "@/components/dashboard/Sidebar";
import DashboardTopNav from "@/components/dashboard/DashboardTopNav";

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <PaymentGuard>
            <div className="flex h-screen bg-gray-50/50 overflow-hidden">
                <Sidebar />
                <div className="flex-1 flex flex-col h-screen overflow-hidden lg:pl-72 w-full relative">
                    <DashboardTopNav />
                    <main className="flex-1 overflow-y-auto p-6 md:p-8">
                        {children}
                    </main>
                </div>
            </div>
        </PaymentGuard>
    );
}
