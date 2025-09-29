import React, { useState, useEffect } from 'react';
import { CreditCard, Shield, CheckCircle, Clock, Users, Award } from 'lucide-react';

const Payment: React.FC = () => {
  const [selectedCourse, setSelectedCourse] = useState<any>(null);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    upiId: ''
  });

  useEffect(() => {
    // Get selected course from localStorage
    const course = localStorage.getItem('selectedCourse');
    if (course) {
      setSelectedCourse(JSON.parse(course));
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Payment submitted:', { ...formData, course: selectedCourse, method: paymentMethod });
    alert('Payment successful! You will receive course access details via email within 24 hours.');
  };

  const courses = [
    {
      title: "IELTS Comprehensive",
      price: "₹9,999",
      originalPrice: "₹13,999",
      duration: "8 weeks",
      features: ["All 4 modules", "1-on-1 speaking", "24/7 support", "Mock tests", "Study materials"]
    },
    {
      title: "IELTS Academic", 
      price: "₹7,999",
      originalPrice: "₹9,999",
      duration: "6 weeks",
      features: ["Academic writing", "Reading strategies", "Listening techniques", "Speaking fluency", "Score guarantee"]
    },
    {
      title: "IELTS General Training",
      price: "₹5,999", 
      originalPrice: "₹7,999",
      duration: "4 weeks",
      features: ["General writing", "Practical English", "Job interview prep", "Immigration guidance", "Fast-track"]
    }
  ];

  const paymentFeatures = [
    "Secure 256-bit SSL encryption",
    "100% money-back guarantee",
    "Instant course access",
    "24/7 customer support",
    "Multiple payment options",
    "EMI options available"
  ];

  return (
    <section id="payment" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Secure Payment</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose your course and complete your enrollment with our secure payment system.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Course Selection */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-xl p-6 sticky top-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Select Your Course</h3>
              
              <div className="space-y-4">
                {courses.map((course, index) => (
                  <div 
                    key={index}
                    onClick={() => setSelectedCourse(course)}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                      selectedCourse?.title === course.title 
                        ? 'border-teal-500 bg-teal-50' 
                        : 'border-gray-200 hover:border-teal-300'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-gray-900">{course.title}</h4>
                      <div className="text-right">
                        <div className="text-lg font-bold text-gray-900">{course.price}</div>
                        <div className="text-sm text-gray-500 line-through">{course.originalPrice}</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mb-2">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{course.duration}</span>
                      </div>
                    </div>
                    <div className="text-xs text-gray-500">
                      {course.features.slice(0, 2).join(' • ')}
                    </div>
                  </div>
                ))}
              </div>

              {selectedCourse && (
                <div className="mt-6 p-4 bg-teal-50 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Selected Course</h4>
                  <div className="text-sm text-gray-600">
                    <p>{selectedCourse.title}</p>
                    <p className="font-semibold text-teal-600">{selectedCourse.price}</p>
                  </div>
                </div>
              )}

              <div className="mt-6 space-y-2">
                {paymentFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2 text-sm text-gray-600">
                    <CheckCircle className="h-4 w-4 text-teal-500" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Payment Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div className="flex items-center space-x-3 mb-6">
                <Shield className="h-8 w-8 text-teal-600" />
                <h3 className="text-2xl font-bold text-gray-900">Payment Details</h3>
              </div>

              {!selectedCourse && (
                <div className="text-center py-8">
                  <p className="text-gray-500">Please select a course to proceed with payment.</p>
                </div>
              )}

              {selectedCourse && (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Personal Information */}
                  <div className="space-y-4">
                    <h4 className="text-lg font-semibold text-gray-900">Personal Information</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                          placeholder="Your full name"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                          placeholder="your.email@example.com"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                        placeholder="+91 98765 43210"
                      />
                    </div>
                  </div>

                  {/* Payment Method Selection */}
                  <div className="space-y-4">
                    <h4 className="text-lg font-semibold text-gray-900">Payment Method</h4>
                    <div className="grid grid-cols-3 gap-4">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('card')}
                        className={`p-4 rounded-lg border-2 text-center transition-all duration-200 ${
                          paymentMethod === 'card' 
                            ? 'border-teal-500 bg-teal-50' 
                            : 'border-gray-200 hover:border-teal-300'
                        }`}
                      >
                        <CreditCard className="h-6 w-6 mx-auto mb-2" />
                        <span className="text-sm font-medium">Card</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('upi')}
                        className={`p-4 rounded-lg border-2 text-center transition-all duration-200 ${
                          paymentMethod === 'upi' 
                            ? 'border-teal-500 bg-teal-50' 
                            : 'border-gray-200 hover:border-teal-300'
                        }`}
                      >
                        <div className="h-6 w-6 mx-auto mb-2 bg-orange-500 rounded text-white text-xs flex items-center justify-center font-bold">₹</div>
                        <span className="text-sm font-medium">UPI</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('netbanking')}
                        className={`p-4 rounded-lg border-2 text-center transition-all duration-200 ${
                          paymentMethod === 'netbanking' 
                            ? 'border-teal-500 bg-teal-50' 
                            : 'border-gray-200 hover:border-teal-300'
                        }`}
                      >
                        <div className="h-6 w-6 mx-auto mb-2 bg-blue-500 rounded text-white text-xs flex items-center justify-center font-bold">🏦</div>
                        <span className="text-sm font-medium">Net Banking</span>
                      </button>
                    </div>
                  </div>

                  {/* Payment Details */}
                  {paymentMethod === 'card' && (
                    <div className="space-y-4">
                      <h4 className="text-lg font-semibold text-gray-900">Card Details</h4>
                      <div>
                        <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700 mb-2">
                          Card Number *
                        </label>
                        <input
                          type="text"
                          id="cardNumber"
                          name="cardNumber"
                          required
                          value={formData.cardNumber}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                          placeholder="1234 5678 9012 3456"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-700 mb-2">
                            Expiry Date *
                          </label>
                          <input
                            type="text"
                            id="expiryDate"
                            name="expiryDate"
                            required
                            value={formData.expiryDate}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                            placeholder="MM/YY"
                          />
                        </div>
                        <div>
                          <label htmlFor="cvv" className="block text-sm font-medium text-gray-700 mb-2">
                            CVV *
                          </label>
                          <input
                            type="text"
                            id="cvv"
                            name="cvv"
                            required
                            value={formData.cvv}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                            placeholder="123"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'upi' && (
                    <div className="space-y-4">
                      <h4 className="text-lg font-semibold text-gray-900">UPI Details</h4>
                      <div>
                        <label htmlFor="upiId" className="block text-sm font-medium text-gray-700 mb-2">
                          UPI ID *
                        </label>
                        <input
                          type="text"
                          id="upiId"
                          name="upiId"
                          required
                          value={formData.upiId}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                          placeholder="yourname@paytm"
                        />
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'netbanking' && (
                    <div className="space-y-4">
                      <h4 className="text-lg font-semibold text-gray-900">Net Banking</h4>
                      <p className="text-gray-600">You will be redirected to your bank's secure payment gateway.</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full bg-teal-600 hover:bg-teal-700 text-white py-4 px-6 rounded-lg font-semibold text-lg flex items-center justify-center space-x-2 transition-all duration-200 transform hover:scale-105 shadow-lg"
                  >
                    <Shield className="h-5 w-5" />
                    <span>Pay {selectedCourse.price} Securely</span>
                  </button>

                  <p className="text-xs text-gray-500 text-center">
                    By proceeding, you agree to our Terms of Service and Privacy Policy. 
                    Your payment is secured with 256-bit SSL encryption.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Payment;