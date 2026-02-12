"use client"

import { useAuth } from "@/components/auth-provider"
import { AuthScreen } from "@/components/auth-screen"
import { Dashboard } from "@/components/dashboard"
import { OnboardingFlow } from "@/components/onboarding-flow"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { useState } from "react"

export default function HomePage() {
  const { user, isLoading } = useAuth()
  const [showOnboarding, setShowOnboarding] = useState(false)

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    )
  }

  if (!user) {
    return <AuthScreen />
  }

  const needsOnboarding = !user.education || !user.skills?.length || !user.interests?.length

  if (needsOnboarding || showOnboarding) {
    return <OnboardingFlow onComplete={() => setShowOnboarding(false)} />
  }

  return <Dashboard />
}
