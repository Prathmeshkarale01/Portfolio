"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, MapPin, Building } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const experiences = [
  {
    company: "LTIMindtree",
    position: "LTIMindtree",
    duration: "06/2021 – 06/2025",
    location: "Mumbai, Maharashtra, India",
    description:
      "Refined data science skills during COVID-19, contributing to ESG projects for a Fortune 500 client. Built RAG pipelines for CRM automation and gained expertise in Python, TensorFlow, Keras, and PyTorch.",
    type: "",
  },
  {
    company: "IIT Bombay",
    position: "Project Research Associate",
    duration: "07/2025 – Present ",
    location: "Mumbai, Maharashtra, India",
    description:
      "Applied AI/ML for industrial fault detection and mineral exploration, built MLOps pipelines, led research teams, and enhanced Python and optimization skills.",
    type: "",
  },
  {
    company: "IIT Bombay",
    position: "Research Intern",
    duration: "9/2024 – Present",
    location: "Mumbai, Maharashtra, India",
    description:
      "Modeled GHG emissions in quick commerce supply chains using ST-GAT. Analyzed delivery impacts on traffic and emissions, developing strategies for mitigation and publication in Transportation Research Part D.",
    type: "",
  },
  {
    company: " University of Washington",
    position: "Research Intern",
    duration: "7/2024 – Present",
    location: " Bothell, USA",
    description:
      "Researched socio-economic and environmental impacts of WFH vs. WFO. Applied metaheuristics and optimization techniques to Green Vehicle Routing Problems, integrating human behavior modeling for sustainable and efficient systems.",
    type: "",
  },
  {
    company: " Centre of Excellence, VJTI Mumbai",
    position: "Research Intern",
    duration: "06/2020 – 12/2020 & 04/2023 –Present",
    location: "Mumbai, Maharashtra, India",
    description:
      "Conducted research on waste segregation using CNNs, improving classification accuracy for efficient waste management. Developed a heat-to-energy conversion system (40% efficiency, patent filed 2024) and applied regression models to optimize machining processes.",
    type: "",
  },
  {
    company: " NCAIR LAB, IIT Bombay",
    position: "Research Intern",
    duration: "04/2019 – Present",
    location: "Mumbai, Maharashtra, India",
    description:
      "Developed geospatial data processing tools for subsurface mineral estimation using PyVista, Rasterio, and Geopandas. Worked on geospatial analysis, image processing, and data-driven modeling while strengthening teamwork and analytical skills.",
    type: "",
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-12">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Experience</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            PhD Researcher, IIT Bombay | Manufacturing, AI & Sustainability
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {experiences.map((exp, index) => (
            <motion.div
              key={`${exp.company}-${exp.position}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card
                className={`h-full relative overflow-hidden ${
                  exp.type === "current" ? "border-primary shadow-lg" : ""
                }`}
              >
                <div className="absolute top-0 right-0 flex gap-2">
                  {exp.type === "current" && (
                    <div className="bg-primary text-primary-foreground px-3 py-1 text-xs font-medium">
                      Current
                    </div>
                  )}
                  {exp.type === "intern" && (
                    <div className="bg-orange-500 text-white px-3 py-1 text-xs font-medium">
                      Internship
                    </div>
                  )}
                </div>
                <CardHeader>
                  <CardTitle className="text-lg mb-2 pr-20">
                    {exp.position}
                  </CardTitle>
                  <div className="flex items-center gap-2 text-muted-foreground mb-2">
                    <Building className="w-4 h-4" />
                    <span className="font-medium text-sm">{exp.company}</span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      <span>{exp.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <MapPin className="w-3 h-3" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    {exp.description}
                  </p>
                  {/* {exp.type === "intern" && (
                    <div className="flex items-center gap-2">
                      <Badge
                        variant="outline"
                        className="text-xs border-orange-200 text-orange-700"
                      >
                        Learning Experience
                      </Badge>
                      <Badge
                        variant="outline"
                        className="text-xs border-orange-200 text-orange-700"
                      >
                        3 Months
                      </Badge>
                    </div>
                  )} */}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
