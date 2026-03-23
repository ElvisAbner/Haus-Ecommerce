import { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, Briefcase } from "lucide-react"

export const metadata: Metadata = {
  title: "Careers",
  description: "Join the HAUS team. Explore career opportunities in design, retail, and operations.",
}

const jobListings = [
  {
    id: 1,
    title: "Senior Product Designer",
    department: "Design",
    location: "New York, NY",
    type: "Full-time",
    description: "We're looking for a Senior Product Designer to help shape the future of our digital experience. You'll work closely with engineering and product teams to create intuitive, beautiful interfaces.",
    requirements: [
      "5+ years of product design experience",
      "Strong portfolio demonstrating UX/UI work",
      "Experience with Figma and design systems",
      "Excellent communication skills",
    ],
  },
  {
    id: 2,
    title: "E-commerce Manager",
    department: "Operations",
    location: "Remote",
    type: "Full-time",
    description: "Lead our e-commerce operations and drive growth through data-driven strategies. You'll oversee merchandising, conversion optimization, and customer experience initiatives.",
    requirements: [
      "3+ years in e-commerce management",
      "Experience with Shopify or similar platforms",
      "Strong analytical and problem-solving skills",
      "Track record of driving revenue growth",
    ],
  },
  {
    id: 3,
    title: "Retail Associate",
    department: "Retail",
    location: "Los Angeles, CA",
    type: "Part-time",
    description: "Join our flagship store team and help customers discover the perfect pieces for their homes. Ideal for design enthusiasts who love connecting with people.",
    requirements: [
      "1+ years retail experience preferred",
      "Passion for home design and interiors",
      "Excellent customer service skills",
      "Flexible availability including weekends",
    ],
  },
]

const benefits = [
  "Competitive salary and equity",
  "Health, dental, and vision insurance",
  "Unlimited PTO policy",
  "Employee discount on all products",
  "Professional development budget",
  "Hybrid work environment",
]

export default function CareersPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
          Join Our Team
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
          Help us shape the future of home design. We're building a team of
          passionate individuals who believe in the power of beautiful spaces.
        </p>
      </div>

      {/* Why HAUS */}
      <section className="mt-16">
        <h2 className="text-2xl font-semibold tracking-tight">Why HAUS?</h2>
        <p className="mt-4 max-w-3xl text-muted-foreground leading-relaxed">
          At HAUS, we're more than a home goods company—we're a community of
          designers, makers, and dreamers united by a shared vision of curated
          living. We believe that great design should be accessible, and that
          the spaces we inhabit shape who we become.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <div
              key={benefit}
              className="flex items-center gap-3 rounded-lg border p-4"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-foreground text-background text-sm font-medium">
                &#10003;
              </div>
              <span className="text-sm">{benefit}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Open Positions */}
      <section className="mt-16">
        <h2 className="text-2xl font-semibold tracking-tight">Open Positions</h2>
        <div className="mt-8 space-y-6">
          {jobListings.map((job) => (
            <Card key={job.id}>
              <CardHeader>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <CardTitle className="text-xl">{job.title}</CardTitle>
                    <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Briefcase className="h-4 w-4" />
                        {job.department}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {job.type}
                      </span>
                    </div>
                  </div>
                  <Badge variant="secondary">{job.department}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">{job.description}</p>
                <div>
                  <p className="text-sm font-medium">Requirements:</p>
                  <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
                    {job.requirements.map((req, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
                <Button>Apply Now</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Don't see a fit? */}
      <section className="mt-16 rounded-lg border bg-muted/30 p-8 text-center">
        <h2 className="text-xl font-semibold">Don't see the right role?</h2>
        <p className="mt-2 text-muted-foreground">
          We're always looking for talented people. Send us your resume and
          we'll keep you in mind for future opportunities.
        </p>
        <Button variant="outline" className="mt-4">
          Send General Application
        </Button>
      </section>
    </div>
  )
}
