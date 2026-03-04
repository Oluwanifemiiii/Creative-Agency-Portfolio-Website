import { motion } from "motion/react";
import { useState } from "react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useNavigate } from "react-router-dom";

export function PortfolioPage() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState("all");

  const filters = [
    { id: "all", label: "All Projects" },
    { id: "uiux", label: "UI/UX" },
    { id: "development", label: "Development" },
    { id: "mobile", label: "Mobile" },
    { id: "web", label: "Web App" },
  ];

  const projects = [
    {
      id: 1,
      title: "Hotel Booking Website",
      category: "Web App",
      tags: ["uiux", "development", "web"],
      image:
        "/regpav1.png?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3b3Jrc3BhY2UlMjBkZXNpZ258ZW58MXx8fHwxNzYwNDYwMzk5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "A comprehensive workspace management platform for modern teams",
    },
    {
      id: 2,
      title: "Substrybe",
      category: "Mobile UI",
      tags: ["uiux", "mobile"],
      image:
        "/substrybe1.png?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzYwNDM4NTg2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Secure and intuitive mobile subscription experience",
    },
    {
      id: 3,
      title: "Dashboard Application",
      category: "Web App",
      tags: ["uiux", "development", "web"],
      image:
        "/dashapp1.png?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMGNvZGV8ZW58MXx8fHwxNzYwNDYzOTYwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Analytics and monitoring dashboard for developers",
    },
    {
      id: 4,
      title: "E-Commerce Platform",
      category: "Web App",
      tags: ["development", "web"],
      image: "/ecomm1.png?w=800&h=600&fit=crop",
      description: "Full-featured e-commerce solution with custom integrations",
    },
  ];

  const filteredProjects = projects.filter((project) =>
    activeFilter === "all" ? true : project.tags.includes(activeFilter)
  );

  return (
    <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl sm:text-6xl lg:text-7xl mb-6">Our Work</h1>
          <p className="text-xl sm:text-2xl text-muted-foreground max-w-3xl mx-auto">
            Explore our portfolio of successful projects and see how we've helped clients achieve their goals
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {filters.map((filter) => (
            <Button
              key={filter.id}
              variant={activeFilter === filter.id ? "default" : "outline"}
              onClick={() => setActiveFilter(filter.id)}
              className={
                activeFilter === filter.id
                  ? "bg-primary text-white"
                  : "border-muted-foreground/30 text-foreground hover:border-primary hover:text-primary"
              }
            >
              {filter.label}
            </Button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          layout
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group cursor-pointer"
              onClick={() => navigate(`/project/${project.id}`)}
            >
              <div className="relative overflow-hidden rounded-lg mb-4 aspect-[4/3] bg-white">
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <p className="text-sm mb-2">{project.description}</p>
                  </div>
                </div>
              </div>
              <div className="px-2">
                <h3 className="text-xl mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground">{project.category}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <motion.div
            className="text-center py-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-xl text-muted-foreground">
              No projects found in this category.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
