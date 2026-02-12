"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/components/auth-provider"
import { useLanguage } from "@/components/language-provider"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { useToast } from "@/hooks/use-toast"
import { User, Mail, Phone, MapPin, GraduationCap, Target, Briefcase, Edit, Save, X } from "lucide-react"

export function UserProfile() {
  const { user, updateProfile, isLoading } = useAuth()
  const { t } = useLanguage()
  const { toast } = useToast()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    location: user?.location || "",
    age: user?.age?.toString() || "",
    education: user?.education || "",
    experience: user?.experience || "",
  })

  const handleSave = async () => {
    try {
      const success = await updateProfile({
        ...formData,
        age: formData.age ? Number.parseInt(formData.age) : undefined,
      })

      if (success) {
        setIsEditing(false)
        toast({
          title: "Profile updated successfully!",
          description: "Your changes have been saved.",
        })
      } else {
        toast({
          title: "Update failed",
          description: "Please try again.",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      })
    }
  }

  const handleCancel = () => {
    setFormData({
      name: user?.name || "",
      email: user?.email || "",
      phone: user?.phone || "",
      location: user?.location || "",
      age: user?.age?.toString() || "",
      education: user?.education || "",
      experience: user?.experience || "",
    })
    setIsEditing(false)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">{t("nav.profile")}</h2>
          <p className="text-muted-foreground text-lg">Manage your profile information and preferences</p>
        </div>
        {!isEditing ? (
          <Button onClick={() => setIsEditing(true)} className="gap-2">
            <Edit className="w-4 h-4" />
            Edit Profile
          </Button>
        ) : (
          <div className="flex gap-2">
            <Button onClick={handleSave} disabled={isLoading} className="gap-2">
              {isLoading ? <LoadingSpinner size="sm" /> : <Save className="w-4 h-4" />}
              Save Changes
            </Button>
            <Button variant="outline" onClick={handleCancel} className="gap-2 bg-transparent">
              <X className="w-4 h-4" />
              Cancel
            </Button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Personal Information */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                Personal Information
              </CardTitle>
              <CardDescription>Your basic profile information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  {isEditing ? (
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                    />
                  ) : (
                    <p className="text-sm p-2 bg-muted rounded">{user?.name || "Not provided"}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    <p className="text-sm">{user?.email}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  {isEditing ? (
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                    />
                  ) : (
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      <p className="text-sm">{user?.phone || "Not provided"}</p>
                    </div>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="age">Age</Label>
                  {isEditing ? (
                    <Input
                      id="age"
                      type="number"
                      value={formData.age}
                      onChange={(e) => setFormData((prev) => ({ ...prev, age: e.target.value }))}
                    />
                  ) : (
                    <p className="text-sm p-2 bg-muted rounded">{user?.age || "Not provided"}</p>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                {isEditing ? (
                  <Input
                    id="location"
                    value={formData.location}
                    onChange={(e) => setFormData((prev) => ({ ...prev, location: e.target.value }))}
                    placeholder="City, State"
                  />
                ) : (
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <p className="text-sm">{user?.location || "Not provided"}</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Education */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GraduationCap className="w-5 h-5" />
                Education
              </CardTitle>
              <CardDescription>Your educational background</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="education">Educational Qualification</Label>
                {isEditing ? (
                  <Input
                    id="education"
                    value={formData.education}
                    onChange={(e) => setFormData((prev) => ({ ...prev, education: e.target.value }))}
                    placeholder="e.g., 12th Grade, Bachelor's in Computer Science"
                  />
                ) : (
                  <p className="text-sm p-3 bg-muted rounded">{user?.education || "Not provided"}</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Experience */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Briefcase className="w-5 h-5" />
                Experience
              </CardTitle>
              <CardDescription>Your work experience and projects</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="experience">Prior Experience</Label>
                {isEditing ? (
                  <Textarea
                    id="experience"
                    value={formData.experience}
                    onChange={(e) => setFormData((prev) => ({ ...prev, experience: e.target.value }))}
                    placeholder="Describe your work experience, projects, volunteer work..."
                    className="min-h-24"
                  />
                ) : (
                  <p className="text-sm p-3 bg-muted rounded leading-relaxed">
                    {user?.experience || "No experience provided"}
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Skills & Interests Sidebar */}
        <div className="space-y-6">
          {/* Skills */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5" />
                Skills
              </CardTitle>
              <CardDescription>Your technical and soft skills</CardDescription>
            </CardHeader>
            <CardContent>
              {user?.skills && user.skills.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {user.skills.map((skill) => (
                    <Badge key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No skills added yet</p>
              )}
            </CardContent>
          </Card>

          {/* Domain Interests */}
          <Card>
            <CardHeader>
              <CardTitle>Domain Interests</CardTitle>
              <CardDescription>Areas you're interested in</CardDescription>
            </CardHeader>
            <CardContent>
              {user?.interests && user.interests.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {user.interests.map((interest) => (
                    <Badge key={interest} variant="outline">
                      {interest}
                    </Badge>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No interests selected yet</p>
              )}
            </CardContent>
          </Card>

          {/* Profile Completion */}
          <Card>
            <CardHeader>
              <CardTitle>Profile Completion</CardTitle>
              <CardDescription>Complete your profile for better recommendations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span>Basic Info</span>
                  <Badge variant={user?.name && user?.email ? "default" : "secondary"}>
                    {user?.name && user?.email ? "Complete" : "Incomplete"}
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span>Education</span>
                  <Badge variant={user?.education ? "default" : "secondary"}>
                    {user?.education ? "Complete" : "Incomplete"}
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span>Skills</span>
                  <Badge variant={user?.skills?.length ? "default" : "secondary"}>
                    {user?.skills?.length ? "Complete" : "Incomplete"}
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span>Interests</span>
                  <Badge variant={user?.interests?.length ? "default" : "secondary"}>
                    {user?.interests?.length ? "Complete" : "Incomplete"}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
