"use client"

import { useState } from "react"
import Image from "next/image"
import { X, ChevronLeft, ChevronRight } from "lucide-react"

const GalleryPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [lightboxImage, setLightboxImage] = useState<number | null>(null)

  const categories = [
    { id: "all", name: "All Photos" },
    { id: "classrooms", name: "Classrooms" },
    { id: "events", name: "Events" },
    { id: "students", name: "Students" },
    { id: "activities", name: "Activities" },
    { id: "facilities", name: "Facilities" },
  ]

  const galleryImages = [
    { id: 1, src: "/placeholder.svg?height=400&width=600", category: "classrooms", alt: "Modern Classroom" },
    { id: 2, src: "/placeholder.svg?height=400&width=600", category: "students", alt: "Students Learning" },
    { id: 3, src: "/placeholder.svg?height=400&width=600", category: "events", alt: "School Event" },
    { id: 4, src: "/placeholder.svg?height=400&width=600", category: "activities", alt: "Art Activity" },
    { id: 5, src: "/placeholder.svg?height=400&width=600", category: "facilities", alt: "Library" },
    { id: 6, src: "/placeholder.svg?height=400&width=600", category: "classrooms", alt: "Science Lab" },
    { id: 7, src: "/placeholder.svg?height=400&width=600", category: "students", alt: "Group Work" },
    { id: 8, src: "/placeholder.svg?height=400&width=600", category: "events", alt: "Graduation Day" },
    { id: 9, src: "/placeholder.svg?height=400&width=600", category: "activities", alt: "Music Class" },
    { id: 10, src: "/placeholder.svg?height=400&width=600", category: "facilities", alt: "Playground" },
    { id: 11, src: "/placeholder.svg?height=400&width=600", category: "classrooms", alt: "Math Corner" },
    { id: 12, src: "/placeholder.svg?height=400&width=600", category: "students", alt: "Reading Time" },
    { id: 13, src: "/placeholder.svg?height=400&width=600", category: "events", alt: "Sports Day" },
    { id: 14, src: "/placeholder.svg?height=400&width=600", category: "activities", alt: "Drama Club" },
    { id: 15, src: "/placeholder.svg?height=400&width=600", category: "facilities", alt: "Cafeteria" },
  ]

  const filteredImages =
    selectedCategory === "all" ? galleryImages : galleryImages.filter((img) => img.category === selectedCategory)

  const openLightbox = (imageId: number) => {
    setLightboxImage(imageId)
    document.body.style.overflow = "hidden"
  }

  const closeLightbox = () => {
    setLightboxImage(null)
    document.body.style.overflow = "unset"
  }

  const navigateLightbox = (direction: "prev" | "next") => {
    if (lightboxImage === null) return

    const currentIndex = filteredImages.findIndex((img) => img.id === lightboxImage)
    let newIndex

    if (direction === "prev") {
      newIndex = currentIndex > 0 ? currentIndex - 1 : filteredImages.length - 1
    } else {
      newIndex = currentIndex < filteredImages.length - 1 ? currentIndex + 1 : 0
    }

    setLightboxImage(filteredImages[newIndex].id)
  }

  const currentLightboxImage = filteredImages.find((img) => img.id === lightboxImage)

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 gradient-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
              Our <span className="text-gradient">Gallery</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore the vibrant life at Montossorian School through our photo gallery.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  selectedCategory === category.id
                    ? "bg-warm-green text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredImages.map((image, index) => (
              <div
                key={image.id}
                className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer"
                onClick={() => openLightbox(image.id)}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Image
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  width={600}
                  height={400}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                  <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-lg font-semibold">{image.alt}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxImage && currentLightboxImage && (
        <div className="fixed inset-0 z-50 lightbox-overlay flex items-center justify-center p-4">
          <div className="relative max-w-4xl max-h-full">
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 z-10 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors duration-300"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Navigation Buttons */}
            <button
              onClick={() => navigateLightbox("prev")}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors duration-300"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <button
              onClick={() => navigateLightbox("next")}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors duration-300"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            {/* Image */}
            <Image
              src={currentLightboxImage.src || "/placeholder.svg"}
              alt={currentLightboxImage.alt}
              width={800}
              height={600}
              className="max-w-full max-h-full object-contain rounded-lg"
            />

            {/* Image Caption */}
            <div className="absolute bottom-4 left-4 right-4 text-center">
              <p className="text-white text-lg font-semibold bg-black/50 rounded-lg px-4 py-2">
                {currentLightboxImage.alt}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Call to Action */}
      <section className="py-20 gradient-bg">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">Want to See More?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Schedule a visit to experience our vibrant learning environment firsthand.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-warm-green text-white rounded-full font-semibold hover:bg-sage transition-all duration-300 transform hover:scale-105"
          >
            Schedule a Visit
          </a>
        </div>
      </section>
    </div>
  )
}

export default GalleryPage
