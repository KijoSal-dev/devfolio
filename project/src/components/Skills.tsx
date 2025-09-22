import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';

const Skills = () => {
  const skillCategories = [
    {
      title: "AI & Machine Learning",
      skills: [
        { name: "TensorFlow / PyTorch", level: 90 },
        { name: "Scikit-learn", level: 88 },
        { name: "Natural Language Processing", level: 85 },
        { name: "Computer Vision", level: 80 }
      ]
    },
    {
      title: "Data Science",
      skills: [
        { name: "Python (Pandas, NumPy)", level: 95 },
        { name: "Data Visualization (Matplotlib/Seaborn)", level: 88 },
        { name: "Statistical Analysis", level: 87 },
        { name: "Machine Learning Ops Concepts", level: 75 }
      ]
    },
    {
      title: "Software Engineering",
      skills: [
        { name: "React / Next.js", level: 90 },
        { name: "TypeScript", level: 88 },
        { name: "Node.js", level: 85 },
        { name: "API Design (Supabase / OpenAI / Google Studio)", level: 87 }
      ]
    },
    {
      title: "AI Tools & Productivity",
      skills: [
        { name: "Jupyter Notebook / Google Colab", level: 90 },
        { name: "Notion / Obsidian", level: 88 },
        { name: "Kaggle / Power BI", level: 85 },
        { name: "Slack AI / Microsoft Copilot", level: 82 }
      ]
    }
  ];

  const technologies = [
    // Core AI + Data Science
    "TensorFlow", "PyTorch", "Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Seaborn",

    // Software Engineering
    "React", "Next.js", "TypeScript", "Node.js", 
    "Supabase", "OpenAI API", "Google Studio",

    // AI Tools & Productivity
    "Jupyter Notebook", "Google Colab", "Notion", "Obsidian",
    "Kaggle", "Power BI", "Slack AI", "Microsoft Copilot"
  ];

  return (
    <section id="skills" className="py-20 bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Skills & Expertise
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-8" />
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              I specialize in AI, software engineering, and data science — using modern tools and
              frameworks to build intelligent, scalable, and impactful solutions.
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {skillCategories.map((category, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-xl text-center text-foreground">
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-foreground">{skill.name}</span>
                        <span className="text-sm text-muted-foreground">{skill.level}%</span>
                      </div>
                      <Progress value={skill.level} className="h-2" />
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Technologies */}
          <Card className="p-8">
            <CardContent className="p-0">
              <h3 className="text-2xl font-semibold text-center text-foreground mb-8">
                Technologies I Work With
              </h3>
              <div className="flex flex-wrap gap-3 justify-center">
                {technologies.map((tech, index) => (
                  <Badge 
                    key={index} 
                    variant="secondary" 
                    className="px-4 py-2 text-sm font-medium hover:bg-blue-500 hover:text-white transition-all duration-300 cursor-default"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Skills;
