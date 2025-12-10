"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import { Globe, Laptop, Code, Cloud, HeartHandshake, CalendarRange } from "lucide-react";

const projects = [
  {
    title: "Personal Portfolio Website",
    description:
      "A modern, animated portfolio built using Next.js, Tailwind CSS, and Framer Motion to showcase my experience and skills.",
    icon: Globe,
    technologies: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
    category: "Frontend",
  },
  {
    title: "MERN Notes App",
    description:
      "A full-stack notes management application with user authentication, CRUD operations, and secure JWT-based login.",
    icon: Laptop,
    technologies: ["MongoDB", "Express", "React", "Node.js", "JWT"],
    category: "Full Stack",
  },
  {
    title: "Student Management System",
    description:
      "Java-based backend system using Spring Boot, Hibernate, and MySQL to manage students, grades, courses, and staff.",
    icon: Code,
    technologies: ["Java", "Spring Boot", "Hibernate", "MySQL"],
    category: "Java Backend",
  },
  {
    title: "Weather App",
    description:
      "A responsive weather forecasting application that displays real-time weather details using OpenWeatherMap API.",
    icon: Cloud,
    technologies: ["React", "API", "Tailwind CSS"],
    category: "Frontend",
  },

  // -----------------------------------------------------------
  // ⭐ NEWLY ADDED PROJECTS
  // -----------------------------------------------------------

  {
    title: "Food Donation Management System",
    description:
      "A mobile-friendly application that connects food donors with NGOs. Includes donor app, NGO dashboard, real-time pickup tracking, and request management.",
    icon: HeartHandshake,
    technologies: ["React", "Node.js", "MongoDB", "Express", "REST APIs"],
    category: "Full Stack",
  },
  {
    title: "Campus Event Management System",
    description:
      "Full-stack web platform for managing campus events, including event creation, registrations, scheduling, and admin dashboard. Built using Spring Boot backend and React-Vite frontend.",
    icon: CalendarRange,
    technologies: ["Java", "Spring Boot", "React", "Vite", "MySQL"],
    category: "Full Stack",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-12 bg-muted/30">
      <div className="container mx-auto px-4">
        
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Projects</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A showcase of my frontend, backend, and full-stack development work across different technologies.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const IconComponent = project.icon;
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
                className="h-full"
              >
                <Card className="h-full flex flex-col group hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                        <IconComponent className="w-6 h-6 text-primary" />
                      </div>
                      <Badge variant="outline">{project.category}</Badge>
                    </div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {project.title}
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="flex-1 flex flex-col">
                    <p className="text-muted-foreground mb-4 flex-1">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
