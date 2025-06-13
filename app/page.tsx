"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronRight, Users, Award, BookOpen, Heart, Play, ArrowRight } from "lucide-react"
import ScrollContainer from "@/components/scroll-container"

const HomePage = () => {
  const [counters, setCounters] = useState({ students: 0, staff: 0, years: 0 })

  useEffect(() => {
    const animateCounters = () => {
      const targets = { students: 450, staff: 35, years: 15 }
      const duration = 2000
      const steps = 60
      const stepTime = duration / steps

      let currentStep = 0
      const timer = setInterval(() => {
        currentStep++
        const progress = currentStep / steps

        setCounters({
          students: Math.floor(targets.students * progress),
          staff: Math.floor(targets.staff * progress),
          years: Math.floor(targets.years * progress),
        })

        if (currentStep >= steps) {
          clearInterval(timer)
          setCounters(targets)
        }
      }, stepTime)
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounters()
          observer.disconnect()
        }
      })
    })

    const statsSection = document.getElementById("stats-section")
    if (statsSection) observer.observe(statsSection)

    return () => observer.disconnect()
  }, [])

  const whyCards = [
    {
      icon: <Award className="h-8 w-8" />,
      title: "Expertise",
      description: "Certified Montessori educators with years of experience in child development.",
    },
    {
      icon: <BookOpen className="h-8 w-8" />,
      title: "Technology",
      description: "Modern learning tools integrated with traditional Montessori methods.",
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Customization",
      description: "Personalized learning paths tailored to each child's unique needs.",
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Results",
      description: "Proven track record of academic excellence and character development.",
    },
  ]

  const activities = [
    { name: "Art & Creativity", image: "/placeholder.svg?height=200&width=300" },
    { name: "Music & Movement", image: "/placeholder.svg?height=200&width=300" },
    { name: "Science Discovery", image: "/placeholder.svg?height=200&width=300" },
    { name: "Outdoor Learning", image: "/placeholder.svg?height=200&width=300" },
    { name: "Language Arts", image: "/placeholder.svg?height=200&width=300" },
    { name: "Coding & Robotics", image: "/placeholder.svg?height=200&width=300" },
    { name: "Cultural Studies", image: "/placeholder.svg?height=200&width=300" },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/placeholder.svg?height=1080&width=1920"
            alt="Montossorian School"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Welcome to <span className="text-gradient">Montossorian</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 animate-slide-up opacity-90">
            Excellence in Montessori Education in Addis Ababa, Ethiopia
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
            <Link
              href="/about"
              className="inline-flex items-center px-8 py-4 bg-warm-green text-white rounded-full font-semibold hover:bg-sage transition-all duration-300 transform hover:scale-105"
            >
              Learn More <ChevronRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-semibold hover:bg-white hover:text-gray-900 transition-all duration-300"
            >
              Enroll Now
            </Link>
          </div>
        </div>

        {/* Floating Play Button */}
        {/* <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce-slow">
          <button className="p-4 bg-white/20 backdrop-blur-md rounded-full hover:bg-white/30 transition-all duration-300">
            <Play className="h-8 w-8 text-white" />
          </button>
        </div> */}
      </section>

      {/* Why Montossorian Section */}
      <section className="py-20 gradient-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Why Choose <span className="text-gradient">Montossorian?</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We combine the proven Montessori method with modern educational innovations to create an exceptional
              learning environment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyCards.map((card, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg card-hover group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-warm-green mb-4 group-hover:text-soft-blue transition-colors duration-300">
                  {card.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-800">{card.title}</h3>
                <p className="text-gray-600">{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section id="stats-section" className="py-20 bg-warm-green">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center text-white">
            <div className="animate-float">
              <div className="text-5xl md:text-6xl font-bold mb-2">{counters.students}+</div>
              <div className="text-xl">Happy Students</div>
            </div>
            <div className="animate-float" style={{ animationDelay: "1s" }}>
              <div className="text-5xl md:text-6xl font-bold mb-2">{counters.staff}+</div>
              <div className="text-xl">Expert Staff</div>
            </div>
            <div className="animate-float" style={{ animationDelay: "2s" }}>
              <div className="text-5xl md:text-6xl font-bold mb-2">{counters.years}+</div>
              <div className="text-xl">Years of Excellence</div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder's Message */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-up">
              <h2 className="text-4xl font-bold text-gray-800 mb-6">A Message from Our Founder</h2>
              <p className="text-lg text-gray-600 mb-6">
                "At Montossorian School, we believe every child is unique and deserves an education that honors their
                individual journey. Our Montessori approach nurtures independence, creativity, and a lifelong love of
                learning."
              </p>
              <p className="text-lg text-gray-600 mb-8">
                "We are committed to providing a warm, supportive environment where children can explore, discover, and
                grow into confident, capable individuals ready to make a positive impact on the world."
              </p>
              <div className="flex items-center">
                <div className="mr-4">
                  <h4 className="font-semibold text-gray-800">Dr. Sarah Johnson</h4>
                  <p className="text-gray-600">Founder & Director</p>
                </div>
              </div>
            </div>
            <div className="animate-slide-up">
              <Image
                src="/placeholder.svg?height=500&width=400"
                alt="Founder"
                width={400}
                height={500}
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Co-curricular Activities */}
      <section className="py-20 gradient-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Co-curricular <span className="text-gradient">Activities</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-2">
              Beyond academics, we offer a rich variety of activities to develop well-rounded individuals.
            </p>
            <p className="text-sm text-gray-500 italic mb-8">Scroll to explore all activities</p>
          </div>

          <ScrollContainer className="space-x-6">
            {activities.map((activity, index) => (
              <div key={index} className="flex-shrink-0 w-80 bg-white rounded-2xl shadow-lg overflow-hidden card-hover">
                <Image
                  src={activity.image || "/placeholder.svg"}
                  alt={activity.name}
                  width={300}
                  height={200}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800">{activity.name}</h3>
                </div>
              </div>
            ))}
          </ScrollContainer>
        </div>
      </section>

      {/* Academic Focus */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Academic <span className="text-gradient">Excellence</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: "🔬", title: "Science" },
              { icon: "📚", title: "Literature" },
              { icon: "🧮", title: "Mathematics" },
              { icon: "🌍", title: "Geography" },
              { icon: "🎨", title: "Arts" },
              { icon: "🎵", title: "Music" },
              { icon: "💻", title: "Technology" },
              { icon: "🏃", title: "Physical Ed" },
            ].map((subject, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-2xl bg-gradient-to-br from-primary-beige to-cream hover:from-warm-green hover:to-sage transition-all duration-300 transform hover:scale-105 group"
              >
                <div className="text-4xl mb-4 group-hover:animate-bounce">{subject.icon}</div>
                <h3 className="font-semibold text-gray-800 group-hover:text-white transition-colors duration-300">
                  {subject.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-soft-blue">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Join Our Community?</h2>
          <p className="text-xl text-white/90 mb-8">
            Give your child the gift of exceptional education. Enroll today and watch them thrive.
          </p>
          <Link
            href="/register"
            className="inline-flex items-center px-8 py-4 bg-white text-soft-blue rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
          >
            Start Registration <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}

export default HomePage
