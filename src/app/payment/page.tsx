"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";
import { Check, ShieldCheck, MessageCircle, CreditCard, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import AuthGuard from "@/components/auth/AuthGuard";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const packageDetails: Record<string, { title: string, price: number, period: string, classes: string, duration: string }> = {
    'starter': { title: 'Starter Plan', price: 0, period: 'forever', classes: 'Basic Access', duration: 'Unlimited' },
    'basic': { title: 'Basic Plan', price: 49, period: '/month', classes: '4 Live Classes', duration: '1 Month' },
    'pro': { title: 'Pro Plan', price: 89, period: '/month', classes: '8 Live Classes', duration: '1 Month' },
    'premium': { title: 'Premium Plan', price: 149, period: '/month', classes: 'Unlimited Live Classes', duration: '1 Month' },
    'custom-3m-2s': { title: 'Custom Package', price: 900, period: '/total', classes: '2 Sessions/week', duration: '3 Months' },
};

function PaymentContent() {
    const searchParams = useSearchParams();
    const packageId = searchParams.get('package') || 'pro';
    const { userData } = useAuth();

    const details = packageDetails[packageId] || packageDetails['pro'];

    const handleWhatsAppPayment = () => {
        const message = `Hello Lingova! 👋
        
I would like to complete my payment and activate my account.

*Order Details:*
- Package: ${details.title}
- Price: $${details.price} (${details.price * 10} MAD)
- Name: ${userData?.displayName || 'Not Provided'}
- Email: ${userData?.email || 'Not Provided'}

Please let me know the payment instructions. Thank you!`;

        const encodedMessage = encodeURIComponent(message);
        // Replace with actual business WhatsApp number
        const whatsappNumber = "212600000000";
        window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
    };

    return (
        <AuthGuard>
            <div className="min-h-screen bg-gray-50/50 flex flex-col font-sans">
                <Navbar />

                <main className="flex-1 container-custom py-12 lg:py-24 mt-20">
                    <div className="max-w-5xl mx-auto">

                        <div className="text-center mb-12">
                            <h1 className="text-3xl lg:text-4xl font-display font-bold text-gray-900 mb-4">Complete Your Payment</h1>
                            <p className="text-gray-500 text-lg">Choose a payment method to activate your account and start learning.</p>
                        </div>

                        <div className="grid lg:grid-cols-12 gap-8 items-start">

                            {/* LEFT COLUMN: Payment Methods */}
                            <div className="lg:col-span-7 space-y-6">

                                <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
                                    <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-primary-600">
                                            1
                                        </div>
                                        Choose Payment Method
                                    </h3>

                                    <div className="space-y-4">

                                        {/* Option 1: Online Payment */}
                                        <div className="border-2 border-gray-100 rounded-2xl p-6 relative overflow-hidden group hover:border-gray-200 transition-all">
                                            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-4">
                                                <div>
                                                    <h4 className="font-bold text-lg text-gray-900 flex items-center gap-2">
                                                        <CreditCard className="w-5 h-5 text-gray-400" />
                                                        Online Payment
                                                        <span className="bg-gray-100 text-gray-500 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Coming Soon</span>
                                                    </h4>
                                                    <p className="text-sm text-gray-500 mt-1">Secure credit card processing via Paddle.</p>
                                                </div>
                                            </div>
                                            <Button
                                                variant="outline"
                                                disabled
                                                className="w-full h-12 rounded-xl text-gray-400 border-gray-200 bg-gray-50 font-semibold cursor-not-allowed"
                                            >
                                                Pay with Card (Coming Soon)
                                            </Button>
                                        </div>

                                        {/* Option 2: WhatsApp */}
                                        <div className="border-2 border-emerald-500 bg-emerald-50/30 rounded-2xl p-6 relative overflow-hidden transition-all shadow-md">
                                            <div className="absolute top-0 right-0 bg-emerald-500 text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg uppercase tracking-wider">
                                                Recommended
                                            </div>

                                            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-5">
                                                <div>
                                                    <h4 className="font-bold text-lg text-gray-900 flex items-center gap-2">
                                                        <MessageCircle className="w-5 h-5 text-emerald-500" />
                                                        WhatsApp Transfer
                                                    </h4>
                                                    <p className="text-sm text-gray-600 mt-1">Pay manually by contacting us directly on WhatsApp.</p>
                                                </div>
                                            </div>

                                            <Button
                                                onClick={handleWhatsAppPayment}
                                                className="w-full h-12 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-bold shadow-lg shadow-emerald-500/30 hover:shadow-xl transition-all flex items-center justify-center gap-2"
                                            >
                                                Pay via WhatsApp
                                                <ArrowRight className="w-4 h-4" />
                                            </Button>
                                        </div>

                                    </div>
                                </div>

                                {/* Info Box */}
                                <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100 flex gap-4">
                                    <ShieldCheck className="w-6 h-6 text-primary-600 shrink-0 mt-0.5" />
                                    <div>
                                        <h4 className="font-bold text-primary-900 mb-1">Secure & Manual Activation</h4>
                                        <p className="text-sm text-primary-700 leading-relaxed">
                                            Once you complete the transfer via WhatsApp, our team will verify the payment and instantly activate your account granting full access to the dashboard and live classes.
                                        </p>
                                    </div>
                                </div>

                            </div>

                            {/* RIGHT COLUMN: Order Summary Card */}
                            <div className="lg:col-span-5 sticky top-24">
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bg-primary-900 text-white rounded-3xl p-8 shadow-2xl relative overflow-hidden border border-primary-800"
                                >
                                    {/* Decor */}
                                    <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary-500/30 rounded-full blur-3xl"></div>
                                    <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-accent/20 rounded-full blur-3xl"></div>

                                    <div className="relative z-10">
                                        <h3 className="text-lg font-medium text-white/80 mb-6 border-b border-primary-800 pb-4">Order Summary</h3>

                                        <div className="mb-8">
                                            <p className="text-sm text-white/60 mb-1">Selected Plan</p>
                                            <h4 className="text-2xl font-bold text-white mb-2">{details.title}</h4>

                                            <div className="flex items-baseline gap-2 mt-4">
                                                <span className="text-5xl font-display font-bold text-white">${details.price}</span>
                                                <span className="text-white/60 font-medium">{details.period}</span>
                                            </div>
                                            <div className="mt-1">
                                                <span className="text-teal-400 font-medium">({details.price * 10} MAD)</span>
                                            </div>
                                        </div>

                                        <div className="space-y-4 mb-8">
                                            <div className="flex items-center justify-between text-sm">
                                                <span className="text-white/70">Account Setup</span>
                                                <span className="text-white font-medium">Included</span>
                                            </div>
                                            <div className="flex items-center justify-between text-sm">
                                                <span className="text-white/70">Classes</span>
                                                <span className="text-white font-medium">{details.classes}</span>
                                            </div>
                                            <div className="flex items-center justify-between text-sm pb-4 border-b border-primary-800">
                                                <span className="text-white/70">Duration</span>
                                                <span className="text-white font-medium">{details.duration}</span>
                                            </div>
                                            <div className="flex items-center justify-between text-lg font-bold">
                                                <span className="text-white">Total Due</span>
                                                <span className="text-white">${details.price}</span>
                                            </div>
                                        </div>

                                        <div className="bg-primary-800/50 rounded-xl p-4 flex items-start gap-3">
                                            <Check className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                                            <p className="text-xs text-white/80 leading-relaxed">
                                                You selected: <span className="font-bold text-white">{details.title} – ${details.price}{details.period}</span>. Please reference this when contacting us on WhatsApp.
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            </div>

                        </div>
                    </div>
                </main>

                <Footer />
            </div>
        </AuthGuard>
    );
}

export default function PaymentPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
                <div className="w-8 h-8 rounded-full border-4 border-primary-500 border-t-transparent animate-spin" />
            </div>
        }>
            <PaymentContent />
        </Suspense>
    )
}
