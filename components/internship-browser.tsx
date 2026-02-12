"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { InternshipCard } from "@/components/internship-card"
import { useAuth } from "@/components/auth-provider"
import { useLanguage } from "@/components/language-provider"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, SlidersHorizontal, MapPin, DollarSign, Clock, Building, Star, RefreshCw, Sparkles } from "lucide-react"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"

// Extended mock internship data
const mockInternships = [
  {
    id: "1",
    title: "Software Development Intern",
    company: "Tech Solutions Pvt Ltd",
    location: "Bangalore, Karnataka",
    type: "Full Time",
    duration: "6 months",
    salary: "₹15,000/month",
    salaryAmount: 15000,
    description:
      "Work on web development projects using React and Node.js. Build scalable applications and learn modern development practices.",
    skills: ["React", "JavaScript", "Node.js", "MongoDB"],
    domain: "Technology",
    remote: false,
    matchScore: 95,
    postedDate: "2 days ago",
    company_size: "50-200",
    experience_level: "Beginner",
  },
  {
    id: "2",
    title: "Digital Marketing Intern",
    company: "Creative Agency",
    location: "Mumbai, Maharashtra",
    type: "Part Time",
    duration: "4 months",
    salary: "₹12,000/month",
    salaryAmount: 12000,
    description:
      "Assist in social media campaigns and content creation. Learn digital marketing strategies and analytics.",
    skills: ["Social Media", "Content Writing", "Analytics", "SEO"],
    domain: "Marketing",
    remote: true,
    matchScore: 88,
    postedDate: "1 week ago",
    company_size: "10-50",
    experience_level: "Beginner",
  },
  {
    id: "3",
    title: "Data Analysis Intern",
    company: "Analytics Corp",
    location: "Hyderabad, Telangana",
    type: "Full Time",
    duration: "5 months",
    salary: "₹18,000/month",
    salaryAmount: 18000,
    description:
      "Analyze business data and create insights using Python and Excel. Work with large datasets and visualization tools.",
    skills: ["Data Analysis", "Python", "Excel", "SQL"],
    domain: "Technology",
    remote: false,
    matchScore: 82,
    postedDate: "3 days ago",
    company_size: "200-500",
    experience_level: "Intermediate",
  },
  {
    id: "4",
    title: "Content Writing Intern",
    company: "Media House",
    location: "Delhi, NCR",
    type: "Remote",
    duration: "3 months",
    salary: "₹10,000/month",
    salaryAmount: 10000,
    description: "Create engaging content for various platforms. Write articles, blogs, and social media content.",
    skills: ["Writing", "Research", "SEO", "Content Strategy"],
    domain: "Media",
    remote: true,
    matchScore: 75,
    postedDate: "5 days ago",
    company_size: "10-50",
    experience_level: "Beginner",
  },
  {
    id: "5",
    title: "UI/UX Design Intern",
    company: "Design Studio",
    location: "Pune, Maharashtra",
    type: "Full Time",
    duration: "6 months",
    salary: "₹14,000/month",
    salaryAmount: 14000,
    description:
      "Design user interfaces and experiences for mobile and web applications. Learn design thinking and prototyping.",
    skills: ["Figma", "Adobe XD", "Prototyping", "User Research"],
    domain: "Design",
    remote: false,
    matchScore: 78,
    postedDate: "1 week ago",
    company_size: "10-50",
    experience_level: "Beginner",
  },
  {
    id: "6",
    title: "Finance Intern",
    company: "Financial Services Ltd",
    location: "Chennai, Tamil Nadu",
    type: "Full Time",
    duration: "4 months",
    salary: "₹16,000/month",
    salaryAmount: 16000,
    description: "Assist in financial analysis and reporting. Learn about investment strategies and market analysis.",
    skills: ["Excel", "Financial Analysis", "Accounting", "Research"],
    domain: "Finance",
    remote: false,
    matchScore: 70,
    postedDate: "4 days ago",
    company_size: "200-500",
    experience_level: "Beginner",
  },
]

const domains = ["All", "Technology", "Marketing", "Design", "Finance", "Media", "Healthcare", "Education"]
const locations = ["All", "Bangalore", "Mumbai", "Delhi", "Hyderabad", "Pune", "Chennai", "Remote"]
const types = ["All", "Full Time", "Part Time", "Remote"]
const experienceLevels = ["All", "Beginner", "Intermediate", "Advanced"]

export function InternshipBrowser() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedDomain, setSelectedDomain] = useState("All")
  const [selectedLocation, setSelectedLocation] = useState("All")
  const [selectedType, setSelectedType] = useState("All")
  const [selectedExperience, setSelectedExperience] = useState("All")
  const [salaryRange, setSalaryRange] = useState([0, 25000])
  const [sortBy, setSortBy] = useState("relevance")
  const [showFilters, setShowFilters] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [showRecommended, setShowRecommended] = useState(true)

  const { user } = useAuth()
  const { t } = useLanguage()

  // AI-powered recommendation engine
  const calculateMatchScore = (internship: any) => {
    if (!user) return 0

    let score = 0
    const maxScore = 100

    // Skills matching (40% weight)
    if (user.skills && user.skills.length > 0) {
      const matchingSkills = internship.skills.filter((skill: string) =>
        user.skills?.some(
          (userSkill) =>
            userSkill.toLowerCase().includes(skill.toLowerCase()) ||
            skill.toLowerCase().includes(userSkill.toLowerCase()),
        ),
      )
      score += (matchingSkills.length / Math.max(internship.skills.length, user.skills.length)) * 40
    }

    // Domain interest matching (30% weight)
    if (user.interests && user.interests.includes(internship.domain)) {
      score += 30
    }

    // Location preference (20% weight)
    if (user.location) {
      if (internship.remote || internship.location.toLowerCase().includes(user.location.toLowerCase())) {
        score += 20
      }
    }

    // Experience level matching (10% weight)
    if (user.experience) {
      if (user.experience.length > 100) {
        // Has significant experience
        score += internship.experience_level === "Intermediate" ? 10 : 5
      } else {
        // Beginner level
        score += internship.experience_level === "Beginner" ? 10 : 5
      }
    } else {
      // No experience mentioned, prefer beginner roles
      score += internship.experience_level === "Beginner" ? 10 : 0
    }

    return Math.min(Math.round(score), maxScore)
  }

  // Filter and sort internships
  const filteredInternships = useMemo(() => {
    let filtered = mockInternships.map((internship) => ({
      ...internship,
      matchScore: calculateMatchScore(internship),
    }))

    // Apply filters
    if (searchQuery) {
      filtered = filtered.filter(
        (internship) =>
          internship.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          internship.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
          internship.skills.some((skill) => skill.toLowerCase().includes(searchQuery.toLowerCase())),
      )
    }

    if (selectedDomain !== "All") {
      filtered = filtered.filter((internship) => internship.domain === selectedDomain)
    }

    if (selectedLocation !== "All") {
      if (selectedLocation === "Remote") {
        filtered = filtered.filter((internship) => internship.remote)
      } else {
        filtered = filtered.filter((internship) => internship.location.includes(selectedLocation))
      }
    }

    if (selectedType !== "All") {
      filtered = filtered.filter((internship) => internship.type === selectedType)
    }

    if (selectedExperience !== "All") {
      filtered = filtered.filter((internship) => internship.experience_level === selectedExperience)
    }

    // Salary range filter
    filtered = filtered.filter(
      (internship) => internship.salaryAmount >= salaryRange[0] && internship.salaryAmount <= salaryRange[1],
    )

    // Show only recommended if toggle is on
    if (showRecommended) {
      filtered = filtered.filter((internship) => internship.matchScore >= 60)
    }

    // Sort
    switch (sortBy) {
      case "relevance":
        filtered.sort((a, b) => b.matchScore - a.matchScore)
        break
      case "salary_high":
        filtered.sort((a, b) => b.salaryAmount - a.salaryAmount)
        break
      case "salary_low":
        filtered.sort((a, b) => a.salaryAmount - b.salaryAmount)
        break
      case "recent":
        // Mock sorting by posted date
        break
      default:
        break
    }

    return filtered
  }, [
    searchQuery,
    selectedDomain,
    selectedLocation,
    selectedType,
    selectedExperience,
    salaryRange,
    sortBy,
    showRecommended,
    user,
  ])

  const handleRefreshRecommendations = async () => {
    setIsLoading(true)
    // Simulate AI processing
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsLoading(false)
  }

  const clearFilters = () => {
    setSearchQuery("")
    setSelectedDomain("All")
    setSelectedLocation("All")
    setSelectedType("All")
    setSelectedExperience("All")
    setSalaryRange([0, 25000])
    setShowRecommended(false)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="min-w-0 flex-1">
            <h2 className="text-2xl sm:text-3xl font-bold truncate">Browse Internships</h2>
            <p className="text-muted-foreground text-sm sm:text-lg">Discover opportunities tailored to your profile</p>
          </div>
          <Button
            onClick={handleRefreshRecommendations}
            disabled={isLoading}
            className="gap-2 bg-transparent shrink-0 w-full sm:w-auto"
            variant="outline"
            size="sm"
          >
            {isLoading ? <LoadingSpinner size="sm" /> : <RefreshCw className="w-4 h-4" />}
            <span className="hidden sm:inline">Refresh AI Recommendations</span>
            <span className="sm:hidden">Refresh AI</span>
          </Button>
        </div>

        {/* AI Recommendation Toggle */}
        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="p-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                  <Sparkles className="w-5 h-5 text-primary" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-sm sm:text-base">AI-Powered Recommendations</h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    Show only internships that match your profile (60%+ match)
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2 shrink-0">
                <Checkbox id="recommended" checked={showRecommended} onCheckedChange={setShowRecommended} />
                <Label htmlFor="recommended" className="text-xs sm:text-sm font-medium whitespace-nowrap">
                  Show Recommended Only
                </Label>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Search className="w-5 h-5" />
              Search & Filter
            </CardTitle>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className="gap-2 w-full sm:w-auto"
            >
              <SlidersHorizontal className="w-4 h-4" />
              {showFilters ? "Hide" : "Show"} Filters
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by title, company, or skills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12"
            />
          </div>

          {/* Quick Filters */}
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedType === "Remote" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedType(selectedType === "Remote" ? "All" : "Remote")}
              className="text-xs sm:text-sm"
            >
              Remote Work
            </Button>
            <Button
              variant={selectedType === "Full Time" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedType(selectedType === "Full Time" ? "All" : "Full Time")}
              className="text-xs sm:text-sm"
            >
              Full Time
            </Button>
            <Button
              variant={selectedExperience === "Beginner" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedExperience(selectedExperience === "Beginner" ? "All" : "Beginner")}
              className="text-xs sm:text-sm"
            >
              Beginner Friendly
            </Button>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t">
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Building className="w-4 h-4" />
                  Domain
                </Label>
                <Select value={selectedDomain} onValueChange={setSelectedDomain}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {domains.map((domain) => (
                      <SelectItem key={domain} value={domain}>
                        {domain}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Location
                </Label>
                <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {locations.map((location) => (
                      <SelectItem key={location} value={location}>
                        {location}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Type
                </Label>
                <Select value={selectedType} onValueChange={setSelectedType}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {types.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Experience Level</Label>
                <Select value={selectedExperience} onValueChange={setSelectedExperience}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {experienceLevels.map((level) => (
                      <SelectItem key={level} value={level}>
                        {level}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Salary Range */}
              <div className="md:col-span-2 space-y-3">
                <Label className="flex items-center gap-2">
                  <DollarSign className="w-4 h-4" />
                  Salary Range: ₹{salaryRange[0].toLocaleString()} - ₹{salaryRange[1].toLocaleString()}
                </Label>
                <Slider
                  value={salaryRange}
                  onValueChange={setSalaryRange}
                  max={25000}
                  min={0}
                  step={1000}
                  className="w-full"
                />
              </div>

              {/* Sort By */}
              <div className="space-y-2">
                <Label>Sort By</Label>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="relevance">Relevance (AI Match)</SelectItem>
                    <SelectItem value="salary_high">Salary: High to Low</SelectItem>
                    <SelectItem value="salary_low">Salary: Low to High</SelectItem>
                    <SelectItem value="recent">Most Recent</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-end">
                <Button variant="outline" onClick={clearFilters} className="w-full bg-transparent">
                  Clear All Filters
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Results */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <h3 className="text-lg sm:text-xl font-semibold">
              {filteredInternships.length} Internship{filteredInternships.length !== 1 ? "s" : ""} Found
            </h3>
            {showRecommended && (
              <Badge variant="secondary" className="gap-1 w-fit">
                <Star className="w-3 h-3" />
                AI Recommended
              </Badge>
            )}
          </div>
        </div>

        {/* Internship Cards */}
        {filteredInternships.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredInternships.map((internship) => (
              <InternshipCard key={internship.id} internship={internship} showMatchScore />
            ))}
          </div>
        ) : (
          <Card className="text-center py-12">
            <CardContent>
              <div className="space-y-4">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto">
                  <Search className="w-8 h-8 text-muted-foreground" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold">No internships found</h3>
                  <p className="text-muted-foreground">
                    Try adjusting your filters or search terms to find more opportunities.
                  </p>
                </div>
                <Button onClick={clearFilters}>Clear All Filters</Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
