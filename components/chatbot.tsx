"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/components/auth-provider"
import { useLanguage } from "@/components/language-provider"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { MessageCircle, X, Send, Bot, User, HelpCircle, FileText, Settings, Minimize2, Maximize2 } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useIsMobile } from "@/hooks/use-mobile"

interface Message {
  id: string
  type: "user" | "bot"
  content: string
  timestamp: Date
  suggestions?: string[]
}

const quickHelp = [
  "How do I find internships that match my skills?",
  "What should I include in my profile?",
  "How does the AI recommendation work?",
  "How to apply for internships?",
  "What if I don't have experience?",
  "How to improve my match score?",
]

const contextualResponses = {
  skills: {
    keywords: ["skill", "skills", "match", "matching", "profile", "abilities"],
    response:
      "Great question! Your skills are crucial for finding the right internships. The AI analyzes your skills and matches them with internship requirements. To improve your matches:\\n\\n1. Add all relevant skills in your profile\\n2. Include both technical and soft skills\\n3. Update your skills as you learn new ones\\n4. Look for internships that match 60%+ of your skills\\n\\nWould you like help updating your skills profile?",
  },
  experience: {
    keywords: ["experience", "beginner", "fresher", "no experience", "first time"],
    response:
      "Don't worry about having no experience! Many internships are designed for beginners. Here's how to stand out:\\n\\n1. Focus on 'Beginner Friendly' internships\\n2. Highlight any projects, volunteer work, or coursework\\n3. Emphasize your willingness to learn\\n4. Look for companies that provide training\\n5. Consider remote internships for more opportunities\\n\\nRemember, everyone starts somewhere! Your enthusiasm and potential matter more than experience.",
  },
  application: {
    keywords: ["apply", "application", "how to apply", "submit", "process"],
    response:
      "Applying for internships is easy! Here's the process:\\n\\n1. Click 'Apply Now' on any internship card\\n2. Your profile information is automatically included\\n3. Some companies may ask for additional documents\\n4. Track your applications in the 'History' tab\\n5. You'll get notifications about status updates\\n\\nTip: Apply to multiple internships to increase your chances. Quality applications to relevant positions work best!",
  },
  recommendations: {
    keywords: ["recommendation", "ai", "algorithm", "match score", "suggestions"],
    response:
      "Our AI recommendation system is designed to help you find the perfect internships! Here's how it works:\\n\\n• Skills Matching (40%): Compares your skills with job requirements\\n• Domain Interest (30%): Matches your interests with internship domains\\n• Location Preference (20%): Considers your location and remote work options\\n• Experience Level (10%): Matches appropriate difficulty levels\\n\\nInternships with 60%+ match scores are highly recommended for you!",
  },
  profile: {
    keywords: ["profile", "update", "complete", "information", "details"],
    response:
      "A complete profile is key to getting better recommendations! Make sure you have:\\n\\n✓ Educational background\\n✓ Skills (both technical and soft skills)\\n✓ Domain interests (up to 5)\\n✓ Location preferences\\n✓ Any relevant experience or projects\\n\\nYou can update your profile anytime from the 'Profile' tab. The more complete your profile, the better your recommendations!",
  },
}

interface ChatBotProps {
  forceOpen?: boolean
}

export function ChatBot({ forceOpen = false }: ChatBotProps) {
  const [isOpen, setIsOpen] = useState(forceOpen)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const { user } = useAuth()
  const { t } = useLanguage()
  const isMobile = useIsMobile()

  useEffect(() => {
    if (forceOpen) {
      setIsOpen(true)
    }
  }, [forceOpen])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const greeting: Message = {
        id: "1",
        type: "bot",
        content: `Hi ${user?.name || "there"}! ${t("chatbot.greeting")}`,
        timestamp: new Date(),
        suggestions: quickHelp.slice(0, 3),
      }
      setMessages([greeting])
    }
  }, [isOpen, user?.name, t])

  const generateResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase()

    for (const [key, context] of Object.entries(contextualResponses)) {
      if (context.keywords.some((keyword) => lowerMessage.includes(keyword))) {
        return context.response
      }
    }

    if (lowerMessage.includes("hello") || lowerMessage.includes("hi")) {
      return `Hello ${user?.name || "there"}! I'm here to help you with your internship search. What would you like to know?`
    }

    if (lowerMessage.includes("thank")) {
      return "You're welcome! I'm always here to help. Is there anything else you'd like to know about finding internships?"
    }

    if (lowerMessage.includes("help")) {
      return "I can help you with:\\n\\n• Finding the right internships\\n• Understanding match scores\\n• Completing your profile\\n• Application process\\n• Tips for beginners\\n\\nWhat specific area would you like help with?"
    }

    return "That's a great question! While I may not have a specific answer for that, I can help you with:\\n\\n• Finding internships that match your profile\\n• Understanding how our AI recommendations work\\n• Tips for improving your applications\\n• Guidance on building your skills\\n\\nIs there something specific about internships you'd like to know?"
  }

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputValue,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 1000))

    const botResponse: Message = {
      id: (Date.now() + 1).toString(),
      type: "bot",
      content: generateResponse(inputValue),
      timestamp: new Date(),
      suggestions: Math.random() > 0.5 ? quickHelp.slice(0, 2) : undefined,
    }

    setMessages((prev) => [...prev, botResponse])
    setIsTyping(false)
  }

  const handleSuggestionClick = (suggestion: string) => {
    setInputValue(suggestion)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 z-50"
        size="lg"
      >
        <MessageCircle className="w-6 h-6" />
      </Button>
    )
  }

  return (
    <Card
      className={`fixed shadow-2xl border-0 z-50 transition-all duration-200 ${
        isMinimized ? "h-16" : isMobile ? "h-[calc(100vh-2rem)] max-h-[calc(100vh-2rem)]" : "h-[500px]"
      } ${isMobile ? "inset-x-4 bottom-4 top-4" : "bottom-6 right-6 w-96"}`}
    >
      <CardHeader className="p-4 bg-primary text-primary-foreground rounded-t-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary-foreground/20 rounded-full flex items-center justify-center">
              <Bot className="w-4 h-4" />
            </div>
            <div>
              <CardTitle className="text-sm font-semibold">{t("chatbot.assistant")}</CardTitle>
              <p className="text-xs text-primary-foreground/80">{t("chatbot.help.description")}</p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMinimized(!isMinimized)}
              className="w-8 h-8 p-0 text-primary-foreground hover:bg-primary-foreground/20"
            >
              {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 p-0 text-primary-foreground hover:bg-primary-foreground/20"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardHeader>

      {!isMinimized && (
        <CardContent
          className={`p-0 flex flex-col ${isMobile ? "h-[calc(100vh-8rem)] max-h-[calc(100vh-8rem)]" : "h-[calc(500px-80px)]"}`}
        >
          <ScrollArea className="flex-1 p-4 min-h-0">
            <div className="space-y-4">
              {messages.map((message) => (
                <div key={message.id} className={`flex gap-3 ${message.type === "user" ? "justify-end" : ""}`}>
                  {message.type === "bot" && (
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center shrink-0 mt-1">
                      <Bot className="w-4 h-4 text-primary" />
                    </div>
                  )}
                  <div className={`max-w-[80%] ${message.type === "user" ? "order-first" : ""}`}>
                    <div
                      className={`p-3 rounded-lg text-sm leading-relaxed ${
                        message.type === "user"
                          ? "bg-primary text-primary-foreground ml-auto"
                          : "bg-muted text-foreground"
                      }`}
                    >
                      {message.content.split("\\n").map((line, index) => (
                        <div key={index}>{line}</div>
                      ))}
                    </div>
                    {message.suggestions && (
                      <div className={`mt-2 ${isMobile ? "space-y-1" : "space-y-1"}`}>
                        {message.suggestions.map((suggestion, index) => (
                          <Button
                            key={index}
                            variant="outline"
                            size="sm"
                            onClick={() => handleSuggestionClick(suggestion)}
                            className={`text-xs h-auto p-2 bg-transparent hover:bg-muted ${
                              isMobile
                                ? "w-full text-left justify-start whitespace-normal break-words"
                                : "whitespace-normal break-words max-w-full"
                            }`}
                          >
                            <span className="text-left leading-relaxed">{suggestion}</span>
                          </Button>
                        ))}
                      </div>
                    )}
                  </div>
                  {message.type === "user" && (
                    <div className="w-8 h-8 bg-secondary/10 rounded-full flex items-center justify-center shrink-0 mt-1">
                      <User className="w-4 h-4 text-secondary" />
                    </div>
                  )}
                </div>
              ))}
              {isTyping && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4 text-primary" />
                  </div>
                  <div className="bg-muted p-3 rounded-lg">
                    <LoadingSpinner size="sm" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>

          <div className={`p-4 border-t bg-muted/30 shrink-0 ${isMobile ? "pb-6" : ""}`}>
            <div className={`mb-4 ${isMobile ? "flex flex-col gap-2" : "flex gap-2 flex-wrap"}`}>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleSuggestionClick("How do I find internships that match my skills?")}
                className={`gap-1 text-xs bg-transparent h-auto py-2 ${isMobile ? "w-full justify-start whitespace-normal break-words" : "whitespace-normal break-words"}`}
              >
                <HelpCircle className="w-3 h-3 shrink-0" />
                <span className="text-left leading-relaxed">{t("chatbot.quick.skills")}</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleSuggestionClick("How to apply for internships?")}
                className={`gap-1 text-xs bg-transparent h-auto py-2 ${isMobile ? "w-full justify-start whitespace-normal break-words" : "whitespace-normal break-words"}`}
              >
                <FileText className="w-3 h-3 shrink-0" />
                <span className="text-left leading-relaxed">{t("chatbot.quick.apply")}</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleSuggestionClick("What should I include in my profile?")}
                className={`gap-1 text-xs bg-transparent h-auto py-2 ${isMobile ? "w-full justify-start whitespace-normal break-words" : "whitespace-normal break-words"}`}
              >
                <Settings className="w-3 h-3 shrink-0" />
                <span className="text-left leading-relaxed">{t("chatbot.quick.profile")}</span>
              </Button>
            </div>

            <div className={`flex gap-2 ${isMobile ? "items-end mb-2" : ""}`}>
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={t("chatbot.placeholder")}
                className={`text-sm ${isMobile ? "min-h-[48px]" : ""}`}
                disabled={isTyping}
              />
              <Button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isTyping}
                size="sm"
                className={isMobile ? "min-h-[48px] min-w-[48px] shrink-0" : ""}
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      )}
    </Card>
  )
}
