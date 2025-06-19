"use client"

import { useState } from "react"
import Image from "next/image"
import { Target, Eye, Heart } from "lucide-react"

const AboutPage = () => {
  const [activeTab, setActiveTab] = useState("philosophy")

  const timelineEvents = [
    {
      year: "1999",
      title: "Foundation",
      description: "Montossorian School was founded with a vision to bring authentic Montessorian education to Ethiopia.",
    },
    {
      year: "2003",
      title: "First Graduation",
      description: "Our first class of students graduated, demonstrating exceptional academic and social development.",
    },
    {
      year: "2006",
      title: "Campus Expansion",
      description: "Expanded our facilities to include specialized learning environments and outdoor spaces.",
    },
    {
      year: "2008",
      title: "International Recognition",
      description: "Received accreditation from the International Montessorian Association.",
    },
    {
      year: "2012",
      title: "Digital Integration",
      description: "Successfully integrated modern technology while maintaining Montessorian principles.",
    },
    {
      year: "2014",
      title: "Excellence Award",
      description: "Recognized as the leading Montessorian institution in East Africa.",
    },
  ]

  const tabContent = {
    philosophy: {
      title: "Montessorian Philosophy",
      content:
        'The Montessorian method is based on scientific observations of children from birth to adulthood. Dr. Maria Montessorian discovered that experiential learning in this type of classroom led to a deeper understanding of language, mathematics, science, music, social interactions and much more. Most traditional educational approaches are teacher-centered with the adult "filling" the child with information. Montessorian education is child-centered, with the adult "following" the child.',
    },
    mission: {
      title: "Our Mission",
      content:
        "To provide an authentic Montessorian education that nurtures the whole child - intellectually, emotionally, socially, and physically. We are committed to fostering independence, creativity, and a lifelong love of learning in a prepared environment that respects each child's natural development.",
    },
    vision: {
      title: "Our Vision",
      content:
        "To be the premier educational institution in Ethiopia, recognized for excellence in Montessorian education and for developing confident, capable, and compassionate global citizens who will positively impact their communities and the world.",
    },
  }

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 gradient-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
              About <span className="text-gradient">Montossorian</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover our journey, philosophy, and commitment to excellence in Montessorian education.
            </p>
          </div>
        </div>
      </section>

      {/* About Maria Montessori Section */}
<section className="py-20 bg-white">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-12">
      <h2 className="text-4xl font-bold text-gray-800 mb-4">Who Was Maria Montessori?</h2>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto">
        The name <strong>Montossorian</strong> honors Dr. Maria Montessori, a visionary educator whose legacy continues to inspire schools around the world.
      </p>
    </div>

    <div className="flex flex-col md:flex-row items-center gap-12">
      <div className="w-full md:w-1/2">
        <img
          src="/Images/about/maria_montessori.jpg"
          alt="Maria Montessori"
          width={400}
          height={400}
          className="rounded-2xl shadow-2xl"
        />
      </div>
      <div className="w-full md:w-1/2 text-lg text-gray-700 leading-relaxed">
        <p className="mb-4">
          Dr. Maria Montessori was the first woman in Italy to become a physician. Her work with children led her to develop an educational method that respects the natural development of the child and promotes independence, freedom within limits, and hands-on learning.
        </p>
        <p className="mb-4">
          In 1907, she opened her first classroom, the *Casa dei Bambini*, in Rome. Her methods spread rapidly across the world, forming the foundation of thousands of Montessori schools. 
        </p>
        <p>
          At Montossorian School, we proudly carry forward her philosophy—creating nurturing environments where children grow into curious, confident, and compassionate individuals.
        </p>
      </div>
    </div>
  </div>
</section>


      {/* Timeline Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Our Journey</h2>
            <p className="text-xl text-gray-600">
              A timeline of growth, achievement, and dedication to educational excellence.
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-warm-green"></div>

            {timelineEvents.map((event, index) => (
              <div
                key={index}
                className={`flex items-center mb-12 ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
              >
                <div className={`w-1/2 ${index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"}`}>
                  <div className="bg-white p-6 rounded-2xl shadow-lg card-hover">
                    <div className="text-2xl font-bold text-warm-green mb-2">{event.year}</div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-3">{event.title}</h3>
                    <p className="text-gray-600">{event.description}</p>
                  </div>
                </div>

                {/* Timeline dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-warm-green rounded-full border-4 border-white shadow-lg"></div>

                <div className="w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy, Mission, Vision Tabs */}
      <section className="py-20 gradient-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            {/* Tab Navigation */}
            <div className="flex border-b">
              {Object.keys(tabContent).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-4 px-6 text-center font-semibold transition-all duration-300 ${
                    activeTab === tab ? "bg-warm-green text-white" : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {tabContent[tab as keyof typeof tabContent].title}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="p-8">
              <div className="animate-fade-in">
                <div className="flex items-center mb-6">
                  {activeTab === "philosophy" && <Heart className="h-8 w-8 text-warm-green mr-3" />}
                  {activeTab === "mission" && <Target className="h-8 w-8 text-warm-green mr-3" />}
                  {activeTab === "vision" && <Eye className="h-8 w-8 text-warm-green mr-3" />}
                  <h3 className="text-2xl font-bold text-gray-800">
                    {tabContent[activeTab as keyof typeof tabContent].title}
                  </h3>
                </div>
                <p className="text-lg text-gray-600 leading-relaxed">
                  {tabContent[activeTab as keyof typeof tabContent].content}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Our Core Values</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Respect",
                description: "We respect each child as a unique individual with their own learning style and pace.",
                icon: "🤝",
              },
              {
                title: "Independence",
                description: "We foster self-reliance and confidence through carefully prepared environments.",
                icon: "🌟",
              },
              {
                title: "Community",
                description: "We build strong partnerships between children, families, and educators.",
                icon: "🏘️",
              },
              {
                title: "Excellence",
                description: "We strive for the highest standards in education and character development.",
                icon: "🏆",
              },
              {
                title: "Innovation",
                description: "We embrace new ideas while honoring traditional Montessorian principles.",
                icon: "💡",
              },
              {
                title: "Compassion",
                description: "We cultivate empathy, kindness, and understanding in all our interactions.",
                icon: "❤️",
              },
            ].map((value, index) => (
              <div
                key={index}
                className="text-center p-8 rounded-2xl bg-gradient-to-br from-primary-beige to-cream card-hover"
              >
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Preview */}
      <section className="py-20 gradient-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Meet Our Leadership</h2>
            <p className="text-xl text-gray-600">Dedicated professionals committed to your child's success.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Mr Yonas ",
                role: "Founder & Director",
                image: "/placeholder.svg?height=300&width=300",
              },
              {
                name: "Ms. Abinet Mengesha",
                role: "Founder & Director",
                image: "/placeholder.svg?height=300&width=300",
              },
              {
                name: "Solomon Negash",
                role: "Executive Director",
                image: "/placeholder.svg?height=300&width=300",
              },
              
            ].map((member, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-6 overflow-hidden rounded-2xl">
                  <Image
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    width={300}
                    height={300}
                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-warm-green/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{member.name}</h3>
                <p className="text-gray-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage
