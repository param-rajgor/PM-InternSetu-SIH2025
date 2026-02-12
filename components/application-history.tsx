"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/components/language-provider"
import { Calendar, Building, MapPin, Clock, CheckCircle, XCircle, AlertCircle, Eye } from "lucide-react"

// Mock application history data
const mockApplications = [
  {
    id: "1",
    internshipTitle: "Software Development Intern",
    company: "Tech Solutions Pvt Ltd",
    location: "Bangalore, Karnataka",
    appliedDate: "2024-01-15",
    status: "under_review",
    statusDate: "2024-01-16",
    type: "Full Time",
    salary: "₹15,000/month",
  },
  {
    id: "2",
    internshipTitle: "Digital Marketing Intern",
    company: "Creative Agency",
    location: "Mumbai, Maharashtra",
    appliedDate: "2024-01-10",
    status: "accepted",
    statusDate: "2024-01-18",
    type: "Part Time",
    salary: "₹12,000/month",
  },
  {
    id: "3",
    internshipTitle: "Data Analysis Intern",
    company: "Analytics Corp",
    location: "Hyderabad, Telangana",
    appliedDate: "2024-01-08",
    status: "rejected",
    statusDate: "2024-01-12",
    type: "Full Time",
    salary: "₹18,000/month",
  },
  {
    id: "4",
    internshipTitle: "Content Writing Intern",
    company: "Media House",
    location: "Delhi, NCR",
    appliedDate: "2024-01-05",
    status: "accepted",
    statusDate: "2024-01-14",
    type: "Remote",
    salary: "₹10,000/month",
  },
]

const statusConfig = {
  under_review: {
    label: "Under Review",
    icon: AlertCircle,
    variant: "secondary" as const,
    color: "text-yellow-600",
  },
  accepted: {
    label: "Accepted",
    icon: CheckCircle,
    variant: "default" as const,
    color: "text-green-600",
  },
  rejected: {
    label: "Rejected",
    icon: XCircle,
    variant: "destructive" as const,
    color: "text-red-600",
  },
}

export function ApplicationHistory() {
  const { t } = useLanguage()

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    })
  }

  const getStatusStats = () => {
    const stats = {
      total: mockApplications.length,
      accepted: mockApplications.filter((app) => app.status === "accepted").length,
      under_review: mockApplications.filter((app) => app.status === "under_review").length,
      rejected: mockApplications.filter((app) => app.status === "rejected").length,
    }
    return stats
  }

  const stats = getStatusStats()

  return (
    <div className="space-y-6 max-h-[calc(100vh-12rem)] overflow-y-auto">
      {/* Header */}
      <div className="space-y-2">
        <h2 className="text-2xl sm:text-3xl font-bold truncate">{t("dashboard.history")}</h2>
        <p className="text-muted-foreground text-base sm:text-lg">
          Track all your internship applications and their status
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <Card>
          <CardContent className="p-3 sm:p-4 text-center">
            <div className="text-xl sm:text-2xl font-bold text-primary">{stats.total}</div>
            <div className="text-xs sm:text-sm text-muted-foreground">Total Applied</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 sm:p-4 text-center">
            <div className="text-xl sm:text-2xl font-bold text-green-600">{stats.accepted}</div>
            <div className="text-xs sm:text-sm text-muted-foreground">Accepted</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 sm:p-4 text-center">
            <div className="text-xl sm:text-2xl font-bold text-yellow-600">{stats.under_review}</div>
            <div className="text-xs sm:text-sm text-muted-foreground">Under Review</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-3 sm:p-4 text-center">
            <div className="text-xl sm:text-2xl font-bold text-red-600">{stats.rejected}</div>
            <div className="text-xs sm:text-sm text-muted-foreground">Rejected</div>
          </CardContent>
        </Card>
      </div>

      {/* Applications List */}
      <div className="space-y-4">
        <h3 className="text-lg sm:text-xl font-semibold">Recent Applications</h3>
        <div className="space-y-4">
          {mockApplications.map((application) => {
            const statusInfo = statusConfig[application.status as keyof typeof statusConfig]
            const StatusIcon = statusInfo.icon

            return (
              <Card key={application.id} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="space-y-3 sm:space-y-0">
                    <div className="flex items-start justify-between gap-2 sm:gap-4">
                      <div className="flex-1 min-w-0">
                        <CardTitle className="text-base sm:text-lg text-balance truncate pr-2">
                          {application.internshipTitle}
                        </CardTitle>
                      </div>
                      <Badge variant={statusInfo.variant} className="gap-1 shrink-0">
                        <StatusIcon className="w-3 h-3" />
                        <span className="hidden sm:inline">{statusInfo.label}</span>
                        <span className="sm:hidden text-xs">{statusInfo.label.split(" ")[0]}</span>
                      </Badge>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1 min-w-0">
                        <Building className="w-4 h-4 shrink-0" />
                        <span className="truncate">{application.company}</span>
                      </div>
                      <div className="flex items-center gap-1 min-w-0">
                        <MapPin className="w-4 h-4 shrink-0" />
                        <span className="truncate">{application.location}</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Application Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-muted-foreground shrink-0" />
                      <span className="truncate">{application.type}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-muted-foreground shrink-0" />
                      <span className="truncate">Applied: {formatDate(application.appliedDate)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusIcon className={`w-4 h-4 ${statusInfo.color} shrink-0`} />
                      <span className="truncate">Updated: {formatDate(application.statusDate)}</span>
                    </div>
                  </div>

                  {/* Salary */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <span className="font-medium text-primary text-lg">{application.salary}</span>
                    <Button variant="outline" size="sm" className="gap-2 bg-transparent w-full sm:w-auto">
                      <Eye className="w-4 h-4" />
                      <span className="sm:hidden">Details</span>
                      <span className="hidden sm:inline">View Details</span>
                    </Button>
                  </div>

                  {/* Status-specific messages */}
                  {application.status === "accepted" && (
                    <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                      <p className="text-sm text-green-800">
                        🎉 Congratulations! You've been selected for this internship. Check your email for next steps.
                      </p>
                    </div>
                  )}
                  {application.status === "under_review" && (
                    <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <p className="text-sm text-yellow-800">
                        ⏳ Your application is being reviewed. You should hear back within 5-7 business days.
                      </p>
                    </div>
                  )}
                  {application.status === "rejected" && (
                    <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                      <p className="text-sm text-red-800">
                        Don't worry! Keep applying to other opportunities. Each application is a learning experience.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Empty State (if no applications) */}
      {mockApplications.length === 0 && (
        <Card className="text-center py-12">
          <CardContent>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto">
                <Calendar className="w-8 h-8 text-muted-foreground" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">No applications yet</h3>
                <p className="text-muted-foreground">
                  Start applying to internships to see your application history here.
                </p>
              </div>
              <Button>Browse Internships</Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
