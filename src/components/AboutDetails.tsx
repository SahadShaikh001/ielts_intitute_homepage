import React from 'react';
import { Award, Users, BookOpen, Target, Clock, Globe, CheckCircle, Star } from 'lucide-react';

const AboutDetails: React.FC = () => {
  const achievements = [
    { number: "15+", label: "Years Experience", icon: Clock },
    { number: "15,000+", label: "Students Trained", icon: Users },
    { number: "95%", label: "Success Rate", icon: Target },
    { number: "40+", label: "Countries Served", icon: Globe }
  ];

  const instructors = [
    {
      name: "Dr. Sarah Mitchell",
      qualification: "PhD in Applied Linguistics, Cambridge University",
      experience: "12 years IELTS training experience",
      specialization: "Academic Writing & Reading",
      image: "https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop",
      rating: 4.9
    },
    {
      name: "Prof. James Anderson",
      qualification: "MA in English Literature, Oxford University",
      experience: "15 years teaching experience",
      specialization: "Speaking & Listening",
      image: "https://images.pexels.com/photos/3777946/pexels-photo-3777946.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop",
      rating: 4.8
    },
    {
      name: "Ms. Priya Sharma",
      qualification: "CELTA Certified, British Council",
      experience: "8 years IELTS coaching",
      specialization: "General Training & Immigration",
      image: "https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop",
      rating: 4.9
    }
  ];

  const facilities = [
    "State-of-the-art classrooms with modern AV equipment",
    "Dedicated computer lab for online practice tests",
    "Extensive library with latest IELTS preparation materials",
    "Individual consultation rooms for personalized guidance",
    "High-speed internet and Wi-Fi throughout the campus",
    "Comfortable waiting areas for students and parents"
  ];

  const methodology = [
    {
      step: "1",
      title: "Initial Assessment",
      description: "Comprehensive evaluation of your current English proficiency level across all four modules."
    },
    {
      step: "2", 
      title: "Personalized Study Plan",
      description: "Custom learning path designed based on your strengths, weaknesses, and target score."
    },
    {
      step: "3",
      title: "Intensive Training",
      description: "Focused practice sessions with expert instructors using proven teaching methodologies."
    },
    {
      step: "4",
      title: "Regular Mock Tests",
      description: "Weekly practice tests under real exam conditions with detailed performance analysis."
    },
    {
      step: "5",
      title: "Score Achievement",
      description: "Continuous monitoring and adjustment of study plan until you achieve your target score."
    }
  ];

  return (
    <section id="about-details" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About IELTS Excellence</h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            Established in 2009, IELTS Excellence has been India's premier IELTS coaching institute, 
            helping thousands of students achieve their dreams of studying and working abroad.
          </p>
        </div>

        {/* Achievements */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <div key={index} className="text-center">
                <div className="bg-teal-50 rounded-2xl p-8 hover:bg-teal-100 transition-colors duration-200">
                  <Icon className="h-12 w-12 text-teal-600 mx-auto mb-4" />
                  <div className="text-3xl font-bold text-gray-900 mb-2">{achievement.number}</div>
                  <div className="text-gray-600 font-medium">{achievement.label}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Our Story */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h3>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Founded by a team of experienced educators and IELTS experts, IELTS Excellence began with a simple mission: 
                to provide world-class IELTS preparation that makes international education accessible to everyone.
              </p>
              <p>
                Over the years, we have refined our teaching methodology, incorporating the latest research in language learning 
                and test preparation. Our success is measured not just in test scores, but in the dreams we help fulfill.
              </p>
              <p>
                Today, we are proud to be recognized as one of India's most trusted IELTS coaching institutes, with alumni 
                studying and working in prestigious institutions and companies worldwide.
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/3184317/pexels-photo-3184317.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
              alt="Students in classroom"
              className="rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-6 -right-6 bg-white rounded-xl p-6 shadow-xl">
              <div className="text-center">
                <div className="text-2xl font-bold text-teal-600">2009</div>
                <div className="text-sm text-gray-600">Established</div>
              </div>
            </div>
          </div>
        </div>

        {/* Our Methodology */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Our Proven Methodology</h3>
            <p className="text-xl text-gray-600">
              A systematic 5-step approach that has helped thousands achieve their target IELTS scores.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-5 gap-8">
            {methodology.map((step, index) => (
              <div key={index} className="text-center">
                <div className="bg-teal-600 text-white rounded-full w-12 h-12 flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {step.step}
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">{step.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Expert Instructors */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Expert Instructors</h3>
            <p className="text-xl text-gray-600">
              Learn from certified IELTS trainers with extensive experience and proven track records.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {instructors.map((instructor, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow duration-200">
                <img
                  src={instructor.image}
                  alt={instructor.name}
                  className="w-24 h-24 rounded-full mx-auto mb-6 object-cover"
                />
                <h4 className="text-xl font-bold text-gray-900 mb-2">{instructor.name}</h4>
                <p className="text-teal-600 font-semibold mb-2">{instructor.specialization}</p>
                <p className="text-gray-600 text-sm mb-2">{instructor.qualification}</p>
                <p className="text-gray-600 text-sm mb-4">{instructor.experience}</p>
                <div className="flex items-center justify-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm font-semibold text-gray-700">{instructor.rating}/5.0</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Facilities */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">World-Class Facilities</h3>
            <p className="text-gray-600 mb-8">
              Our modern campus in Gurgaon is equipped with state-of-the-art facilities designed to create 
              an optimal learning environment for IELTS preparation.
            </p>
            <div className="space-y-4">
              {facilities.map((facility, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckCircle className="h-5 w-5 text-teal-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{facility}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop"
              alt="Modern classroom"
              className="rounded-lg shadow-lg"
            />
            <img
              src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop"
              alt="Computer lab"
              className="rounded-lg shadow-lg"
            />
            <img
              src="https://images.pexels.com/photos/3184293/pexels-photo-3184293.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop"
              alt="Library"
              className="rounded-lg shadow-lg"
            />
            <img
              src="https://images.pexels.com/photos/3184294/pexels-photo-3184294.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop"
              alt="Study area"
              className="rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutDetails;