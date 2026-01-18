import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  CheckCircle2,
  Shield,
  Globe,
  FileCheck,
  ClipboardCheck,
  Lightbulb,
  Clock,
  Users,
  Heart,
  Stethoscope,
  Brain,
  Activity,
  Eye,
  Pill,
  ArrowRight,
  Star,
  Award,
  Phone,
  Video,
  MessageCircle,
  Calendar,
  Sparkles,
  Zap,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      <Header />

      {/* Hero Section - Modern and Dynamic */}
      <section className="relative pt-32 pb-24 px-4 lg:px-8 gradient-mesh">
        {/* Decorative Elements */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse-glow" />

        <div className="container mx-auto max-w-7xl relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 animate-slide-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="text-sm font-semibold text-primary">Your Health, Our Global Expertise</span>
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-primary leading-tight text-balance">
                World-Class Healthcare{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                  At Your Fingertips
                </span>
              </h1>

              <p className="text-xl text-foreground/80 leading-relaxed max-w-xl">
                Connect with US board-certified specialists and local doctors for personalized concierge care—anytime,
                anywhere.
              </p>

              <div className="flex flex-wrap gap-4 pt-6">
                <Button size="lg" className="group shadow-lg shadow-primary/25" asChild>
                  <Link href="/appointment">
                    Get Started Today
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="border-2 bg-transparent" asChild>
                  <Link href="/second-opinion">
                    <Video className="mr-2 h-5 w-5" />
                    Request Second Opinion
                  </Link>
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap gap-6 pt-8">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full bg-primary/20 border-2 border-white flex items-center justify-center"
                      >
                        <Star className="h-4 w-4 text-primary fill-primary" />
                      </div>
                    ))}
                  </div>
                  <span className="text-sm font-medium text-foreground">2,500+ Patients Served</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="h-6 w-6 text-secondary" />
                  <span className="text-sm font-medium text-foreground">US Board-Certified</span>
                </div>
              </div>
            </div>

            {/* Hero Image with Floating Logo */}
            <div className="relative animate-float">
              <div className="relative">
                {/* Floating Logo */}
                <div className="absolute -top-8 -left-8 z-20">
                  <div className="relative w-32 h-32 animate-pulse-glow">
                    <Image
                      src="/logo.png"
                      alt="Global Concierge Doctors"
                      width={128}
                      height={128}
                      className="drop-shadow-2xl"
                    />
                  </div>
                </div>

                {/* Main Image Card */}
                <Card className="overflow-hidden border-2 shadow-2xl">
                  <div className="relative h-[500px]">
                    <img
                      src="/professional-doctor-on-video-call-with-patient-tel.jpg"
                      alt="Telemedicine consultation"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                    {/* Floating Stats Cards */}
                    <div className="absolute bottom-6 left-6 right-6 flex gap-3">
                      <div className="flex-1 glass-effect rounded-xl p-4">
                        <Phone className="h-6 w-6 text-primary mb-2" />
                        <p className="text-2xl font-bold text-foreground">24/7</p>
                        <p className="text-xs text-foreground/70">Available</p>
                      </div>
                      <div className="flex-1 glass-effect rounded-xl p-4">
                        <Users className="h-6 w-6 text-secondary mb-2" />
                        <p className="text-2xl font-bold text-foreground">50+</p>
                        <p className="text-xs text-foreground/70">Specialists</p>
                      </div>
                      <div className="flex-1 glass-effect rounded-xl p-4">
                        <Globe className="h-6 w-6 text-accent mb-2" />
                        <p className="text-2xl font-bold text-foreground">Global</p>
                        <p className="text-xs text-foreground/70">Access</p>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges - Redesigned as Bento Grid */}
      <section className="py-20 px-4 lg:px-8 bg-background">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 hover:border-primary/50">
              <CardContent className="p-8">
                <div className="mb-6 relative">
                  <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Shield className="h-10 w-10 text-primary" />
                  </div>
                  <Zap className="absolute -top-2 -right-2 h-6 w-6 text-secondary animate-pulse" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">US Board-Certified Excellence</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Expert care from America's top medical professionals with proven track records
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 hover:border-secondary/50">
              <CardContent className="p-8">
                <div className="mb-6 relative">
                  <div className="w-20 h-20 rounded-2xl bg-secondary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <CheckCircle2 className="h-10 w-10 text-secondary" />
                  </div>
                  <Zap className="absolute -top-2 -right-2 h-6 w-6 text-primary animate-pulse" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">HIPAA-Level Security</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Military-grade encryption protecting your sensitive medical information
                </p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 hover:border-accent/50">
              <CardContent className="p-8">
                <div className="mb-6 relative">
                  <div className="w-20 h-20 rounded-2xl bg-accent/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Globe className="h-10 w-10 text-accent" />
                  </div>
                  <Zap className="absolute -top-2 -right-2 h-6 w-6 text-secondary animate-pulse" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">Globally Trusted Network</h3>
                <p className="text-muted-foreground leading-relaxed">
                  International patients trust us for American healthcare standards worldwide
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Bento Grid */}
      <section className="py-24 px-4 lg:px-8 bg-muted/30">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-semibold text-primary">Our Services</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 text-balance">
              Comprehensive Healthcare Solutions
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From virtual consultations to expert second opinions, we provide everything you need for optimal health
            </p>
          </div>

          {/* Bento Grid Layout */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
            {/* Large Feature Card */}
            <Card className="md:col-span-2 lg:row-span-2 overflow-hidden group hover:shadow-2xl transition-all duration-300 border-2">
              <CardContent className="p-0 h-full">
                <div className="relative h-full">
                  <img
                    src="/modern-medical-team-consulting-with-patient-in-pro.jpg"
                    alt="Medical consultation"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent opacity-90" />
                  <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                    <Video className="h-12 w-12 mb-4" />
                    <h3 className="text-3xl font-bold mb-4 text-balance">Virtual Telemedicine Consultations</h3>
                    <p className="text-lg mb-6 leading-relaxed opacity-90">
                      Connect with board-certified specialists from anywhere. Get expert medical advice through secure
                      video calls, receive prescriptions, and manage your health remotely.
                    </p>
                    <Button variant="secondary" size="lg" className="w-fit group" asChild>
                      <Link href="/telemedicine">
                        Learn More
                        <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Second Opinion Card */}
            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 bg-gradient-to-br from-secondary/5 to-accent/5">
              <CardContent className="p-8 h-full flex flex-col">
                <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <FileCheck className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3 text-balance">Medical Second Opinion</h3>
                <p className="text-muted-foreground leading-relaxed mb-6 flex-1">
                  Get a comprehensive review from US specialists to confirm diagnosis and explore treatment options
                </p>
                <Button variant="outline" className="w-fit group bg-transparent" asChild>
                  <Link href="/second-opinion">
                    Request Now
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Preventive Care */}
            <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 bg-gradient-to-br from-accent/5 to-primary/5">
              <CardContent className="p-8 h-full flex flex-col">
                <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Heart className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">Preventive Care Programs</h3>
                <p className="text-muted-foreground leading-relaxed mb-6 flex-1">
                  Personalized health plans to keep you healthy and prevent future complications
                </p>
                <Button variant="outline" className="w-fit group bg-transparent" asChild>
                  <Link href="/preventive">
                    Explore Plans
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* 24/7 Support */}
            <Card className="md:col-span-2 group hover:shadow-xl transition-all duration-300 border-2 bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5">
              <CardContent className="p-8 flex items-center gap-8">
                <div className="flex-shrink-0">
                  <div className="w-24 h-24 rounded-3xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <MessageCircle className="h-12 w-12 text-primary" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-foreground mb-3">24/7 Medical Support</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Round-the-clock access to healthcare professionals for urgent questions and ongoing care management
                  </p>
                  <Button variant="default" className="group" asChild>
                    <Link href="/support">
                      Contact Support
                      <Phone className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/modern-medical-team-consulting-with-patient-in-pro.jpg"
                alt="Medical consultation"
                className="w-full h-auto rounded-2xl shadow-lg"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-primary text-balance">
                About Global Concierge Doctors
              </h2>
              <p className="text-lg text-foreground leading-relaxed">
                Global Concierge Doctors provides highly personalized concierge medical care consistent with American
                healthcare standards, combining local licensed physicians with expert US-trained specialists through our
                partner MyAmericanDoctor.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our comprehensive approach ensures you receive world-class healthcare guidance no matter where you are.
                We bridge the gap between local accessibility and international medical expertise, giving you confidence
                in every health decision.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Medical Second Opinion */}
      <section className="py-20 px-4 lg:px-8 bg-muted/30">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 text-balance">
              What is a Medical Second Opinion?
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              A medical second opinion involves an independent review of your diagnosis and treatment plan by a top US
              specialist, helping you make informed healthcare decisions, especially for chronic or serious conditions.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardContent className="pt-8 pb-8 text-center space-y-4">
                <FileCheck className="h-14 w-14 text-primary mx-auto" />
                <h3 className="text-xl font-semibold text-foreground">Diagnosis Review</h3>
                <p className="text-muted-foreground">
                  Expert validation of your current diagnosis from US board-certified specialists
                </p>
              </CardContent>
            </Card>
            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardContent className="pt-8 pb-8 text-center space-y-4">
                <ClipboardCheck className="h-14 w-14 text-primary mx-auto" />
                <h3 className="text-xl font-semibold text-foreground">Treatment Validation</h3>
                <p className="text-muted-foreground">
                  Comprehensive review of proposed treatment plans and alternative options
                </p>
              </CardContent>
            </Card>
            <Card className="border-2 hover:border-primary/50 transition-colors">
              <CardContent className="pt-8 pb-8 text-center space-y-4">
                <Lightbulb className="h-14 w-14 text-primary mx-auto" />
                <h3 className="text-xl font-semibold text-foreground">Expert Recommendations</h3>
                <p className="text-muted-foreground">
                  Personalized guidance and insights from leading medical professionals
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Concierge Medicine Explained */}
      <section className="py-20 px-4 lg:px-8">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Concierge Medicine Explained</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardContent className="pt-6 pb-6 space-y-3">
                <Clock className="h-10 w-10 text-secondary" />
                <h3 className="text-lg font-semibold text-foreground">Longer Doctor Consultations</h3>
                <p className="text-sm text-muted-foreground">
                  Extended appointment times to fully address your health concerns
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 pb-6 space-y-3">
                <Users className="h-10 w-10 text-secondary" />
                <h3 className="text-lg font-semibold text-foreground">Dedicated Medical Team</h3>
                <p className="text-sm text-muted-foreground">
                  Personal healthcare team that knows your complete medical history
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 pb-6 space-y-3">
                <Heart className="h-10 w-10 text-secondary" />
                <h3 className="text-lg font-semibold text-foreground">Preventive Care Focus</h3>
                <p className="text-sm text-muted-foreground">
                  Proactive health management to prevent future complications
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 pb-6 space-y-3">
                <Pill className="h-10 w-10 text-secondary" />
                <h3 className="text-lg font-semibold text-foreground">Personalized Care Plans</h3>
                <p className="text-sm text-muted-foreground">
                  Customized diet and lifestyle guidance tailored to your needs
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 pb-6 space-y-3">
                <CheckCircle2 className="h-10 w-10 text-secondary" />
                <h3 className="text-lg font-semibold text-foreground">Priority Appointments</h3>
                <p className="text-sm text-muted-foreground">Quick access to your doctors when you need them most</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6 pb-6 space-y-3">
                <Activity className="h-10 w-10 text-secondary" />
                <h3 className="text-lg font-semibold text-foreground">Ongoing Follow-ups</h3>
                <p className="text-sm text-muted-foreground">Regular check-ins to monitor your health journey</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works - Modern Timeline */}
      <section className="py-24 px-4 lg:px-8 bg-background relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />

        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 mb-4">
              <Sparkles className="h-4 w-4 text-secondary" />
              <span className="text-sm font-semibold text-secondary">Simple Process</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">How It Works</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Getting world-class healthcare is easier than you think
            </p>
          </div>

          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent hidden lg:block" />

            <div className="space-y-16">
              {[
                {
                  step: "01",
                  title: "Create Your Account",
                  description:
                    "Sign up in minutes and securely upload your medical records through our HIPAA-compliant platform",
                  icon: Calendar,
                  bgColor: "bg-primary/10",
                  iconColor: "text-primary",
                  dotColor: "bg-primary",
                },
                {
                  step: "02",
                  title: "Connect with Specialists",
                  description:
                    "Get matched with US board-certified doctors and local physicians who understand your needs",
                  icon: Users,
                  bgColor: "bg-secondary/10",
                  iconColor: "text-secondary",
                  dotColor: "bg-secondary",
                },
                {
                  step: "03",
                  title: "Virtual Consultation",
                  description:
                    "Meet your medical team via secure video call at your convenience, from anywhere in the world",
                  icon: Video,
                  bgColor: "bg-accent/10",
                  iconColor: "text-accent",
                  dotColor: "bg-accent",
                },
                {
                  step: "04",
                  title: "Personalized Care Plan",
                  description:
                    "Receive a comprehensive treatment plan tailored specifically to your health goals and conditions",
                  icon: ClipboardCheck,
                  bgColor: "bg-primary/10",
                  iconColor: "text-primary",
                  dotColor: "bg-primary",
                },
                {
                  step: "05",
                  title: "Ongoing Support",
                  description:
                    "Enjoy continuous monitoring, follow-ups, and 24/7 access to your dedicated healthcare team",
                  icon: Heart,
                  bgColor: "bg-secondary/10",
                  iconColor: "text-secondary",
                  dotColor: "bg-secondary",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-8 ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? "lg:text-right" : "lg:text-left"}`}>
                    <Card className="inline-block hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2">
                      <CardContent className="p-8">
                        <div
                          className={`flex items-start gap-4 ${index % 2 === 0 ? "lg:flex-row-reverse" : "lg:flex-row"}`}
                        >
                          <div className="flex-shrink-0">
                            <div className={`w-16 h-16 rounded-2xl ${item.bgColor} flex items-center justify-center`}>
                              <item.icon className={`h-8 w-8 ${item.iconColor}`} />
                            </div>
                          </div>
                          <div className={index % 2 === 0 ? "lg:text-right" : "lg:text-left"}>
                            <div className="text-4xl font-bold text-muted-foreground/20 mb-2">{item.step}</div>
                            <h3 className="text-2xl font-bold text-foreground mb-3">{item.title}</h3>
                            <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Center Dot */}
                  <div className="flex-shrink-0 hidden lg:block">
                    <div className={`w-6 h-6 rounded-full ${item.dotColor} border-4 border-background shadow-lg`} />
                  </div>

                  <div className="flex-1 hidden lg:block" />
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-16">
            <Button size="lg" className="shadow-lg" asChild>
              <Link href="/how-it-works">
                View Detailed Process
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Specialties - Modern Grid */}
      <section className="py-24 px-4 lg:px-8 bg-gradient-to-b from-muted/30 to-background">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">Medical Specialties</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Access to top specialists across all major medical fields
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <Card className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer border-2 bg-gradient-to-br from-red-500/10 to-pink-500/10">
              <CardContent className="pt-10 pb-10 text-center space-y-4">
                <div className="relative inline-block">
                  <div className="absolute inset-0 bg-primary/20 blur-xl group-hover:bg-primary/30 transition-all" />
                  <Heart className="h-14 w-14 text-primary mx-auto relative z-10 group-hover:scale-110 transition-transform" />
                </div>
                <p className="font-bold text-foreground">Cardiology</p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer border-2 bg-gradient-to-br from-purple-500/10 to-indigo-500/10">
              <CardContent className="pt-10 pb-10 text-center space-y-4">
                <div className="relative inline-block">
                  <div className="absolute inset-0 bg-primary/20 blur-xl group-hover:bg-primary/30 transition-all" />
                  <Brain className="h-14 w-14 text-primary mx-auto relative z-10 group-hover:scale-110 transition-transform" />
                </div>
                <p className="font-bold text-foreground">Neurology</p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer border-2 bg-gradient-to-br from-blue-500/10 to-cyan-500/10">
              <CardContent className="pt-10 pb-10 text-center space-y-4">
                <div className="relative inline-block">
                  <div className="absolute inset-0 bg-primary/20 blur-xl group-hover:bg-primary/30 transition-all" />
                  <Activity className="h-14 w-14 text-primary mx-auto relative z-10 group-hover:scale-110 transition-transform" />
                </div>
                <p className="font-bold text-foreground">Oncology</p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer border-2 bg-gradient-to-br from-teal-500/10 to-green-500/10">
              <CardContent className="pt-10 pb-10 text-center space-y-4">
                <div className="relative inline-block">
                  <div className="absolute inset-0 bg-primary/20 blur-xl group-hover:bg-primary/30 transition-all" />
                  <Stethoscope className="h-14 w-14 text-primary mx-auto relative z-10 group-hover:scale-110 transition-transform" />
                </div>
                <p className="font-bold text-foreground">Nephrology</p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer border-2 bg-gradient-to-br from-yellow-500/10 to-orange-500/10">
              <CardContent className="pt-10 pb-10 text-center space-y-4">
                <div className="relative inline-block">
                  <div className="absolute inset-0 bg-primary/20 blur-xl group-hover:bg-primary/30 transition-all" />
                  <Eye className="h-14 w-14 text-primary mx-auto relative z-10 group-hover:scale-110 transition-transform" />
                </div>
                <p className="font-bold text-foreground">Ophthalmology</p>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer border-2 bg-gradient-to-br from-primary/10 to-secondary/10">
              <CardContent className="pt-10 pb-10 text-center space-y-4">
                <div className="relative inline-block">
                  <div className="absolute inset-0 bg-primary/20 blur-xl group-hover:bg-primary/30 transition-all" />
                  <Pill className="h-14 w-14 text-primary mx-auto relative z-10 group-hover:scale-110 transition-transform" />
                </div>
                <p className="font-bold text-foreground">Preventive</p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg" asChild>
              <Link href="/specialties">
                View All Specialties
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Partners & Affiliations */}
      <section className="py-20 px-4 lg:px-8 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Partners & Affiliations</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              We collaborate with hospitals, clinics, diagnostic centers, and specialist networks to deliver seamless
              global healthcare access.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="pt-8 pb-8 text-center space-y-4">
                <h3 className="text-xl font-semibold text-secondary">Affiliated Partners</h3>
                <p className="text-sm text-muted-foreground">
                  Leading healthcare institutions providing comprehensive medical services
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-8 pb-8 text-center space-y-4">
                <h3 className="text-xl font-semibold text-secondary">Associate Partners</h3>
                <p className="text-sm text-muted-foreground">
                  Trusted diagnostic centers and specialized medical facilities
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-8 pb-8 text-center space-y-4">
                <h3 className="text-xl font-semibold text-secondary">Consultation Partners</h3>
                <p className="text-sm text-muted-foreground">
                  Expert medical specialists providing second opinion services
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section - Bold and Modern */}
      <section className="py-24 px-4 lg:px-8 bg-gradient-to-br from-primary via-secondary to-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />

        <div className="container mx-auto max-w-5xl text-center relative z-10 text-white">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 mb-8">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-semibold">Start Your Health Journey Today</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 text-balance">
            Experience Healthcare Without Boundaries
          </h2>

          <p className="text-xl md:text-2xl mb-12 opacity-95 max-w-3xl mx-auto leading-relaxed">
            Join thousands of patients who trust Global Concierge Doctors for world-class medical care
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button
              size="lg"
              variant="secondary"
              className="bg-white text-primary hover:bg-white/90 shadow-2xl text-lg px-8 py-6 h-auto group"
              asChild
            >
              <Link href="/appointment">
                Schedule Consultation
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white/10 bg-transparent text-lg px-8 py-6 h-auto"
              asChild
            >
              <Link href="/contact">
                <Phone className="mr-2 h-5 w-5" />
                Talk to Our Team
              </Link>
            </Button>
          </div>

          <div className="mt-16 grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">2,500+</div>
              <div className="text-white/80">Happy Patients</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">50+</div>
              <div className="text-white/80">Specialists</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-2">24/7</div>
              <div className="text-white/80">Available Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-4 lg:px-8 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <Image src="/logo.png" alt="GCD Logo" width={48} height={48} />
                <h3 className="text-2xl font-bold">Global Concierge Doctors</h3>
              </div>
              <p className="text-primary-foreground/80 leading-relaxed mb-6">
                Personalized concierge medical care with global access to US specialists. Your health, our priority.
              </p>
              <div className="flex gap-4">
                <Button variant="secondary" size="sm" asChild>
                  <Link href="/appointment">Get Started</Link>
                </Button>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">Quick Links</h4>
              <ul className="space-y-3 text-primary-foreground/80">
                <li>
                  <Link href="/meet-our-team" className="hover:text-white transition-colors">
                    Meet Our Team
                  </Link>
                </li>
                <li>
                  <Link href="/how-it-works" className="hover:text-white transition-colors">
                    How It Works
                  </Link>
                </li>
                <li>
                  <Link href="/membership" className="hover:text-white transition-colors">
                    Membership Plans
                  </Link>
                </li>
                <li>
                  <Link href="/specialties" className="hover:text-white transition-colors">
                    Specialties
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-4">Legal & Support</h4>
              <ul className="space-y-3 text-primary-foreground/80">
                <li>
                  <Link href="/privacy" className="hover:text-white transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-white transition-colors">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-primary-foreground/20 text-center text-primary-foreground/60">
            <p>&copy; {new Date().getFullYear()} Global Concierge Doctors. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
