"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAuth } from "@/components/auth-provider"
import { useLanguage } from "@/components/language-provider"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { useToast } from "@/hooks/use-toast"
import {
  ChevronLeft,
  ChevronRight,
  User,
  BookOpen,
  Target,
  Briefcase,
  CheckCircle,
  MapPin,
  Clock,
  Monitor,
  IndianRupee,
} from "lucide-react"
import { Progress } from "@/components/ui/progress"

const indianStatesAndCities = {
  "Andhra Pradesh": ["Visakhapatnam", "Vijayawada", "Guntur", "Nellore", "Kurnool"],
  "Arunachal Pradesh": ["Itanagar", "Naharlagun", "Pasighat", "Tezpur", "Bomdila"],
  Assam: ["Guwahati", "Silchar", "Dibrugarh", "Jorhat", "Nagaon"],
  Bihar: ["Patna", "Gaya", "Bhagalpur", "Muzaffarpur", "Purnia"],
  Chhattisgarh: ["Raipur", "Bhilai", "Korba", "Bilaspur", "Durg"],
  Goa: ["Panaji", "Margao", "Vasco da Gama", "Mapusa", "Ponda"],
  Gujarat: ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar"],
  Haryana: ["Gurugram", "Faridabad", "Panipat", "Ambala", "Yamunanagar"],
  "Himachal Pradesh": ["Shimla", "Dharamshala", "Solan", "Mandi", "Kullu"],
  Jharkhand: ["Ranchi", "Jamshedpur", "Dhanbad", "Bokaro", "Deoghar"],
  Karnataka: ["Bangalore", "Mysore", "Hubli", "Mangalore", "Belgaum"],
  Kerala: ["Kochi", "Thiruvananthapuram", "Kozhikode", "Thrissur", "Kollam"],
  "Madhya Pradesh": ["Bhopal", "Indore", "Gwalior", "Jabalpur", "Ujjain"],
  Maharashtra: ["Mumbai", "Pune", "Nagpur", "Nashik", "Aurangabad"],
  Manipur: ["Imphal", "Thoubal", "Bishnupur", "Churachandpur", "Ukhrul"],
  Meghalaya: ["Shillong", "Tura", "Jowai", "Nongpoh", "Baghmara"],
  Mizoram: ["Aizawl", "Lunglei", "Saiha", "Champhai", "Kolasib"],
  Nagaland: ["Kohima", "Dimapur", "Mokokchung", "Tuensang", "Wokha"],
  Odisha: ["Bhubaneswar", "Cuttack", "Rourkela", "Berhampur", "Sambalpur"],
  Punjab: ["Chandigarh", "Ludhiana", "Amritsar", "Jalandhar", "Patiala"],
  Rajasthan: ["Jaipur", "Jodhpur", "Udaipur", "Kota", "Bikaner"],
  Sikkim: ["Gangtok", "Namchi", "Gyalshing", "Mangan", "Soreng"],
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem"],
  Telangana: ["Hyderabad", "Warangal", "Nizamabad", "Khammam", "Karimnagar"],
  Tripura: ["Agartala", "Dharmanagar", "Udaipur", "Kailasahar", "Belonia"],
  "Uttar Pradesh": ["Lucknow", "Kanpur", "Ghaziabad", "Agra", "Varanasi"],
  Uttarakhand: ["Dehradun", "Haridwar", "Roorkee", "Haldwani", "Rishikesh"],
  "West Bengal": ["Kolkata", "Howrah", "Durgapur", "Asansol", "Siliguri"],
  Delhi: ["New Delhi", "Central Delhi", "South Delhi", "North Delhi", "East Delhi"],
  "Jammu and Kashmir": ["Srinagar", "Jammu", "Anantnag", "Baramulla", "Udhampur"],
  Ladakh: ["Leh", "Kargil", "Nubra", "Zanskar", "Changthang"],
}

const durationOptions = ["1-2 months", "3-4 months", "5-6 months", "6+ months", "Flexible"]

const modeOptions = ["Online", "Offline", "Hybrid"]

const stipendOptions = [
  "Unpaid",
  "₹1,000 - ₹5,000",
  "₹5,000 - ₹10,000",
  "₹10,000 - ₹20,000",
  "₹20,000+",
  "Performance based",
]

const educationOptions = [
  "10th Grade (Secondary)",
  "12th Grade (Higher Secondary)",
  "Diploma in Engineering",
  "Diploma in Computer Applications",
  "Diploma in Business Administration",
  "Bachelor's in Engineering (B.E./B.Tech)",
  "Bachelor's in Computer Science (B.Sc CS)",
  "Bachelor's in Information Technology (BIT)",
  "Bachelor's in Business Administration (BBA)",
  "Bachelor's in Commerce (B.Com)",
  "Bachelor's in Arts (B.A.)",
  "Bachelor's in Science (B.Sc)",
  "Bachelor's in Management Studies (BMS)",
  "Bachelor's in Computer Applications (BCA)",
  "Master's in Engineering (M.E./M.Tech)",
  "Master's in Computer Applications (MCA)",
  "Master's in Business Administration (MBA)",
  "Master's in Commerce (M.Com)",
  "Master's in Arts (M.A.)",
  "Master's in Science (M.Sc)",
  "PhD/Doctorate",
  "Professional Certification",
  "Other",
]

const domains = [
  "Technology",
  "Healthcare",
  "Finance",
  "Education",
  "Marketing",
  "Design",
  "Engineering",
  "Agriculture",
  "Government",
  "Non-Profit",
  "Media",
  "Tourism",
  "Manufacturing",
  "Retail",
  "Consulting",
]

const skillSuggestions = [
  "Communication",
  "Leadership",
  "Problem Solving",
  "Teamwork",
  "Time Management",
  "Microsoft Office",
  "Data Analysis",
  "Social Media",
  "Customer Service",
  "Project Management",
  "Programming",
  "Writing",
  "Research",
  "Presentation",
  "Sales",
]

interface OnboardingFlowProps {
  onComplete: () => void
}

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState({
    fullName: "",
    age: "",
    gender: "",
    phone: "",
    state: "",
    city: "",
    preferredDuration: "",
    preferredMode: "",
    stipendExpectation: "",
    education: "",
    skills: [] as string[],
    interests: [] as string[],
    experience: "",
    customSkill: "",
  })
  const { updateProfile, isLoading } = useAuth()
  const { t } = useLanguage()
  const { toast } = useToast()

  const steps = [
    {
      title: "Personal Information",
      description: "Tell us about yourself",
      icon: User,
    },
    {
      title: "Location Details",
      description: "Where are you located?",
      icon: MapPin,
    },
    {
      title: "Internship Preferences",
      description: "What are you looking for?",
      icon: Clock,
    },
    {
      title: "Educational Background",
      description: "Tell us about your education",
      icon: BookOpen,
    },
    {
      title: "Skills & Abilities",
      description: "What skills do you have?",
      icon: Target,
    },
    {
      title: "Domain Interests",
      description: "Which areas interest you? (Select up to 5)",
      icon: User,
    },
    {
      title: "Experience",
      description: "Any prior work or project experience?",
      icon: Briefcase,
    },
  ]

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSkillToggle = (skill: string) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill) ? prev.skills.filter((s) => s !== skill) : [...prev.skills, skill],
    }))
  }

  const handleInterestToggle = (interest: string) => {
    if (formData.interests.includes(interest)) {
      setFormData((prev) => ({
        ...prev,
        interests: prev.interests.filter((i) => i !== interest),
      }))
    } else if (formData.interests.length < 5) {
      setFormData((prev) => ({
        ...prev,
        interests: [...prev.interests, interest],
      }))
    } else {
      toast({
        title: "Maximum reached",
        description: "You can select up to 5 domain interests.",
        variant: "destructive",
      })
    }
  }

  const handleAddCustomSkill = () => {
    if (formData.customSkill.trim() && !formData.skills.includes(formData.customSkill.trim())) {
      setFormData((prev) => ({
        ...prev,
        skills: [...prev.skills, prev.customSkill.trim()],
        customSkill: "",
      }))
    }
  }

  const handleComplete = async () => {
    try {
      const success = await updateProfile({
        fullName: formData.fullName,
        age: Number.parseInt(formData.age),
        gender: formData.gender,
        phone: formData.phone,
        city: formData.city,
        state: formData.state,
        preferredDuration: formData.preferredDuration,
        preferredMode: formData.preferredMode,
        stipendExpectation: formData.stipendExpectation,
        education: formData.education,
        skills: formData.skills,
        interests: formData.interests,
        experience: formData.experience,
      })

      if (success) {
        toast({
          title: "Profile completed!",
          description: "Your profile has been set up successfully.",
        })
        onComplete()
      } else {
        toast({
          title: "Error",
          description: "Failed to save profile. Please try again.",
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

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return (
          formData.fullName.trim().length > 0 &&
          formData.age.trim().length > 0 &&
          formData.gender.trim().length > 0 &&
          formData.phone.trim().length > 0
        )
      case 1:
        return formData.city.trim().length > 0 && formData.state.trim().length > 0
      case 2:
        return (
          formData.preferredDuration.trim().length > 0 &&
          formData.preferredMode.trim().length > 0 &&
          formData.stipendExpectation.trim().length > 0
        )
      case 3:
        return formData.education.trim().length > 0
      case 4:
        return formData.skills.length > 0
      case 5:
        return formData.interests.length > 0
      case 6:
        return true
      default:
        return false
    }
  }

  const progress = ((currentStep + 1) / steps.length) * 100

  const CurrentStepIcon = steps[currentStep].icon

  const availableCities = formData.state
    ? indianStatesAndCities[formData.state as keyof typeof indianStatesAndCities] || []
    : []

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-muted flex items-center justify-center p-4">
      <div className="w-full max-w-2xl space-y-6">
        {/* Progress Header */}
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-bold text-primary">Complete Your Profile</h1>
          <p className="text-muted-foreground">Help us find the perfect internships for you</p>
          <div className="space-y-2">
            <Progress value={progress} className="w-full" />
            <p className="text-sm text-muted-foreground">
              Step {currentStep + 1} of {steps.length}
            </p>
          </div>
        </div>

        {/* Step Content */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <CurrentStepIcon className="w-8 h-8 text-primary" />
              </div>
            </div>
            <CardTitle className="text-2xl">{steps[currentStep].title}</CardTitle>
            <CardDescription className="text-lg">{steps[currentStep].description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {currentStep === 0 && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fullName" className="text-base font-medium">
                      Full Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="fullName"
                      value={formData.fullName}
                      onChange={(e) => setFormData((prev) => ({ ...prev, fullName: e.target.value }))}
                      placeholder="Enter your full name"
                      className="h-12 text-base"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="age" className="text-base font-medium">
                      Age <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="age"
                      type="number"
                      min="16"
                      max="35"
                      value={formData.age}
                      onChange={(e) => setFormData((prev) => ({ ...prev, age: e.target.value }))}
                      placeholder="Enter your age"
                      className="h-12 text-base"
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="gender" className="text-base font-medium">
                      Gender <span className="text-destructive">*</span>
                    </Label>
                    <Select
                      value={formData.gender}
                      onValueChange={(value) => setFormData((prev) => ({ ...prev, gender: value }))}
                    >
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                        <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-base font-medium">
                      Phone Number <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                      placeholder="Enter your phone number"
                      className="h-12 text-base"
                      required
                    />
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  <span className="text-destructive">*</span> Required fields
                </p>
              </div>
            )}

            {currentStep === 1 && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="state" className="text-base font-medium">
                      State <span className="text-destructive">*</span>
                    </Label>
                    <Select
                      value={formData.state}
                      onValueChange={(value) => setFormData((prev) => ({ ...prev, state: value, city: "" }))}
                    >
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="Select your state" />
                      </SelectTrigger>
                      <SelectContent className="max-h-60">
                        {Object.keys(indianStatesAndCities).map((state) => (
                          <SelectItem key={state} value={state}>
                            {state}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="city" className="text-base font-medium">
                      City <span className="text-destructive">*</span>
                    </Label>
                    <Select
                      value={formData.city}
                      onValueChange={(value) => setFormData((prev) => ({ ...prev, city: value }))}
                      disabled={!formData.state}
                    >
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder={formData.state ? "Select your city" : "Select state first"} />
                      </SelectTrigger>
                      <SelectContent>
                        {availableCities.map((city) => (
                          <SelectItem key={city} value={city}>
                            {city}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  <span className="text-destructive">*</span> Required fields
                </p>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-base font-medium flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      Preferred Duration <span className="text-destructive">*</span>
                    </Label>
                    <Select
                      value={formData.preferredDuration}
                      onValueChange={(value) => setFormData((prev) => ({ ...prev, preferredDuration: value }))}
                    >
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="Select internship duration" />
                      </SelectTrigger>
                      <SelectContent>
                        {durationOptions.map((duration) => (
                          <SelectItem key={duration} value={duration}>
                            {duration}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-base font-medium flex items-center gap-2">
                      <Monitor className="w-4 h-4" />
                      Work Mode <span className="text-destructive">*</span>
                    </Label>
                    <Select
                      value={formData.preferredMode}
                      onValueChange={(value) => setFormData((prev) => ({ ...prev, preferredMode: value }))}
                    >
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="Select work mode preference" />
                      </SelectTrigger>
                      <SelectContent>
                        {modeOptions.map((mode) => (
                          <SelectItem key={mode} value={mode}>
                            {mode}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-base font-medium flex items-center gap-2">
                      <IndianRupee className="w-4 h-4" />
                      Stipend Expectation <span className="text-destructive">*</span>
                    </Label>
                    <Select
                      value={formData.stipendExpectation}
                      onValueChange={(value) => setFormData((prev) => ({ ...prev, stipendExpectation: value }))}
                    >
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="Select stipend range" />
                      </SelectTrigger>
                      <SelectContent>
                        {stipendOptions.map((stipend) => (
                          <SelectItem key={stipend} value={stipend}>
                            {stipend}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  <span className="text-destructive">*</span> All fields are required to help us match you with suitable
                  internships
                </p>
              </div>
            )}

            {/* Step 3: Education */}
            {currentStep === 3 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="education" className="text-base font-medium">
                    Educational Qualification <span className="text-destructive">*</span>
                  </Label>
                  <Select
                    value={formData.education}
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, education: value }))}
                  >
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder="Select your educational qualification" />
                    </SelectTrigger>
                    <SelectContent className="max-h-60">
                      {educationOptions.map((education) => (
                        <SelectItem key={education} value={education}>
                          {education}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <p className="text-sm text-muted-foreground">
                  Select your highest completed qualification or current studies.
                  <br />
                  <span className="text-destructive">*</span> This field is required
                </p>
              </div>
            )}

            {/* Step 4: Skills */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="space-y-4">
                  <Label className="text-base font-medium">
                    Select your skills <span className="text-destructive">*</span>
                  </Label>
                  <div className="flex flex-wrap gap-2">
                    {skillSuggestions.map((skill) => (
                      <Badge
                        key={skill}
                        variant={formData.skills.includes(skill) ? "default" : "outline"}
                        className="cursor-pointer px-3 py-2 text-sm hover:bg-primary/10"
                        onClick={() => handleSkillToggle(skill)}
                      >
                        {skill}
                        {formData.skills.includes(skill) && <CheckCircle className="w-3 h-3 ml-1" />}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-base font-medium">Add custom skill</Label>
                  <div className="flex gap-2">
                    <Input
                      value={formData.customSkill}
                      onChange={(e) => setFormData((prev) => ({ ...prev, customSkill: e.target.value }))}
                      placeholder="Enter a skill not listed above"
                      className="h-10"
                      onKeyPress={(e) => e.key === "Enter" && handleAddCustomSkill()}
                    />
                    <Button onClick={handleAddCustomSkill} variant="outline" size="sm">
                      Add
                    </Button>
                  </div>
                </div>

                {formData.skills.length > 0 && (
                  <div className="space-y-2">
                    <Label className="text-base font-medium">Selected skills ({formData.skills.length})</Label>
                    <div className="flex flex-wrap gap-2">
                      {formData.skills.map((skill) => (
                        <Badge key={skill} variant="default" className="px-3 py-1">
                          {skill}
                          <button
                            onClick={() => handleSkillToggle(skill)}
                            className="ml-2 text-primary-foreground/70 hover:text-primary-foreground"
                          >
                            ×
                          </button>
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
                <p className="text-sm text-muted-foreground">
                  <span className="text-destructive">*</span> Please select at least one skill
                </p>
              </div>
            )}

            {/* Step 5: Interests */}
            {currentStep === 5 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-base font-medium">
                    Domain Interests ({formData.interests.length}/5) <span className="text-destructive">*</span>
                  </Label>
                  <p className="text-sm text-muted-foreground">Choose up to 5 domains that interest you most</p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {domains.map((domain) => (
                    <Button
                      key={domain}
                      variant={formData.interests.includes(domain) ? "default" : "outline"}
                      className="h-auto p-4 text-left justify-start"
                      onClick={() => handleInterestToggle(domain)}
                      disabled={!formData.interests.includes(domain) && formData.interests.length >= 5}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">{domain}</span>
                        {formData.interests.includes(domain) && <CheckCircle className="w-4 h-4" />}
                      </div>
                    </Button>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">
                  <span className="text-destructive">*</span> Please select at least one domain interest
                </p>
              </div>
            )}

            {/* Step 6: Experience */}
            {currentStep === 6 && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="experience" className="text-base font-medium">
                    Prior Experience (Optional)
                  </Label>
                  <Textarea
                    id="experience"
                    value={formData.experience}
                    onChange={(e) => setFormData((prev) => ({ ...prev, experience: e.target.value }))}
                    placeholder="Describe any work experience, internships, projects, volunteer work, or relevant activities..."
                    className="min-h-32 text-base"
                  />
                </div>
                <p className="text-sm text-muted-foreground">
                  Include any relevant experience, even if it's not formal employment. Projects, volunteer work, and
                  leadership roles all count!
                </p>
              </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between pt-6">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentStep === 0}
                className="gap-2 bg-transparent"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </Button>

              {currentStep === steps.length - 1 ? (
                <Button onClick={handleComplete} disabled={isLoading} className="gap-2">
                  {isLoading ? <LoadingSpinner size="sm" /> : <CheckCircle className="w-4 h-4" />}
                  Complete Profile
                </Button>
              ) : (
                <Button onClick={handleNext} disabled={!canProceed()} className="gap-2">
                  Next
                  <ChevronRight className="w-4 h-4" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
