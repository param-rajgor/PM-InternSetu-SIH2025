"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/components/auth-provider"
import { useLanguage } from "@/components/language-provider"
import { LanguageSelector } from "@/components/language-selector"
import { InternshipCard } from "@/components/internship-card"
import { ApplicationHistory } from "@/components/application-history"
import { UserProfile } from "@/components/user-profile"
import { InternshipBrowser } from "@/components/internship-browser"
import { ChatBot } from "@/components/chatbot"
import { ChatbotPopup } from "@/components/chatbot-popup"
import {
  Home,
  Search,
  User,
  History,
  LogOut,
  Bell,
  BookmarkIcon,
  TrendingUp,
  MapPin,
  Clock,
  Sparkles,
  Target,
  Award,
  Zap,
  ArrowRight,
  Star,
} from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Mock data for recommended internships
const mockRecommendations = [
  {
    id: "1",
    title: "Software Development Intern",
    company: "Tech Solutions Pvt Ltd",
    location: "Bangalore, Karnataka",
    type: "Full Time",
    duration: "6 months",
    salary: "₹15,000/month",
    description: "Work on web development projects using React and Node.js",
    skills: ["React", "JavaScript", "Node.js"],
    domain: "Technology",
    remote: false,
    matchScore: 95,
    postedDate: "2 days ago",
  },
  {
    id: "2",
    title: "Digital Marketing Intern",
    company: "Creative Agency",
    location: "Mumbai, Maharashtra",
    type: "Part Time",
    duration: "4 months",
    salary: "₹12,000/month",
    description: "Assist in social media campaigns and content creation",
    skills: ["Social Media", "Content Writing", "Analytics"],
    domain: "Marketing",
    remote: true,
    matchScore: 88,
    postedDate: "1 week ago",
  },
  {
    id: "3",
    title: "Data Analysis Intern",
    company: "Analytics Corp",
    location: "Hyderabad, Telangana",
    type: "Full Time",
    duration: "5 months",
    salary: "₹18,000/month",
    description: "Analyze business data and create insights using Python and Excel",
    skills: ["Data Analysis", "Python", "Excel"],
    domain: "Technology",
    remote: false,
    matchScore: 82,
    postedDate: "3 days ago",
  },
]

export function Dashboard() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [showChatbotPopup, setShowChatbotPopup] = useState(true)
  const [forceChatbotOpen, setForceChatbotOpen] = useState(false)
  const { user, logout } = useAuth()
  const { t } = useLanguage()

  const handleLogout = () => {
    logout()
  }

  const handleStartChatFromPopup = () => {
    setShowChatbotPopup(false)
    setForceChatbotOpen(true)
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/80 backdrop-blur-xl sticky top-0 z-40 shadow-minimal">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 sm:gap-4 min-w-0 flex-1">
              <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary rounded-xl flex items-center justify-center shadow-minimal shrink-0">
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-primary-foreground" />
                </div>
                <h1 className="text-lg sm:text-2xl font-display font-bold text-foreground truncate">
                  {t("app.title")}
                </h1>
              </div>
              <Badge
                variant="secondary"
                className="hidden md:inline-flex bg-secondary text-secondary-foreground border-border shrink-0"
              >
                <Star className="w-3 h-3 mr-1" />
                Beta
              </Badge>
            </div>
            <div className="flex items-center gap-1 sm:gap-3 shrink-0">
              <LanguageSelector />
              <Button variant="ghost" size="sm" className="gap-1 sm:gap-2 hover:bg-muted relative p-2 sm:px-3">
                <Bell className="w-4 h-4 shrink-0" />
                <div className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full"></div>
                <span className="hidden lg:inline">Notifications</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="gap-1 sm:gap-2 hover:bg-muted p-2 sm:px-3"
              >
                <LogOut className="w-4 h-4 shrink-0" />
                <span className="hidden lg:inline">{t("nav.logout")}</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:grid-cols-4 lg:inline-grid bg-card/80 backdrop-blur-sm border border-border shadow-minimal">
            <TabsTrigger
              value="dashboard"
              className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline">{t("nav.dashboard")}</span>
            </TabsTrigger>
            <TabsTrigger
              value="browse"
              className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <Search className="w-4 h-4" />
              <span className="hidden sm:inline">{t("nav.internships")}</span>
            </TabsTrigger>
            <TabsTrigger
              value="history"
              className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <History className="w-4 h-4" />
              <span className="hidden sm:inline">History</span>
            </TabsTrigger>
            <TabsTrigger
              value="profile"
              className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              <User className="w-4 h-4" />
              <span className="hidden sm:inline">{t("nav.profile")}</span>
            </TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-8">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <h2 className="text-4xl font-display font-bold text-balance text-foreground">
                    {t("dashboard.welcome")}, {user?.name || "User"}!<span className="inline-block ml-2">👋</span>
                  </h2>
                  <p className="text-xl text-muted-foreground font-medium max-w-2xl">
                    Here are personalized internship recommendations based on your profile
                  </p>
                </div>
                <div className="hidden lg:flex items-center gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2 bg-card px-3 py-2 rounded-lg border border-border">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span>{user?.location || "Location not set"}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-card px-3 py-2 rounded-lg border border-border">
                    <Clock className="w-4 h-4 text-primary" />
                    <span>Last updated: Today</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-border shadow-soft bg-card hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center shadow-minimal">
                        <TrendingUp className="w-7 h-7 text-primary-foreground" />
                      </div>
                      <div>
                        <p className="text-3xl font-bold text-foreground">3</p>
                        <p className="text-sm font-medium text-muted-foreground">New Matches</p>
                        <p className="text-xs text-primary flex items-center gap-1 mt-1">
                          <Zap className="w-3 h-3" />
                          +2 today
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border shadow-soft bg-card hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-accent rounded-2xl flex items-center justify-center shadow-minimal">
                        <BookmarkIcon className="w-7 h-7 text-accent-foreground" />
                      </div>
                      <div>
                        <p className="text-3xl font-bold text-foreground">7</p>
                        <p className="text-sm font-medium text-muted-foreground">Saved</p>
                        <p className="text-xs text-accent flex items-center gap-1 mt-1">
                          <Target className="w-3 h-3" />
                          Ready to apply
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border shadow-soft bg-card hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center shadow-minimal">
                        <Award className="w-7 h-7 text-primary-foreground" />
                      </div>
                      <div>
                        <p className="text-3xl font-bold text-foreground">2</p>
                        <p className="text-sm font-medium text-muted-foreground">Applied</p>
                        <p className="text-xs text-primary flex items-center gap-1 mt-1">
                          <History className="w-3 h-3" />
                          In progress
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <h3 className="text-3xl font-display font-bold text-foreground">{t("dashboard.recommendations")}</h3>
                  <p className="text-muted-foreground">Curated matches based on your skills and interests</p>
                </div>
                <Button
                  variant="outline"
                  onClick={() => setActiveTab("browse")}
                  className="gap-2 hover:bg-muted border-border text-foreground hover:border-primary"
                >
                  View All
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {mockRecommendations.map((internship) => (
                  <InternshipCard key={internship.id} internship={internship} showMatchScore />
                ))}
              </div>
            </div>

            <Card className="border-border shadow-soft bg-card">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                    <History className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <CardTitle className="text-xl font-display text-foreground">Recent Activity</CardTitle>
                    <CardDescription className="text-muted-foreground">
                      Your latest actions on the platform
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-4 bg-secondary rounded-xl border border-border hover:shadow-md transition-all duration-200">
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-minimal">
                      <BookmarkIcon className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-foreground">Saved "Software Development Intern"</p>
                      <p className="text-sm text-muted-foreground">2 hours ago • Tech Solutions Pvt Ltd</p>
                    </div>
                    <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                      New
                    </Badge>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-secondary rounded-xl border border-border hover:shadow-md transition-all duration-200">
                    <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center shadow-minimal">
                      <User className="w-5 h-5 text-accent-foreground" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-foreground">Updated profile skills</p>
                      <p className="text-sm text-muted-foreground">1 day ago • Added React, Node.js</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-secondary rounded-xl border border-border hover:shadow-md transition-all duration-200">
                    <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-minimal">
                      <Search className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-foreground">Searched for "Marketing internships"</p>
                      <p className="text-sm text-muted-foreground">2 days ago • 15 results found</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Browse Tab */}
          <TabsContent value="browse">
            <InternshipBrowser />
          </TabsContent>

          {/* History Tab */}
          <TabsContent value="history">
            <ApplicationHistory />
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <UserProfile />
          </TabsContent>
        </Tabs>
      </div>

      {/* ChatbotPopup */}
      {showChatbotPopup && <ChatbotPopup onStartChat={handleStartChatFromPopup} />}

      {/* Chatbot */}
      <ChatBot forceOpen={forceChatbotOpen} />
    </div>
  )
}
