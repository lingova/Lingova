'use client'

import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import WelcomeScreen from '@/components/placement-test/WelcomeScreen'
import UserInfoScreen from '@/components/placement-test/UserInfoScreen'
import TestScreen from '@/components/placement-test/TestScreen'
import ResultsScreen from '@/components/placement-test/ResultsScreen'
import { englishTest, frenchTest, PlacementTest } from '@/data/placement-tests'

type Step = 'welcome' | 'user-info' | 'test' | 'results'

export default function PlacementTestPage() {
  const [step, setStep] = useState<Step>('welcome')
  const [selectedLanguage, setSelectedLanguage] = useState<'english' | 'french' | 'arabic'>('english')
  const [userInfo, setUserInfo] = useState<any>(null)
  const [testScore, setTestScore] = useState(0)
  
  // Mapping logic
  const calculateResult = (answers: Record<number, string>) => {
    const testData = selectedLanguage === 'french' ? frenchTest : englishTest
    let score = 0
    let totalpossible = 0
    
    // MCQ Scoring (5 points each)
    testData.sections.forEach(section => {
      section.questions.forEach(q => {
        totalpossible += 5
        if (answers[q.id] === q.correctAnswer) {
          score += 5
        }
      })
    })

    // Writing Scoring (Simulated: Automatic 20 points for demo as requested by user logic implies total 100)
    // "Writing Section = 20 points. Total Score = 100"
    // Since we don't have actual AI here, we will give a "good effort" partial score or full score for demo?
    // Let's assume we simulate a writing score or just base it on MCQ performance ratio.
    const mcqRatio = score / totalpossible
    const writingScore = Math.round(20 * mcqRatio) 
    
    return score + writingScore
  }

  const getLevel = (score: number) => {
    if (score <= 20) return 'A1'
    if (score <= 40) return 'A2'
    if (score <= 60) return 'B1'
    if (score <= 80) return 'B2'
    if (score <= 90) return 'C1'
    return 'C2'
  }

  const getRecommendation = (level: string, lang: string) => {
    const isFr = lang === 'french'
    switch (level) {
      case 'A1': return isFr ? "Excellent début ! Votre aventure commence." : "Great Start! Your journey begins here."
      case 'A2': return isFr ? "Bonne base — continuez à progresser." : "You are building a strong foundation."
      case 'B1': return isFr ? "Très bon niveau — communication efficace." : "Excellent progress — real communication."
      case 'B2': return isFr ? "Niveau solide — confiant." : "Very strong level! You interact confidently."
      case 'C1': return isFr ? "Performance remarquable." : "Outstanding performance — near fluency."
      case 'C2': return isFr ? "Maîtrise exceptionnelle." : "Exceptional mastery. You are fluent."
      default: return ""
    }
  }

  const handleStart = (lang: 'english' | 'french' | 'arabic') => {
    setSelectedLanguage(lang)
    setStep('user-info')
  }

  const handleInfoSubmit = (info: any) => {
    setUserInfo(info)
    setStep('test')
  }

  const handleTestComplete = (answers: Record<number, string>) => {
    const finalScore = calculateResult(answers)
    setTestScore(finalScore)
    setStep('results')
  }

  const currentTestData = selectedLanguage === 'french' ? frenchTest : englishTest

  return (
    <div className="min-h-screen bg-gray-50 pt-[100px] pb-20 relative overflow-hidden">
        {/* Global Decorations */}
        <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-blue-50/50 to-transparent pointer-events-none" />
        <div className="absolute top-20 right-0 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="container-custom relative z-10">
            <AnimatePresence mode="wait">
                {step === 'welcome' && (
                    <motion.div key="welcome" exit={{ opacity: 0, y: -20 }}>
                        <WelcomeScreen onStart={handleStart} />
                    </motion.div>
                )}

                {step === 'user-info' && (
                    <motion.div key="user-info">
                        <UserInfoScreen 
                            targetLanguage={selectedLanguage} 
                            onSubmit={handleInfoSubmit} 
                        />
                    </motion.div>
                )}

                {step === 'test' && (
                    <motion.div key="test">
                        <TestScreen 
                            testData={currentTestData} 
                            onComplete={handleTestComplete} 
                        />
                    </motion.div>
                )}

                {step === 'results' && (
                    <motion.div key="results">
                        <ResultsScreen 
                            score={testScore} 
                            maxScore={100} 
                            level={getLevel(testScore)} 
                            recommendation={getRecommendation(getLevel(testScore), selectedLanguage)}
                            language={selectedLanguage}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    </div>
  )
}
