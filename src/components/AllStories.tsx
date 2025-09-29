import React, { useState } from 'react';
import { Star, Quote, Filter, Search } from 'lucide-react';

const AllStories: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterScore, setFilterScore] = useState('all');
  const [filterCountry, setFilterCountry] = useState('all');

  const allTestimonials = [
    {
      name: "Sarah Johnson",
      country: "Canada",
      score: "8.5",
      image: "https://images.pexels.com/photos/3686769/pexels-photo-3686769.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      text: "IELTS Excellence transformed my preparation strategy. The personalized approach and expert guidance helped me achieve my dream score of 8.5. The mock tests were incredibly realistic and helped me build confidence.",
      course: "IELTS Comprehensive",
      modules: { listening: 9.0, reading: 8.5, writing: 8.0, speaking: 8.5 },
      date: "March 2024"
    },
    {
      name: "Michael Chen",
      country: "Australia", 
      score: "8.0",
      image: "https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      text: "The mock tests and speaking practice sessions were incredibly helpful. I improved from 6.5 to 8.0 in just 6 weeks. The instructors are amazing and very supportive throughout the journey.",
      course: "IELTS Academic",
      modules: { listening: 8.5, reading: 8.0, writing: 7.5, speaking: 8.0 },
      date: "February 2024"
    },
    {
      name: "Priya Sharma",
      country: "UK",
      score: "7.5",
      image: "https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      text: "Professional guidance and comprehensive study materials made all the difference. I got my target score for UK immigration. The writing module improvement was remarkable - from 6.0 to 7.5!",
      course: "IELTS General Training",
      modules: { listening: 7.5, reading: 8.0, writing: 7.5, speaking: 7.0 },
      date: "January 2024"
    },
    {
      name: "David Wilson",
      country: "New Zealand",
      score: "8.5",
      image: "https://images.pexels.com/photos/3777946/pexels-photo-3777946.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      text: "The structured approach and individual attention helped me overcome my weaknesses. Achieved 8.5 overall with 9.0 in listening. The course content was comprehensive and up-to-date.",
      course: "IELTS Comprehensive",
      modules: { listening: 9.0, reading: 8.5, writing: 8.0, speaking: 8.5 },
      date: "December 2023"
    },
    {
      name: "Ananya Patel",
      country: "Canada",
      score: "7.0",
      image: "https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      text: "As a working professional, the flexible timings and online classes were perfect for me. The instructors were patient and helped me improve my speaking confidence significantly.",
      course: "IELTS Academic",
      modules: { listening: 7.5, reading: 7.0, writing: 6.5, speaking: 7.0 },
      date: "November 2023"
    },
    {
      name: "James Rodriguez",
      country: "Australia",
      score: "8.0",
      image: "https://images.pexels.com/photos/3778876/pexels-photo-3778876.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      text: "The course exceeded my expectations. The writing templates and speaking strategies were game-changers. I achieved my target score in the first attempt itself!",
      course: "IELTS Comprehensive",
      modules: { listening: 8.0, reading: 8.5, writing: 7.5, speaking: 8.0 },
      date: "October 2023"
    },
    {
      name: "Fatima Al-Zahra",
      country: "UK",
      score: "7.5",
      image: "https://images.pexels.com/photos/3771118/pexels-photo-3771118.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      text: "The personalized feedback on my writing tasks helped me improve dramatically. The course structure is well-organized and the study materials are excellent.",
      course: "IELTS Academic",
      modules: { listening: 7.0, reading: 8.0, writing: 7.5, speaking: 7.5 },
      date: "September 2023"
    },
    {
      name: "Raj Kumar",
      country: "New Zealand",
      score: "8.0",
      image: "https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      text: "From 6.0 to 8.0 in 8 weeks! The improvement was beyond my expectations. The mock tests and detailed feedback helped me identify and work on my weak areas effectively.",
      course: "IELTS Comprehensive",
      modules: { listening: 8.5, reading: 8.0, writing: 7.5, speaking: 8.0 },
      date: "August 2023"
    },
    {
      name: "Lisa Thompson",
      country: "Canada",
      score: "7.5",
      image: "https://images.pexels.com/photos/3763152/pexels-photo-3763152.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      text: "The speaking practice sessions with native speakers boosted my confidence tremendously. The course content is comprehensive and the support is outstanding.",
      course: "IELTS General Training",
      modules: { listening: 7.5, reading: 7.5, writing: 7.0, speaking: 8.0 },
      date: "July 2023"
    }
  ];

  const filteredTestimonials = allTestimonials.filter(testimonial => {
    const matchesSearch = testimonial.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         testimonial.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         testimonial.course.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesScore = filterScore === 'all' || 
                        (filterScore === '8+' && parseFloat(testimonial.score) >= 8.0) ||
                        (filterScore === '7-7.5' && parseFloat(testimonial.score) >= 7.0 && parseFloat(testimonial.score) < 8.0) ||
                        (filterScore === '6-6.5' && parseFloat(testimonial.score) >= 6.0 && parseFloat(testimonial.score) < 7.0);
    
    const matchesCountry = filterCountry === 'all' || testimonial.country === filterCountry;
    
    return matchesSearch && matchesScore && matchesCountry;
  });

  const countries = [...new Set(allTestimonials.map(t => t.country))];

  return (
    <section id="all-stories" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">All Success Stories</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Read detailed success stories from our students who achieved their dream IELTS scores and are now pursuing their goals overseas.
          </p>
        </div>

        {/* Filters */}
        <div className="bg-gray-50 rounded-2xl p-6 mb-12">
          <div className="grid md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="h-5 w-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search by name, country, or course..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              />
            </div>
            
            <select
              value={filterScore}
              onChange={(e) => setFilterScore(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            >
              <option value="all">All Scores</option>
              <option value="8+">8.0+ Band</option>
              <option value="7-7.5">7.0-7.5 Band</option>
              <option value="6-6.5">6.0-6.5 Band</option>
            </select>

            <select
              value={filterCountry}
              onChange={(e) => setFilterCountry(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            >
              <option value="all">All Countries</option>
              {countries.map(country => (
                <option key={country} value={country}>{country}</option>
              ))}
            </select>

            <div className="flex items-center justify-center">
              <Filter className="h-5 w-5 text-gray-500 mr-2" />
              <span className="text-gray-600">{filteredTestimonials.length} stories found</span>
            </div>
          </div>
        </div>

        {/* Testimonials Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {filteredTestimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-50 rounded-2xl p-8 transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-xl">
              <div className="flex items-start space-x-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              
              <div className="relative mb-6">
                <Quote className="h-8 w-8 text-teal-500 absolute -top-2 -left-2" />
                <p className="text-gray-700 text-lg leading-relaxed pl-6">{testimonial.text}</p>
              </div>

              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="h-14 w-14 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.country} • {testimonial.course}</p>
                    <p className="text-xs text-gray-500">{testimonial.date}</p>
                  </div>
                </div>
                <div className="text-center">
                  <div className="bg-teal-600 text-white rounded-full px-4 py-2 font-bold text-lg">
                    {testimonial.score}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">Overall Band</div>
                </div>
              </div>

              {/* Module Scores */}
              <div className="grid grid-cols-4 gap-2 text-center">
                <div className="bg-white rounded-lg p-3">
                  <div className="text-sm font-semibold text-gray-900">{testimonial.modules.listening}</div>
                  <div className="text-xs text-gray-500">Listening</div>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <div className="text-sm font-semibold text-gray-900">{testimonial.modules.reading}</div>
                  <div className="text-xs text-gray-500">Reading</div>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <div className="text-sm font-semibold text-gray-900">{testimonial.modules.writing}</div>
                  <div className="text-xs text-gray-500">Writing</div>
                </div>
                <div className="bg-white rounded-lg p-3">
                  <div className="text-sm font-semibold text-gray-900">{testimonial.modules.speaking}</div>
                  <div className="text-xs text-gray-500">Speaking</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredTestimonials.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No success stories match your current filters.</p>
            <button 
              onClick={() => {
                setSearchTerm('');
                setFilterScore('all');
                setFilterCountry('all');
              }}
              className="mt-4 text-teal-600 hover:text-teal-700 font-semibold"
            >
              Clear all filters
            </button>
          </div>
        )}

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">Want to share your success story?</p>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
          >
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
};

export default AllStories;