"use client"

import type React from "react"

import { useState } from "react"
import { User, Bell, Calendar, FileText, MessageSquare, TrendingUp, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const ParentPortalPage = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [loginData, setLoginData] = useState({ email: "", password: "" })

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoggedIn(true)
  }

  const announcements = [
    {
      title: "Parent-Teacher Conference Week",
      date: "March 15-19, 2024",
      content: "Schedule your individual meetings with your child's teachers.",
    },
    {
      title: "Spring Break Holiday",
      date: "April 1-5, 2024",
      content: "School will be closed for spring break. Classes resume April 8th.",
    },
    {
      title: "Science Fair Registration",
      date: "Due March 30, 2024",
      content: "Register your child for the annual science fair competition.",
    },
  ]

  const studentProgress = {
    name: "Emma Johnson",
    grade: "Grade 3",
    subjects: [
      { name: "Mathematics", progress: 92, grade: "A" },
      { name: "Language Arts", progress: 88, grade: "B+" },
      { name: "Science", progress: 95, grade: "A" },
      { name: "Social Studies", progress: 90, grade: "A-" },
      { name: "Art", progress: 96, grade: "A" },
    ],
  }

  const upcomingEvents = [
    { date: "Mar 20", event: "Math Assessment", time: "10:00 AM" },
    { date: "Mar 22", event: "Art Exhibition", time: "2:00 PM" },
    { date: "Mar 25", event: "Field Trip - Museum", time: "9:00 AM" },
    { date: "Mar 28", event: "Parent Workshop", time: "6:00 PM" },
  ]

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center gradient-bg">
        <div className="max-w-md w-full mx-4">
          <Card className="shadow-2xl">
            <CardHeader className="text-center pb-6">
              <div className="mx-auto w-16 h-16 bg-warm-green rounded-full flex items-center justify-center mb-4">
                <User className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-2xl font-bold text-gray-800">Parent Portal Login</CardTitle>
              <p className="text-gray-600">Access your child's academic information</p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    value={loginData.email}
                    onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-warm-green focus:border-transparent transition-all duration-300"
                    placeholder="parent@example.com"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                  <input
                    type="password"
                    value={loginData.password}
                    onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-warm-green focus:border-transparent transition-all duration-300"
                    placeholder="••••••••"
                    required
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-warm-green hover:bg-sage text-white font-semibold py-3 rounded-lg transition-all duration-300"
                >
                  Sign In
                </Button>
              </form>
              <div className="mt-6 text-center">
                <a href="#" className="text-warm-green hover:text-sage transition-colors duration-300">
                  Forgot your password?
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-16 bg-gray-50">
      {/* Header */}
      <section className="py-8 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Welcome back, Sarah!</h1>
              <p className="text-gray-600">Here's what's happening with Emma's education</p>
            </div>
            <Button
              onClick={() => setIsLoggedIn(false)}
              variant="outline"
              className="border-warm-green text-warm-green hover:bg-warm-green hover:text-white"
            >
              Sign Out
            </Button>
          </div>
        </div>
      </section>

      {/* Dashboard Content */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Student Progress */}
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5 text-warm-green" />
                    <span>Academic Progress - {studentProgress.name}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {studentProgress.subjects.map((subject, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-800">{subject.name}</h4>
                          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                            <div
                              className="bg-warm-green h-2 rounded-full transition-all duration-500"
                              style={{ width: `${subject.progress}%` }}
                            ></div>
                          </div>
                        </div>
                        <div className="ml-4 text-right">
                          <span className="text-lg font-bold text-warm-green">{subject.grade}</span>
                          <p className="text-sm text-gray-600">{subject.progress}%</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Announcements */}
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Bell className="h-5 w-5 text-soft-blue" />
                    <span>Recent Announcements</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {announcements.map((announcement, index) => (
                      <div key={index} className="border-l-4 border-warm-green pl-4 py-2">
                        <h4 className="font-semibold text-gray-800">{announcement.title}</h4>
                        <p className="text-sm text-gray-600 mb-1">{announcement.date}</p>
                        <p className="text-gray-700">{announcement.content}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { icon: <FileText className="h-6 w-6" />, label: "View Reports", color: "bg-blue-500" },
                      { icon: <Download className="h-6 w-6" />, label: "Download Grades", color: "bg-green-500" },
                      { icon: <MessageSquare className="h-6 w-6" />, label: "Message Teacher", color: "bg-purple-500" },
                      { icon: <Calendar className="h-6 w-6" />, label: "Schedule Meeting", color: "bg-orange-500" },
                    ].map((action, index) => (
                      <button
                        key={index}
                        className="flex flex-col items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-300"
                      >
                        <div className={`p-3 ${action.color} text-white rounded-lg mb-2`}>{action.icon}</div>
                        <span className="text-sm font-medium text-gray-700">{action.label}</span>
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Upcoming Events */}
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Calendar className="h-5 w-5 text-terracotta" />
                    <span>Upcoming Events</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {upcomingEvents.map((event, index) => (
                      <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                        <div className="text-center">
                          <div className="text-sm font-semibold text-warm-green">{event.date}</div>
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-800">{event.event}</h4>
                          <p className="text-sm text-gray-600">{event.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Student Info */}
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle>Student Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Name:</span>
                      <span className="font-medium">Emma Johnson</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Grade:</span>
                      <span className="font-medium">Grade 3</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Teacher:</span>
                      <span className="font-medium">Ms. Anderson</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Class:</span>
                      <span className="font-medium">Sunflower Room</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Attendance:</span>
                      <span className="font-medium text-green-600">98%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Messages */}
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <MessageSquare className="h-5 w-5 text-sage" />
                    <span>Recent Messages</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <h4 className="font-medium text-gray-800">Ms. Anderson</h4>
                      <p className="text-sm text-gray-600">Emma did excellent work on her math project!</p>
                      <span className="text-xs text-gray-500">2 days ago</span>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <h4 className="font-medium text-gray-800">School Office</h4>
                      <p className="text-sm text-gray-600">Reminder: Parent-teacher conferences next week</p>
                      <span className="text-xs text-gray-500">5 days ago</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ParentPortalPage
