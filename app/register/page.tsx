"use client"

import type React from "react"

import { useState } from "react"
import { ChevronRight, ChevronLeft, CheckCircle, User, GraduationCap, FileText, CreditCard } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

const RegisterPage = () => {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    // Student Information
    studentName: "",
    dateOfBirth: "",
    gender: "",
    previousSchool: "",
    gradeApplying: "",

    // Parent Information
    parentName: "",
    relationship: "",
    email: "",
    phone: "",
    address: "",
    occupation: "",

    // Emergency Contact
    emergencyName: "",
    emergencyPhone: "",
    emergencyRelationship: "",

    // Additional Information
    medicalConditions: "",
    allergies: "",
    specialNeeds: "",
    additionalComments: "",
  })

  const totalSteps = 4

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    alert("Registration submitted successfully!")
  }

  const stepIcons = [
    <User key="1" className="h-4 w-4 md:h-6 md:w-6" />,
    <GraduationCap key="2" className="h-4 w-4 md:h-6 md:w-6" />,
    <FileText key="3" className="h-4 w-4 md:h-6 md:w-6" />,
    <CreditCard key="4" className="h-4 w-4 md:h-6 md:w-6" />,
  ]

  const stepTitles = ["Student Info", "Parent Info", "Additional Details", "Review & Submit"]
  const stepFullTitles = ["Student Information", "Parent Information", "Additional Details", "Review & Submit"]

  return (
    <div className="min-h-screen pt-16 bg-gray-50">
      {/* Hero Section */}
      <section className="py-12 gradient-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            Student <span className="text-gradient">Registration</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600">
            Join our community of learners. Complete the registration process to secure your child's place.
          </p>
        </div>
      </section>

      {/* Progress Bar */}
      <section className="py-6 md:py-8 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Mobile Progress Bar - Simplified */}
          <div className="block md:hidden mb-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-gray-600">
                Step {currentStep} of {totalSteps}
              </span>
              <span className="text-sm text-gray-500">{Math.round((currentStep / totalSteps) * 100)}% Complete</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-warm-green h-2 rounded-full transition-all duration-300"
                style={{ width: `${(currentStep / totalSteps) * 100}%` }}
              ></div>
            </div>
            <div className="mt-4 text-center">
              <h2 className="text-xl font-bold text-gray-800">{stepFullTitles[currentStep - 1]}</h2>
            </div>
          </div>

          {/* Desktop Progress Bar - Full */}
          <div className="hidden md:block">
            <div className="flex items-center justify-between mb-8">
              {Array.from({ length: totalSteps }, (_, index) => {
                const stepNumber = index + 1
                const isActive = stepNumber === currentStep
                const isCompleted = stepNumber < currentStep

                return (
                  <div key={stepNumber} className="flex items-center">
                    <div className="flex flex-col items-center">
                      <div
                        className={`flex items-center justify-center w-10 h-10 lg:w-12 lg:h-12 rounded-full border-2 transition-all duration-300 ${
                          isCompleted
                            ? "bg-warm-green border-warm-green text-white"
                            : isActive
                              ? "border-warm-green text-warm-green bg-white"
                              : "border-gray-300 text-gray-400 bg-white"
                        }`}
                      >
                        {isCompleted ? <CheckCircle className="h-5 w-5 lg:h-6 lg:w-6" /> : stepIcons[index]}
                      </div>
                      <span
                        className={`mt-2 text-xs lg:text-sm font-medium text-center max-w-20 lg:max-w-24 ${
                          isActive ? "text-warm-green" : isCompleted ? "text-warm-green" : "text-gray-500"
                        }`}
                      >
                        {stepTitles[index]}
                      </span>
                    </div>
                    {stepNumber < totalSteps && (
                      <div
                        className={`w-12 md:w-16 lg:w-24 h-1 mx-2 transition-all duration-300 ${
                          stepNumber < currentStep ? "bg-warm-green" : "bg-gray-300"
                        }`}
                      ></div>
                    )}
                  </div>
                )
              })}
            </div>

            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">{stepFullTitles[currentStep - 1]}</h2>
              <p className="text-gray-600">Please fill in all required fields</p>
            </div>
          </div>
        </div>
      </section>

      {/* Form Content */}
      <section className="py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
            <form onSubmit={handleSubmit}>
              {/* Step 1: Student Information */}
              {currentStep === 1 && (
                <div className="space-y-6 animate-fade-in">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Student Full Name *</label>
                      <Input
                        type="text"
                        name="studentName"
                        value={formData.studentName}
                        onChange={handleInputChange}
                        required
                        className="w-full"
                        placeholder="Enter student's full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth *</label>
                      <Input
                        type="date"
                        name="dateOfBirth"
                        value={formData.dateOfBirth}
                        onChange={handleInputChange}
                        required
                        className="w-full"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Gender *</label>
                      <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-warm-green focus:border-transparent"
                      >
                        <option value="">Select gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Grade Applying For *</label>
                      <select
                        name="gradeApplying"
                        value={formData.gradeApplying}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-warm-green focus:border-transparent"
                      >
                        <option value="">Select grade</option>
                        <option value="toddler">Toddler (18 months - 3 years)</option>
                        <option value="preschool">Preschool (3-6 years)</option>
                        <option value="elementary">Elementary (6-12 years)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Previous School (if applicable)
                    </label>
                    <Input
                      type="text"
                      name="previousSchool"
                      value={formData.previousSchool}
                      onChange={handleInputChange}
                      className="w-full"
                      placeholder="Name of previous school"
                    />
                  </div>
                </div>
              )}

              {/* Step 2: Parent Information */}
              {currentStep === 2 && (
                <div className="space-y-6 animate-fade-in">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Parent/Guardian Name *</label>
                      <Input
                        type="text"
                        name="parentName"
                        value={formData.parentName}
                        onChange={handleInputChange}
                        required
                        className="w-full"
                        placeholder="Full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Relationship to Student *</label>
                      <select
                        name="relationship"
                        value={formData.relationship}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-warm-green focus:border-transparent"
                      >
                        <option value="">Select relationship</option>
                        <option value="mother">Mother</option>
                        <option value="father">Father</option>
                        <option value="guardian">Guardian</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full"
                        placeholder="your.email@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                      <Input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full"
                        placeholder="+251 91 234 5678"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Home Address *</label>
                    <Textarea
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                      className="w-full"
                      rows={3}
                      placeholder="Complete home address"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Occupation</label>
                    <Input
                      type="text"
                      name="occupation"
                      value={formData.occupation}
                      onChange={handleInputChange}
                      className="w-full"
                      placeholder="Your occupation"
                    />
                  </div>

                  <div className="border-t pt-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Emergency Contact</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Emergency Contact Name *</label>
                        <Input
                          type="text"
                          name="emergencyName"
                          value={formData.emergencyName}
                          onChange={handleInputChange}
                          required
                          className="w-full"
                          placeholder="Full name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Emergency Phone *</label>
                        <Input
                          type="tel"
                          name="emergencyPhone"
                          value={formData.emergencyPhone}
                          onChange={handleInputChange}
                          required
                          className="w-full"
                          placeholder="Phone number"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Relationship *</label>
                        <Input
                          type="text"
                          name="emergencyRelationship"
                          value={formData.emergencyRelationship}
                          onChange={handleInputChange}
                          required
                          className="w-full"
                          placeholder="Relationship"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Additional Details */}
              {currentStep === 3 && (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Medical Conditions</label>
                    <Textarea
                      name="medicalConditions"
                      value={formData.medicalConditions}
                      onChange={handleInputChange}
                      className="w-full"
                      rows={3}
                      placeholder="Please list any medical conditions we should be aware of"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Allergies</label>
                    <Textarea
                      name="allergies"
                      value={formData.allergies}
                      onChange={handleInputChange}
                      className="w-full"
                      rows={3}
                      placeholder="Please list any known allergies (food, environmental, etc.)"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Special Needs or Accommodations
                    </label>
                    <Textarea
                      name="specialNeeds"
                      value={formData.specialNeeds}
                      onChange={handleInputChange}
                      className="w-full"
                      rows={3}
                      placeholder="Please describe any special needs or accommodations required"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Additional Comments</label>
                    <Textarea
                      name="additionalComments"
                      value={formData.additionalComments}
                      onChange={handleInputChange}
                      className="w-full"
                      rows={4}
                      placeholder="Any additional information you'd like to share about your child"
                    />
                  </div>
                </div>
              )}

              {/* Step 4: Review & Submit */}
              {currentStep === 4 && (
                <div className="space-y-6 animate-fade-in">
                  <div className="bg-gray-50 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Review Your Information</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-medium text-gray-700 mb-2">Student Information</h4>
                        <div className="space-y-1 text-sm">
                          <p>
                            <span className="font-medium">Name:</span> {formData.studentName}
                          </p>
                          <p>
                            <span className="font-medium">Date of Birth:</span> {formData.dateOfBirth}
                          </p>
                          <p>
                            <span className="font-medium">Gender:</span> {formData.gender}
                          </p>
                          <p>
                            <span className="font-medium">Grade:</span> {formData.gradeApplying}
                          </p>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-medium text-gray-700 mb-2">Parent Information</h4>
                        <div className="space-y-1 text-sm">
                          <p>
                            <span className="font-medium">Name:</span> {formData.parentName}
                          </p>
                          <p>
                            <span className="font-medium">Email:</span> {formData.email}
                          </p>
                          <p>
                            <span className="font-medium">Phone:</span> {formData.phone}
                          </p>
                          <p>
                            <span className="font-medium">Relationship:</span> {formData.relationship}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                    <h4 className="font-semibold text-blue-800 mb-2">Next Steps</h4>
                    <ul className="text-blue-700 text-sm space-y-1">
                      <li>• You will receive a confirmation email within 24 hours</li>
                      <li>• Our admissions team will contact you to schedule an interview</li>
                      <li>• Please prepare required documents (birth certificate, previous school records)</li>
                      <li>• A non-refundable application fee of 500 ETB is required</li>
                    </ul>
                  </div>

                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      id="terms"
                      required
                      className="w-4 h-4 text-warm-green border-gray-300 rounded focus:ring-warm-green mt-1"
                    />
                    <label htmlFor="terms" className="text-sm text-gray-700">
                      I agree to the{" "}
                      <a href="#" className="text-warm-green hover:underline">
                        terms and conditions
                      </a>{" "}
                      and
                      <a href="#" className="text-warm-green hover:underline ml-1">
                        privacy policy
                      </a>
                    </label>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex flex-col sm:flex-row justify-between gap-4 mt-8 pt-6 border-t">
                <Button
                  type="button"
                  onClick={prevStep}
                  disabled={currentStep === 1}
                  variant="outline"
                  className="flex items-center justify-center space-x-2 disabled:opacity-50 order-2 sm:order-1"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous</span>
                </Button>

                {currentStep < totalSteps ? (
                  <Button
                    type="button"
                    onClick={nextStep}
                    className="flex items-center justify-center space-x-2 bg-warm-green hover:bg-sage order-1 sm:order-2"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    className="flex items-center justify-center space-x-2 bg-warm-green hover:bg-sage order-1 sm:order-2"
                  >
                    <CheckCircle className="h-4 w-4" />
                    <span>Submit Registration</span>
                  </Button>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Help Section */}
      <section className="py-12 gradient-bg">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">Need Help?</h2>
          <p className="text-lg text-gray-600 mb-8">
            Our admissions team is here to assist you throughout the registration process.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 bg-warm-green text-white rounded-lg font-semibold hover:bg-sage transition-all duration-300"
            >
              Contact Admissions
            </a>
            <a
              href="tel:+251111234567"
              className="inline-flex items-center justify-center px-6 py-3 bg-white text-warm-green border border-warm-green rounded-lg font-semibold hover:bg-warm-green hover:text-white transition-all duration-300"
            >
              Call Us: +251 11 123 4567
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default RegisterPage
