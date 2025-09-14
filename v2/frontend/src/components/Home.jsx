import React from 'react';
// // import { button } from '../ui/button';
// // import { Card } from '../ui/card';
// import { ImageWithFallback } from '../figma/ImageWithFallback';
import CardSwap, { Card } from '../Reactbits/CardSwap'
import InfiniteMenu from '../Reactbits/InfiniteMenu';
import SpotlightCard from '../Reactbits/SpotlightCard';
import Silk from '../Reactbits/Silk';
import ShinyText from '../Reactbits/ShinyText';
import image from '../assets/home.png';
import TiltedCard from '../Reactbits/TiltedCard';
import feature1 from '../assets/feature1.png';
import feature2 from '../assets/feature2.png';
import { useNavigate } from 'react-router-dom';
import Home1 from '../assets/home1.jpg';
import image1 from '../assets/1.png';
import image2 from '../assets/2.png';
import image3 from '../assets/3.png';
import image4 from '../assets/4.png';
import image5 from '../assets/5.png';
import image6 from '../assets/6.png';



import {
  Brain,
  MessageSquare,
  BarChart3,
  Clock,
  Users,
  Target,
  CheckCircle,
  Star,
  ArrowRight
} from 'lucide-react';

export const Home = ({ onNavigate }) => {
//   const features = [
//     {
//       icon: Brain,
//       title: "AI-Powered Interviews",
//       description: "Practice with sophisticated AI that adapts to your responses and provides realistic interview scenarios."
//     },
//     {
//       icon: MessageSquare,
//       title: "Real-time Feedback",
//       description: "Get instant feedback on your answers, communication style, and areas for improvement."
//     },
//     {
//       icon: BarChart3,
//       title: "Detailed Analytics",
//       description: "Track your progress with comprehensive performance metrics and personalized insights."
//     },
//     {
//       icon: Clock,
//       title: "Timed Practice",
//       description: "Simulate real interview conditions with customizable time limits and pressure scenarios."
//     },
//     {
//       icon: Users,
//       title: "Multiple Roles",
//       description: "Practice for various positions from software engineering to product management."
//     },
//     {
//       icon: Target,
//       title: "Skill Assessment",
//       description: "Identify strengths and weaknesses with detailed skill breakdowns and recommendations."
//     }
//   ];
    const features = [
    {
      icon: <Brain className="w-8 h-8 text-primary mb-2" />,
      title: "AI-Powered Interviews",
      description: "Practice with sophisticated AI that adapts to your responses and provides realistic interview scenarios.",
      imageSrc:image1
    },
    {
      icon: <MessageSquare className="w-8 h-8 text-primary mb-2" />,
      title: "Real-time Feedback",
      description: "Get instant feedback on your answers, communication style, and areas for improvement.",
      imageSrc:image2
    },
    {
      icon: <BarChart3 className="w-8 h-8 text-primary mb-2" />,
      title: "Detailed Analytics",
      description: "Track your progress with comprehensive performance metrics and personalized insights.",
      imageSrc:image3
    },
    {
      icon: <Clock className="w-8 h-8 text-primary mb-2" />,
      title: "Timed Practice",
      description: "Simulate real interview conditions with customizable time limits and pressure scenarios.",
      imageSrc:image4
    },
    {
      icon: <Users className="w-8 h-8 text-primary mb-2" />,
      title: "Multiple Roles",
      description: "Practice for various positions from software engineering to product management.",
      imageSrc:image5
    },
    {
      icon: <Target className="w-8 h-8 text-primary mb-2" />,
      title: "Skill Assessment",
      description: "Identify strengths and weaknesses with detailed skill breakdowns and recommendations.",
      imageSrc:image6
    }
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Software Engineer at wasd",
      content: "IntelliMock helped me land my dream job. The AI feedback was incredibly insightful.",
      rating: 5
    },
    {
      name: "Michael Rodriguez",
      role: "Product Manager at abc",
      content: "The realistic interview scenarios gave me the confidence I needed for my interviews.",
      rating: 5
    },
    {
      name: "Emily Johnson",
      role: "Data Scientist at xyz",
      content: "The detailed analytics helped me improve my weak areas systematically.",
      rating: 5
    }
  ];


  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-black text-white">
      {/* <div className="absolute inset-0-z-10 pointer-events-none"
      style={{ width: '100%', height: '100%' }}>
        <Silk
          speed={5}
          scale={1}
          color="#1C6EA4"
          noiseIntensity={0.8}
          rotation={0}
          style={{ width: '100%', height: '100%' }}
        />
      </div> */}

      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-screen z-10">
        {/* Silk Background */}
        <div
          className="absolute inset-0-z-10 pointer-events-none"
          style={{ width: '100%', height: '100%' }}
        >
          <Silk
            speed={5}
            scale={1}
            color="#1C6EA4"
            noiseIntensity={0.8}
            rotation={0}
            style={{ width: '100%', height: '100%' }}
          />
        </div>

        {/* Content over Silk */}
        <div className="container mx-auto ml-10 px-4 py-20 lg:py-28 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <div className="max-w-xl space-y-8">
              <div className="inline-flex text-black font-medium items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-blue-400 to-purple-600 text-primary text-sm">
                <Brain className="w-4 h-4" />
                AI-Powered Interview Practice
              </div>

              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Master Your Next{' '}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
                  Interview
                </span>
              </h1>

              <p className="text-xl text-muted-foreground leading-relaxed">
                Practice with our AI interview simulator and get personalized feedback
                to boost your confidence and land your dream job.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  className="bg-white font-semibold bg-opacity-100 text-black hover:bg-gradient-to-r from-blue-400 to-purple-600 hover:font-semibold px-8 py-4 text-lg rounded shadow hover:bg-primary-dark flex items-center gap-2"
                  onClick={() => navigate('/interview')}
                  
                >
                  Start Practicing Free
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  className="border border-primary text-primary px-8 py-4 text-lg rounded hover:bg-primary/10"
                  onClick={() => navigate('/register')}
                >
                  Sign In
                </button>
              </div>

              <div className="flex items-center gap-8 text-sm text-muted-foreground mt-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  No credit card required
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  Start in 30 seconds
                </div>
              </div>
            </div>

            {/* Right image box */}
            <div className="aspect-w-4 aspect-h-3 max-h-[100%] max-w-[90%] rounded-2xl overflow-hidden border border-border bg-gradient-to-br from-primary/10 to-purple-500/10 shadow-lg">
              <img
                src= {Home1}
                // src ={image}
                height={300}
                width={300}
                alt="Professional interview setting"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
                  
      {/* Features Section */}
      {/* <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold">
              Everything You Need to Ace Your Interview
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our comprehensive platform provides all the tools and insights you need 
              to prepare effectively and perform your best.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* {features.map((feature, index) => (
              <Card key={index} className="p-6 h-full hover:shadow-lg transition-shadow">
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </Card>
            ))} */}
          {/* </div> */}
        {/* </div> */}
       {/* </section> */} 
    

    <section className="py-20 p-3 bg-muted/30 mt-25 z-10">
      <div className="container mx-auto px-4 flex flex-col items-center">
        {/* Heading & Paragraph */}
        <div className="max-w-8xl w-full mb-12 text-center">
          <h1 className="text-5xl font-bold mb-5">
            Everything You Need to Ace Your Interview
          </h1>
          <p className="text-base text-muted-foreground max-w-3xl mb-10 mx-auto">
            <ShinyText
              text="Our comprehensive platform provides all the tools and insights you need to prepare effectively and perform your best."
              disabled={false}
              speed={3}
              className="custom-class text-xl text-[#1C6EA4]"
            />
          </p>
        </div>

        {/* Tilted Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl w-full justify-center">
          {features.map((feature, idx) => (
            <TiltedCard
              key={idx}
              imageSrc={feature.imageSrc} // replace or add imageSrc to features
              altText={feature.title}
              captionText={feature.title}
              containerHeight="300px"
              containerWidth="300px"
              imageHeight="300px"
              imageWidth="300px"
              rotateAmplitude={12}
              scaleOnHover={1.2}
              showMobileWarning={false}
              showTooltip={true}
              displayOverlayContent={true}
              overlayContent={
                <p className="tilted-card-demo-text  p-6 text-center px-5">
                  <div className='bg-black bg-opacity-50 p-2 rounded-lg text-white font-semibold'>
                    {feature.title}
                  </div>
                  
                </p>
              }
            />
          ))}
        </div>
      </div>
    </section>



      {/* Testimonials Section */}
      <section className="py-20 mt-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold">
              Loved by Professionals Worldwide
            </h2>
            <p className="text-xl text-muted-foreground">
              Join thousands who have successfully improved their interview skills
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <SpotlightCard
                key={index}
                className="custom-spotlight-card p-6 rounded-xl"
                spotlightColor="rgba(59, 130, 246, 0.5)"
              >
                <div className="space-y-4">
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground italic">
                    "{testimonial.content}"
                  </p>
                  <div>
                    <div className="font-bold text-lg">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 via-blue-500/10 to-purple-500/10">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl lg:text-4xl font-bold">
              Ready to Transform Your Interview Performance?
            </h2>
            <p className="text-xl text-muted-foreground">
              Join thousands of professionals who have already improved their interview 
              skills and landed their dream jobs with IntelliMock.
            </p>
            <button 
              size="lg" 
              className="text-lg px-8 py-6 bg-white text-black font-semibold rounded-2xl shadow hover:bg-gradient-to-r from-blue-400 to-purple-600 hover:font-semibold flex items-center gap-2 mx-auto"
              onClick={() => navigate('/login')}
            >
              Get Started Now - It's Free
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
            {/* <p className="text-sm text-muted-foreground">
              No credit card required • Start practicing in seconds
            </p> */}
          </div>
        </div>
      </section>

    </div>
  );
};