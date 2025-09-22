import { Card, CardContent } from '@/components/ui/card';
import { Brain, LineChart, Code2, Lightbulb } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: Brain,
      title: "Artificial Intelligence",
      description: "Exploring the frontiers of AI to build smarter applications, from natural language understanding to intelligent automation."
    },
    {
      icon: LineChart,
      title: "Data Science & Engineering",
      description: "Applying statistical analysis, machine learning, and scalable data pipelines to extract insights that drive decisions."
    },
    {
      icon: Code2,
      title: "Software Engineering",
      description: "Developing reliable, maintainable software systems with a balance of performance, usability, and scalability."
    },
    {
      icon: Lightbulb,
      title: "Innovation & Problem Solving",
      description: "Combining technical expertise with creativity to deliver impactful solutions that address real-world challenges."
    }
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              About Me
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-8" />
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              I am an aspiring AI engineer and software developer passionate about 
              creating solutions at the intersection of data science, software engineering, 
              and intelligent systems. With a background in Business Information Technology 
              and a Data Science & Engineering fellowship, I combine technical depth 
              with problem-solving and innovation.
              My goal is to build impactful applications that leverage AI and data.
            </p>
          </div>

          {/* Main Content */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Left Column - Story */}
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-foreground mb-4">My Journey</h3>
              <p className="text-muted-foreground leading-relaxed">
                My path began with Business Information Technology, where I developed a foundation in 
                systems thinking, software design, and problem-solving. This evolved into a deeper 
                passion for data science and artificial intelligence, leading me to pursue a 
                Data Science & Engineering fellowship. 
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, I specialize in AI-driven software engineering and data science workflows, 
                creating applications that combine intelligent automation with strong software design. 
                I’m particularly passionate about turning raw data into insights and building 
                tools that empower individuals and organizations. 
              </p>
              <p className="text-muted-foreground leading-relaxed">
                When I'm not coding, I enjoy contributing to knowledge-sharing communities, 
                exploring new AI tools, and experimenting with ways technology can 
                transform everyday experiences.
              </p>
            </div>

            {/* Right Column - Stats */}
            <Card className="p-8 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 border-none shadow-xl">
              <CardContent className="p-0">
                <div className="grid grid-cols-2 gap-8">
                  {[
                    { number: "3+", label: "Years in Tech Journey" },
                    { number: "1+", label: "AI & Data Projects" },
                    { number: "2+", label: "Fellowships & Programs" },
                    { number: "∞", label: "Curiosity,Growth,Passion & dedication " }
                  ].map((stat, index) => (
                    <div key={index} className="text-center">
                      <div className="text-3xl font-bold text-blue-500 mb-2">{stat.number}</div>
                      <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Highlights */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, index) => (
              <Card
                key={index}
                className="p-6 text-center hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
              >
                <CardContent className="p-0">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                    <item.icon size={28} className="text-white" />
                  </div>
                  <h4 className="text-lg font-semibold text-foreground mb-3">{item.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
