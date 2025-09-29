import React from 'react';
import { Clock, Users, Star, CheckCircle } from 'lucide-react';

const Courses: React.FC = () => {
  const courses = [
    {
      title: "IELTS Comprehensive",
      duration: "8 weeks",
      students: "2,500+",
      rating: 4.9,
      price: "₹9,999",
      originalPrice: "₹13,999",
      features: [
        "All 4 modules covered",
        "1-on-1 speaking practice",
        "24/7 doubt support",
        "Mock tests weekly",
        "Study materials included"
      ],
      popular: true
    },
    {
      title: "IELTS Academic",
      duration: "6 weeks",
      students: "1,800+",
      rating: 4.8,
      price: "₹7,999",
      originalPrice: "₹9,999",
      features: [
        "Academic writing focus",
        "Reading strategies",
        "Listening techniques",
        "Speaking fluency",
        "Score improvement guarantee"
      ],
      popular: false
    },
    {
      title: "IELTS General Training",
      duration: "4 weeks",
      students: "1,200+",
      rating: 4.7,
      price: "₹5,999",
      originalPrice: "₹7,999",
      features: [
        "General writing tasks",
        "Practical English",
        "Job interview prep",
        "Immigration guidance",
        "Fast-track program"
      ],
      popular: false
    }
  ];

  const handleEnrollClick = (courseTitle: string, price: string) => {
    // Scroll to payment section
    document.getElementById('payment')?.scrollIntoView({ behavior: 'smooth' });
    // You can also store the selected course in state or localStorage
    localStorage.setItem('selectedCourse', JSON.stringify({ title: courseTitle, price }));
  };

  return (
    <section id="courses" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Choose Your IELTS Course</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Tailored programs designed to help you achieve your target band score with expert guidance and proven methodologies.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <div key={index} className={`relative bg-white rounded-2xl shadow-xl overflow-hidden transform hover:-translate-y-2 transition-all duration-300 ${course.popular ? 'ring-4 ring-teal-500' : ''}`}>
              {course.popular && (
                <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-teal-500 to-teal-600 text-white text-center py-2 font-semibold">
                  Most Popular
                </div>
              )}
              
              <div className={`p-8 ${course.popular ? 'pt-16' : ''}`}>
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{course.title}</h3>
                  <div className="flex items-center justify-center space-x-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{course.students}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-500" />
                      <span>{course.rating}</span>
                    </div>
                  </div>
                </div>

                <div className="text-center mb-8">
                  <div className="flex items-center justify-center space-x-2">
                    <span className="text-4xl font-bold text-gray-900">{course.price}</span>
                    <span className="text-lg text-gray-500 line-through">{course.originalPrice}</span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">One-time payment</p>
                </div>

                <div className="space-y-4 mb-8">
                  {course.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-teal-500 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                <button className={`w-full py-4 px-6 rounded-lg font-semibold text-lg transition-all duration-200 transform hover:scale-105 ${
                  course.popular 
                    ? 'bg-teal-600 hover:bg-teal-700 text-white shadow-lg' 
                    : 'bg-gray-900 hover:bg-gray-800 text-white'
                }`}
                onClick={() => handleEnrollClick(course.title, course.price)}
                >
                  Enroll Now
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">Need a custom plan? We've got you covered.</p>
          <button 
            onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-blue-800 hover:bg-blue-900 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
          >
            Schedule Free Consultation
          </button>
        </div>
      </div>
    </section>
  );
};

export default Courses;