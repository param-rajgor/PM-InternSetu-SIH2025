"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useLanguage } from "@/components/language-provider"
import { MessageCircle, X, Bot } from "lucide-react"

interface ChatbotPopupProps {
  onStartChat: () => void
}

export function ChatbotPopup({ onStartChat }: ChatbotPopupProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [isDismissed, setIsDismissed] = useState(false)
  const { t } = useLanguage()

  useEffect(() => {
    // Check if user has dismissed the popup before
    const dismissed = localStorage.getItem("pm-internship-chatbot-popup-dismissed")
    if (dismissed === "true") {
      setIsDismissed(true)
      return
    }

    // Show popup after 3 seconds
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  const handleStartChat = () => {
    setIsVisible(false)
    onStartChat()
  }

  const handleDismiss = () => {
    setIsVisible(false)
  }

  const handleDontShowAgain = () => {
    setIsVisible(false)
    setIsDismissed(true)
    localStorage.setItem("pm-internship-chatbot-popup-dismissed", "true")
  }

  if (isDismissed || !isVisible) {
    return null
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-2xl border-0 animate-in fade-in-0 zoom-in-95 duration-300">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <Bot className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <CardTitle className="text-lg font-semibold">{t("chatbot.popup.title")}</CardTitle>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={handleDismiss} className="w-8 h-8 p-0 hover:bg-muted">
              <X className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <CardDescription className="text-base leading-relaxed">{t("chatbot.popup.message")}</CardDescription>
          <div className="flex flex-col gap-2">
            <Button onClick={handleStartChat} className="w-full gap-2">
              <MessageCircle className="w-4 h-4" />
              {t("chatbot.popup.yes")}
            </Button>
            <div className="flex flex-col sm:flex-row gap-2">
              <Button variant="outline" onClick={handleDismiss} className="flex-1 bg-transparent">
                {t("chatbot.popup.no")}
              </Button>
              <Button
                variant="ghost"
                onClick={handleDontShowAgain}
                className="flex-1 text-muted-foreground text-xs sm:text-sm whitespace-normal h-auto py-2 px-3"
              >
                {t("chatbot.popup.dont.show")}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
