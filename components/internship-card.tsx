"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/components/language-provider"
import { useToast } from "@/hooks/use-toast"
import {
  MapPin,
  Clock,
  DollarSign,
  BookmarkIcon,
  ExternalLink,
  Star,
  Building,
  Calendar,
  Users,
  Wifi,
  WifiOff,
} from "lucide-react"

interface Internship {
  id: string
  title: string
  company: string
  location: string
  type: string
  duration: string
  salary: string
  description: string
  skills: string[]
  domain: string
  remote: boolean
  matchScore?: number
  postedDate: string
}

interface InternshipCardProps {
  internship: Internship
  showMatchScore?: boolean
}

export function InternshipCard({ internship, showMatchScore = false }: InternshipCardProps) {
  const [isSaved, setIsSaved] = useState(false)
  const [isApplying, setIsApplying] = useState(false)
  const { t } = useLanguage()
  const { toast } = useToast()

  const handleSave = () => {
    setIsSaved(!isSaved)
    toast({
      title: isSaved ? "Removed from saved" : "Saved successfully",
      description: isSaved
        ? "Internship removed from your saved list"
        : "You can find this internship in your saved list",
    })
  }

  const handleApply = async () => {
    setIsApplying(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsApplying(false)
    toast({
      title: "Application submitted!",
      description: "Your application has been sent to the company. You'll hear back soon.",
    })
  }

  return (
    <Card className="hover:shadow-lg transition-shadow duration-200 border-l-4 border-l-primary/20 hover:border-l-primary">
      <CardHeader className="pb-3">
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-3">
            <CardTitle className="text-lg sm:text-xl text-balance leading-tight flex-1 min-w-0 pr-2">
              {internship.title}
            </CardTitle>
            <Button variant="ghost" size="sm" onClick={handleSave} className="shrink-0 h-8 w-8 p-0">
              <BookmarkIcon className={`w-4 h-4 ${isSaved ? "fill-current text-primary" : ""}`} />
            </Button>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            {showMatchScore && internship.matchScore && (
              <Badge variant="secondary" className="gap-1 bg-primary text-primary-foreground w-fit">
                <Star className="w-3 h-3 fill-current" />
                <span className="whitespace-nowrap">{internship.matchScore}% match</span>
              </Badge>
            )}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1 min-w-0">
                <Building className="w-4 h-4 shrink-0" />
                <span className="truncate">{internship.company}</span>
              </div>
              <div className="flex items-center gap-1 min-w-0">
                <MapPin className="w-4 h-4 shrink-0" />
                <span className="truncate">{internship.location}</span>
              </div>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Key Details */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-muted-foreground" />
            <span>{internship.type}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-muted-foreground" />
            <span>{internship.duration}</span>
          </div>
          <div className="flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-muted-foreground" />
            <span>{internship.salary}</span>
          </div>
          <div className="flex items-center gap-2">
            {internship.remote ? (
              <Wifi className="w-4 h-4 text-green-600" />
            ) : (
              <WifiOff className="w-4 h-4 text-muted-foreground" />
            )}
            <span>{internship.remote ? "Remote" : "On-site"}</span>
          </div>
        </div>

        {/* Description */}
        <CardDescription className="text-sm leading-relaxed">{internship.description}</CardDescription>

        {/* Skills */}
        <div className="space-y-2">
          <p className="text-sm font-medium">Required Skills:</p>
          <div className="flex flex-wrap gap-2">
            {internship.skills.map((skill) => (
              <Badge key={skill} variant="outline" className="text-xs">
                {skill}
              </Badge>
            ))}
          </div>
        </div>

        {/* Domain & Posted Date */}
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <Badge variant="secondary">{internship.domain}</Badge>
          <span>Posted {internship.postedDate}</span>
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          <Button onClick={handleApply} disabled={isApplying} className="flex-1 gap-2">
            {isApplying ? (
              <>
                <div className="w-4 h-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                Applying...
              </>
            ) : (
              <>
                <Users className="w-4 h-4" />
                {t("internship.apply")}
              </>
            )}
          </Button>
          <Button variant="outline" size="sm" className="gap-2 bg-transparent">
            <ExternalLink className="w-4 h-4" />
            Details
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
