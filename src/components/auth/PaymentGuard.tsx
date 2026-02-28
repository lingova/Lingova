"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Lock, CreditCard } from "lucide-react";
import { motion } from "framer-motion";

export default function PaymentGuard({ children }: { children: React.ReactNode }) {
    const { user, userData, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && !user) {
            router.push("/login");
        }
    }, [user, loading, router]);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    if (!user) {
        return null;
    }

    if (userData && userData.paymentStatus !== 'paid') {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden p-8 text-center border border-gray-100"
                >
                    <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Lock className="w-8 h-8 text-amber-500" />
                    </div>

                    <h2 className="text-2xl font-bold text-gray-900 mb-3">
                        Payment Required
                    </h2>

                    <p className="text-gray-500 mb-8 leading-relaxed">
                        Please complete your payment to access your classes. Your account will be activated immediately after payment confirmation.
                    </p>

                    <div className="space-y-4">
                        <Button
                            onClick={() => router.push('/payment')}
                            className="w-full h-14 bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-primary-400 text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all flex justify-center items-center gap-2"
                        >
                            <CreditCard className="w-5 h-5" />
                            Go to Payment
                        </Button>
                        <Button
                            variant="outline"
                            onClick={() => router.push('/')}
                            className="w-full text-gray-500 hover:text-gray-700"
                        >
                            Return to Home
                        </Button>
                    </div>
                </motion.div>
            </div>
        );
    }

    return <>{children}</>;
}
