"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Button } from "@/components/ui/Button";
import { Download, Share2, Award } from "lucide-react";

interface CertificateCardProps {
    certificate: {
        id: string;
        title: string;
        date: string;
        grade: string;
        image?: string;
    };
}

export default function CertificateCard({ certificate }: CertificateCardProps) {
    const { t } = useLanguage();

    return (
        <div className="group bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 relative overflow-hidden">
            {/* Decorative Background */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-50 rounded-bl-full -mr-10 -mt-10 opacity-50 group-hover:scale-110 transition-transform duration-500" />

            <div className="relative z-10 flex flex-col h-full">
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600 mb-4 shadow-sm">
                    <Award className="w-6 h-6" />
                </div>

                <div className="flex-grow">
                    <h3 className="font-display font-bold text-lg text-primary-900 mb-1">
                        {certificate.title}
                    </h3>
                    <p className="text-sm text-gray-500 mb-3">Earned on {certificate.date}</p>

                    <div className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-green-50 text-green-700 text-xs font-bold border border-green-100 mb-4">
                        Grade: {certificate.grade}
                    </div>
                </div>

                <div className="flex gap-2 mt-2">
                    <Button
                        size="sm"
                        variant="outline"
                        fullWidth
                        leftIcon={<Download className="w-3.5 h-3.5" />}
                        className="text-gray-600 hover:text-primary-600"
                    >
                        PDF
                    </Button>
                    <Button
                        size="sm"
                        variant="outline"
                        fullWidth
                        leftIcon={<Share2 className="w-3.5 h-3.5" />}
                        className="text-gray-600 hover:text-blue-600 hover:bg-blue-50 hover:border-blue-100"
                    >
                        Share
                    </Button>
                </div>
            </div>
        </div>
    );
}
