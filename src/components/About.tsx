import React from 'react';
import { Award, BookOpen, Users, Target } from 'lucide-react';

const About: React.FC = () => {
  const features = [
    {
      icon: Award,
      title: "Expert Instructors",
      description: "Learn from certified IELTS trainers with 10+ years of experience and proven track records."
    },
    {
      icon: BookOpen,
      title: "Comprehensive Materials",
      description: "Access to extensive study materials, practice tests, and exclusive resources updated regularly."
    },
    {
      icon: Users,
      title: "Small Batch Sizes",
      description: "Limited to 15 students per batch ensuring personalized attention and better learning outcomes."
    },
    {
      icon: Target,
      title: "Result Oriented",
      description: "95% of our students achieve their target band score within the first attempt with our proven methodology."
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Why Choose IELTS Excellence?
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              We are not just another IELTS coaching center. We are your partners in achieving academic and professional success. Our methodology combines traditional teaching with modern technology to deliver exceptional results.
            </p>
            
            <div className="space-y-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="bg-teal-100 rounded-lg p-3 flex-shrink-0">
                      <Icon className="h-6 w-6 text-teal-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                      <p className="text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-10">
              <button 
                onClick={() => document.getElementById('about-details')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-blue-800 hover:bg-blue-900 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200"
              >
                Learn More About Us
              </button>
            </div>
          </div>

          <div className="relative">
            <img
              src="https://images.pexels.com/photos/3184317/pexels-photo-3184317.jpeg?auto=compress&cs=tinysrgb&w=800&h=1200&fit=crop"
              alt="Students studying"
              className="rounded-2xl shadow-2xl"
            />
            <div className="absolute -bottom-8 -left-8 bg-white rounded-xl p-6 shadow-xl">
              <div className="flex items-center space-x-4">
                <div className="bg-green-100 rounded-full p-3">
                  <Award className="h-8 w-8 text-green-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">15+</div>
                  <div className="text-sm text-gray-600">Years Experience</div>
                </div>
              </div>
            </div>
            <div className="absolute -top-8 -right-8 bg-white rounded-xl p-6 shadow-xl">
              <div className="flex items-center space-x-4">
                <div className="bg-blue-100 rounded-full p-3">
                  <Target className="h-8 w-8 text-blue-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">8.5</div>
                  <div className="text-sm text-gray-600">Avg Band Score</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;