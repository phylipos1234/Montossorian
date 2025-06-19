"use client"

import type React from "react"

import { useState } from "react"
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import LocationMap from "@/components/LocationMap"
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import * as yup from 'yup';
import axios from 'axios';


const schema = yup.object().shape({
  name: yup.string().required('Name is required'),
  email: yup.string().email('Invalid email format').required('Email is required'),
  message: yup.string().min(10, 'message must be at least 6 characters').required('message is required')
});

const ContactPage = () => {
  
  const [isSubmitted, setIsSubmitted] = useState(false)

  
  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors,isValid,isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
    mode:'onChange'
  });

  const  onSubmit= (data:any)=>{
        
    
      const url=`${process.env.NEXT_PUBLIC_API_URL}/utils/sendmail`;
      axios.post(url,data,{
        withCredentials:true
      })
        .then((response) => {
          console.log("response is ",response)
          if(response.status===200){
            setIsSubmitted(true);
            setTimeout(() => {
              setIsSubmitted(false);
            }, 5000);
          }
          notifySuccess("Message sent successfully")
         
          
})
        .catch((error) => {
          console.log("error is ",error)
          notifyError(error?.response?.data?.message?? "An error occured")
 

      })
      
}

const notifySuccess = (message: string) =>
  toast.success(message, {
    position: "top-right",
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    theme: "light",
  });

const notifyError = (message: string) =>
  toast.error(message, {
    position: "top-right",
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    theme: "light",
  });

 

  const contactInfo = [
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Address",
      details: ["", "Ferensay, Addis Ababa", "Ethiopia"],
      color: "bg-warm-green",
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: "Phone",
      details: ["+251974020202","+251911245543"],
      color: "bg-soft-blue",
    },
    {
      icon: <Mail className="h-6 w-6" />,
      title: "Email",
      details: ["montossorianschoolsystem@gmail.com","Schoolmontessorian@gmail.com"],
      color: "bg-sage",
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Office Hours",
      details: ["Monday - Friday: 8:00 AM - 5:00 PM", "Saturday: 9:00 AM - 1:00 PM"],
      color: "bg-terracotta",
    },
  ]

  return (
    <div className="min-h-screen pt-16">
        <ToastContainer />
      {/* Hero Section */}
      <section className="py-20 gradient-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
              Contact <span className="text-gradient">Us</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We'd love to hear from you. Get in touch with us for any questions about our programs or to schedule a
              visit.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="text-center px-3 py-6 bg-white rounded-2xl shadow-lg card-hover"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`inline-flex p-4 ${info.color} text-white rounded-full mb-4`}>{info.icon}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{info.title}</h3>
                <div className="space-y-1">
                  {info.details.map((detail, detailIndex) => (
                    <p key={detailIndex} className="text-gray-600 text-sm">
                      {detail}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and Map */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Send us a Message</h2>

              {/* {isSubmitted && (
                <div className="mb-6 p-4 bg-green-100 border border-green-300 rounded-lg flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span className="text-green-700">Thank you! Your message has been sent successfully.</span>
                </div>
              )} */}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="relative">
                    <Input
                      type="text"
                      placeholder="Your Name"
                      {...register('name')}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-warm-green focus:border-transparent transition-all duration-300"
                    />
                  </div>
                  <div className="relative">
                    <Input
                      type="email"
                      {...register('email')}
                      placeholder="Your Email"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-warm-green focus:border-transparent transition-all duration-300"
                    />
                  </div>
                </div>

                {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="relative">
                    <Input
                      type="tel"
                      placeholder="Phone Number"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-warm-green focus:border-transparent transition-all duration-300"
                    />
                  </div>
                  <div className="relative">
                    <Input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="Subject"
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-warm-green focus:border-transparent transition-all duration-300"
                    />
                  </div>
                </div> */}

                <div className="relative">
                  <Textarea
                    {...register('message')}
                    placeholder="Your Message"
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-warm-green focus:border-transparent transition-all duration-300 resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={!isValid || isSubmitting}
                  className="w-full bg-warm-green hover:bg-sage text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
                >
                  <Send className="h-5 w-5" />
                  <span>{isSubmitting?"Submitting": "Send Message"}</span>
                </Button>
              </form>
            </div>

            {/* Map */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              {/* <div className="h-full min-h-[500px] bg-gray-200 flex items-center justify-center"> */}
                {/* <div className="text-center"> */}
                  {/* <MapPin className="h-16 w-16 text-warm-green mx-auto mb-4" /> */}
                  {/* <h3 className="text-xl font-semibold text-gray-800 mb-2">Find Us Here</h3> */}
                 
                  <LocationMap />
                {/* </div> */}
              {/* </div> */}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">Quick answers to common questions about our school.</p>
          </div>

          <div className="space-y-6">
            {[
              {
                question: "What ages do you accept?",
                answer:
                  "We accept children from 18 months to 12 years old, with programs designed for different developmental stages.",
              },
              {
                question: "What are your school hours?",
                answer:
                  "Our regular school day runs from 8:00 AM to 3:30 PM, with extended care available until 6:00 PM.",
              },
              {
                question: "Do you offer transportation?",
                answer: "Yes, we provide safe and reliable transportation services to various areas of Addis Ababa.",
              },
              {
                question: "What is your student-to-teacher ratio?",
                answer:
                  "We maintain small class sizes with a maximum ratio of 12:1 to ensure personalized attention for each child.",
              },
              {
                question: "How can I schedule a visit?",
                answer:
                  "You can schedule a visit by calling us, sending an email, or filling out the contact form above.",
              },
            ].map((faq, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 gradient-bg">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">Ready to Visit?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Experience our nurturing environment firsthand. Schedule a tour and see why families choose Montossorian
            School.
          </p>
          <a
            href="/register"
            className="inline-flex items-center px-8 py-4 bg-warm-green text-white rounded-full font-semibold hover:bg-sage transition-all duration-300 transform hover:scale-105"
          >
            Schedule a Tour
          </a>
        </div>
      </section>
    </div>
  )
}

export default ContactPage
