import React from 'react';
import { Users, Trophy, BookOpen, Globe } from 'lucide-react';

const Stats: React.FC = () => {
  const stats = [
    {
      icon: Users,
      number: "15,000+",
      label: "Happy Students",
      color: "text-blue-600"
    },
    {
      icon: Trophy,
      number: "95%",
      label: "Success Rate",
      color: "text-teal-600"
    },
    {
      icon: BookOpen,
      number: "500+",
      label: "Practice Tests",
      color: "text-green-600"
    },
    {
      icon: Globe,
      number: "40+",
      label: "Countries Served",
      color: "text-purple-600"
    }
  ];

  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center group">
                <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                  <Icon className={`h-12 w-12 ${stat.color} mx-auto mb-4 group-hover:scale-110 transition-transform duration-200`} />
                  <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;