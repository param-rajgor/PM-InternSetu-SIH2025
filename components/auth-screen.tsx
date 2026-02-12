"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useAuth } from "@/components/auth-provider"
import { useLanguage } from "@/components/language-provider"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { LanguageSelector } from "@/components/language-selector"
import { useToast } from "@/hooks/use-toast"
import { Target, Shield, Users } from "lucide-react"

export function AuthScreen() {
  const [isLogin, setIsLogin] = useState(true)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })
  const { login, signup, isLoading } = useAuth()
  const { t } = useLanguage()
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      let success = false

      if (isLogin) {
        success = await login(formData.email, formData.password)
      } else {
        success = await signup({
          email: formData.email,
          password: formData.password,
        })
      }

      if (success) {
        toast({
          title: isLogin ? t("message.login.success") : t("message.signup.success"),
          description: isLogin
            ? "You have been logged in."
            : "Your account has been created and you are now logged in.",
        })
      } else {
        toast({
          title: "Authentication failed",
          description: "Please check your credentials and try again.",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: t("message.error"),
        variant: "destructive",
      })
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-6">
          <div className="flex justify-center mb-6">
            <LanguageSelector />
          </div>

          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center shadow-minimal">
              <Target className="w-8 h-8 text-primary-foreground" />
            </div>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl font-display font-bold text-foreground">{t("app.title")}</h1>
            <p className="text-base text-muted-foreground">{t("app.subtitle")}</p>

            <div className="flex items-center justify-center gap-6 pt-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="w-4 h-4 text-primary" />
                <span>Secure</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users className="w-4 h-4 text-primary" />
                <span>10k+ users</span>
              </div>
            </div>
          </div>
        </div>

        <Card className="border shadow-soft">
          <CardHeader className="text-center pb-6">
            <CardTitle className="text-xl font-display font-medium text-foreground">
              {isLogin ? t("auth.login") : t("auth.signup")}
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              {isLogin ? t("auth.welcome.back") : t("auth.create.account")}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium text-foreground">
                  {t("auth.email")}
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  required
                  className="h-11 transition-smooth"
                  placeholder="your.email@example.com"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium text-foreground">
                  {t("auth.password")}
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={formData.password}
                  onChange={(e) => handleInputChange("password", e.target.value)}
                  required
                  className="h-11 transition-smooth"
                  placeholder="Enter a strong password"
                />
              </div>

              <Button
                type="submit"
                className="w-full h-11 font-medium bg-primary hover:bg-primary/90 transition-smooth"
                disabled={isLoading}
              >
                {isLoading ? <LoadingSpinner size="sm" /> : isLogin ? t("auth.login.button") : t("auth.signup.button")}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => setIsLogin(!isLogin)}
                className="text-primary hover:text-primary/80 text-sm font-medium transition-smooth"
              >
                {isLogin ? t("auth.switch.signup") : t("auth.switch.login")}
              </button>
            </div>
          </CardContent>
        </Card>

        <div className="text-center text-sm text-muted-foreground space-y-2">
          <p>By continuing, you agree to our Terms of Service and Privacy Policy</p>
          <p>Made for India's youth</p>
        </div>
      </div>
    </div>
  )
}
