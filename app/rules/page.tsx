"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp, Shield, Clock, Users, BookOpen, Heart, Star } from "lucide-react"

const RulesPage = () => {
  const [openSections, setOpenSections] = useState<string[]>(["general"])

  const toggleSection = (sectionId: string) => {
    setOpenSections((prev) => (prev.includes(sectionId) ? prev.filter((id) => id !== sectionId) : [...prev, sectionId]))
  }

  const ruleCategories = [
    {
      id: "general",
      title: "General Conduct",
      icon: <Shield className="h-6 w-6" />,
      color: "bg-warm-green",
      rules: [
        "Treat all members of the school community with respect and kindness",
        "Use appropriate language at all times",
        "Follow the dress code guidelines",
        "Keep the school environment clean and organized",
        "Report any safety concerns immediately to staff",
        "Respect school property and materials",
      ],
    },
    {
      id: "attendance",
      title: "Attendance & Punctuality",
      icon: <Clock className="h-6 w-6" />,
      color: "bg-soft-blue",
      rules: [
        "Arrive at school on time (8:00 AM)",
        "Notify the school office of any absences",
        "Provide medical certificates for extended absences",
        "Late arrivals must report to the office first",
        "Regular attendance is essential for academic success",
        "Vacation requests should be submitted in advance",
      ],
    },
    {
      id: "classroom",
      title: "Classroom Behavior",
      icon: <BookOpen className="h-6 w-6" />,
      color: "bg-sage",
      rules: [
        "Listen actively when others are speaking",
        "Raise your hand before speaking",
        "Work quietly and respect others' concentration",
        "Take care of classroom materials",
        "Clean up after yourself",
        "Follow the ground rules established by your teacher",
      ],
    },
    {
      id: "social",
      title: "Social Interactions",
      icon: <Users className="h-6 w-6" />,
      color: "bg-terracotta",
      rules: [
        "Include others in activities and games",
        "Use peaceful conflict resolution",
        "Ask for help when needed",
        "Offer help to others when appropriate",
        "Respect personal space and boundaries",
        "Celebrate diversity and differences",
      ],
    },
    {
      id: "safety",
      title: "Safety Guidelines",
      icon: <Heart className="h-6 w-6" />,
      color: "bg-red-500",
      rules: [
        "Walk, don't run, in hallways and classrooms",
        "Use playground equipment properly",
        "Keep hands, feet, and objects to yourself",
        "Follow emergency procedures",
        "Report injuries or accidents immediately",
        "Stay in designated areas during breaks",
      ],
    },
    {
      id: "academic",
      title: "Academic Integrity",
      icon: <Star className="h-6 w-6" />,
      color: "bg-purple-500",
      rules: [
        "Complete your own work honestly",
        "Give credit to sources when appropriate",
        "Ask for clarification when confused",
        "Submit assignments on time",
        "Take responsibility for your learning",
        "Seek help from teachers when struggling",
      ],
    },
  ]

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 gradient-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
              School <span className="text-gradient">Rules</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our guidelines help create a safe, respectful, and nurturing environment where every child can thrive.
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Creating a Positive Learning Environment</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              At Montossorian School, our rules are designed to foster independence, respect, and responsibility. These
              guidelines help create an environment where children can explore, learn, and grow while developing
              important social and emotional skills.
            </p>
          </div>
        </div>
      </section>

      {/* Rules Categories */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {ruleCategories.map((category, index) => (
              <div
                key={category.id}
                className="bg-white rounded-2xl shadow-lg overflow-hidden"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <button
                  onClick={() => toggleSection(category.id)}
                  className="w-full p-6 flex items-center justify-between hover:bg-gray-50 transition-colors duration-300"
                >
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 ${category.color} text-white rounded-lg`}>{category.icon}</div>
                    <h3 className="text-xl font-semibold text-gray-800">{category.title}</h3>
                  </div>
                  <div className="text-gray-400">
                    {openSections.includes(category.id) ? (
                      <ChevronUp className="h-6 w-6" />
                    ) : (
                      <ChevronDown className="h-6 w-6" />
                    )}
                  </div>
                </button>

                {openSections.includes(category.id) && (
                  <div className="px-6 pb-6 animate-slide-up">
                    <div className="border-t pt-6">
                      <ul className="space-y-3">
                        {category.rules.map((rule, ruleIndex) => (
                          <li key={ruleIndex} className="flex items-start space-x-3">
                            <div className="flex-shrink-0 w-2 h-2 bg-warm-green rounded-full mt-2"></div>
                            <span className="text-gray-700">{rule}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Positive Discipline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Positive Discipline Approach</h2>
              <p className="text-lg text-gray-600 mb-6">
                We believe in positive discipline that teaches rather than punishes. Our approach focuses on:
              </p>
              <ul className="space-y-4">
                {[
                  "Natural and logical consequences",
                  "Problem-solving and conflict resolution",
                  "Restorative practices",
                  "Building intrinsic motivation",
                  "Developing self-regulation skills",
                  "Fostering empathy and understanding",
                ].map((item, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-warm-green rounded-full"></div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gradient-to-br from-primary-beige to-cream p-8 rounded-2xl">
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">Our Philosophy</h3>
              <p className="text-gray-600 italic">
                "Discipline is not about punishment; it's about teaching children to make good choices and understand
                the impact of their actions on themselves and others. We guide children toward self-discipline through
                understanding, respect, and clear expectations."
              </p>
              <div className="mt-6 text-right">
                <span className="text-warm-green font-semibold">- Montossorian Teaching Team</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Parent Partnership */}
      <section className="py-20 gradient-bg">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">Partnership with Parents</h2>
          <p className="text-xl text-gray-600 mb-8">
            We believe that consistency between home and school creates the best environment for children. We encourage
            parents to reinforce these values at home and maintain open communication with our staff.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {[
              {
                title: "Communication",
                description: "Regular updates on your child's progress and behavior",
                icon: "💬",
              },
              {
                title: "Consistency",
                description: "Aligned expectations between home and school",
                icon: "🤝",
              },
              {
                title: "Support",
                description: "Resources and guidance for positive parenting",
                icon: "🌟",
              },
            ].map((item, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-lg">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact for Questions */}
      <section className="py-20 bg-soft-blue">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-white mb-6">Questions About Our Rules?</h2>
          <p className="text-xl text-white/90 mb-8">
            We're here to help clarify any questions you may have about our school policies and procedures.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-white text-soft-blue rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
          >
            Contact Us
          </a>
        </div>
      </section>
    </div>
  )
}

export default RulesPage
