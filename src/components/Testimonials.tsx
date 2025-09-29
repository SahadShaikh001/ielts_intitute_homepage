import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      country: "Canada",
      score: "8.5",
      image: "https://images.pexels.com/photos/3686769/pexels-photo-3686769.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      text: "IELTS Excellence transformed my preparation strategy. The personalized approach and expert guidance helped me achieve my dream score of 8.5. Highly recommended!",
      course: "IELTS Comprehensive"
    },
    {
      name: "Michael Chen",
      country: "Australia",
      score: "8.0",
      image: "https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      text: "The mock tests and speaking practice sessions were incredibly helpful. I improved from 6.5 to 8.0 in just 6 weeks. The instructors are amazing!",
      course: "IELTS Academic"
    },
    {
      name: "Priya Sharma",
      country: "UK",
      score: "7.5",
      image: "https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      text: "Professional guidance and comprehensive study materials made all the difference. I got my target score for UK immigration. Thank you IELTS Excellence!",
      course: "IELTS General Training"
    },
    {
      name: "David Wilson",
      country: "New Zealand",
      score: "8.5",
      image: "https://images.pexels.com/photos/3777946/pexels-photo-3777946.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop",
      text: "The structured approach and individual attention helped me overcome my weaknesses. Achieved 8.5 overall with 9.0 in listening. Excellent coaching!",
      course: "IELTS Comprehensive"
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Success Stories</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear from our successful students who achieved their dream IELTS scores and are now pursuing their goals overseas.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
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

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="h-14 w-14 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.country} • {testimonial.course}</p>
                  </div>
                </div>
                <div className="text-center">
                  <div className="bg-teal-600 text-white rounded-full px-4 py-2 font-bold text-lg">
                    {testimonial.score}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">Band Score</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button 
            onClick={() => document.getElementById('all-stories')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-blue-800 hover:bg-blue-900 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200"
          >
            View All Success Stories
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;