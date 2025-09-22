import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Github } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Finance Management App",
      description:
        "A personal finance management system with budgeting, expense tracking, and data visualization dashboards to help users take control of their finances.",
      image:
        "https://images.pexels.com/photos/4386372/pexels-photo-4386372.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["React", "Node.js", "Javascript", "Chart.js", "Tailwind CSS"],
      githubUrl: "https://github.com/KijoSal-dev/Finance-mgt-app",
      featured: true,
    },
    {
      title: "HR Benefits App",
      description:
        "Human resource platform to manage employee benefits, leave requests, and wellness programs with analytics and secure access control.",
      image:
        "https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["Next.js", "JavaScript", "Chart.js", "Bootstrap 5", "CSS", "HTML5"],
      githubUrl: "https://github.com/KijoSal-dev/hr-benefits-app",
      featured: true,
    },
    {
      title: "Cryptocurrency Advisor",
      description:
        "AI-powered cryptocurrency advisor that provides price predictions, portfolio insights, and market trend analysis using real-time APIs.",
      image:
        "https://images.pexels.com/photos/8437007/pexels-photo-8437007.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["Python", "TypeScript", "JavaScript", "HTML", "CSS"],
      githubUrl: "https://github.com/KijoSal-dev/Cryptocurrency-Advisor-",
      featured: false,
    },
    {
      title: "Task Manager",
      description:
        "Collaborative task management tool with drag-and-drop functionality, real-time notifications, and role-based permissions for teams.",
      image:
        "https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["React", "Python", "JavaScript", "CSS", "HTML5"],
      githubUrl: "https://github.com/KijoSal-dev/Task_Manager",
      featured: false,
    },
    {
      title: "Polling App with QR Codes",
      description:
        "Interactive polling platform where users vote by scanning QR codes. Features include real-time result updates and secure participation tracking.",
      image:
        "https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["Next.js", "Supabase", "Tailwind CSS", "QR Code API", "JavaScript", "TypeScript"],
      githubUrl: "https://github.com/KijoSal-dev/polling-app-qr-code",
      featured: false,
    },
    {
      title: "AI Tutor for Special Needs Learners",
      description:
        "An AI-powered tutoring application designed for learners with special needs. Provides adaptive learning, speech-to-text, and interactive exercises for personalized support.",
      image:
        "https://images.pexels.com/photos/5427657/pexels-photo-5427657.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["Python", "Streamlit", "SQLite", "Pandas", "Matplotlib", "CSS"],
      githubUrl: "https://github.com/KijoSal-dev/strml1-learners",
      featured: false,
    },
  ];

  const featuredProjects = projects.filter((project) => project.featured);
  const otherProjects = projects.filter((project) => !project.featured);

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Featured Projects
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-8" />
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Here are some of my projects in AI, software engineering, and data science — 
              showcasing problem-solving, automation, and user-focused design.
            </p>
          </div>

          {/* Featured Projects */}
          <div className="grid lg:grid-cols-2 gap-8 mb-16">
            {featuredProjects.map((project, index) => (
              <Card
                key={index}
                className="overflow-hidden hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>
                <CardHeader>
                  <CardTitle className="text-xl text-foreground flex items-center justify-between">
                    {project.title}
                    <Badge variant="secondary" className="bg-blue-500 text-white">
                      Featured
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="View Code on GitHub"
                    className="flex-1"
                  >
                    <Button size="sm" variant="outline" className="w-full">
                      <Github className="mr-2 h-4 w-4" />
                      Code
                    </Button>
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Other Projects */}
          <div>
            <h3 className="text-2xl font-semibold text-foreground mb-8 text-center">
              More Projects
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherProjects.map((project, index) => (
                <Card
                  key={index}
                  className="overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 group"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="text-lg text-foreground">{project.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1 mb-4">
                      {project.technologies.slice(0, 3).map((tech, techIndex) => (
                        <Badge key={techIndex} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                      {project.technologies.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{project.technologies.length - 3}
                        </Badge>
                      )}
                    </div>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="View Code on GitHub"
                      className="flex-1"
                    >
                      <Button size="sm" variant="outline" className="w-full text-xs">
                        <Github className="mr-1 h-3 w-3" />
                        Code
                      </Button>
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
