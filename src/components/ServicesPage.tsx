import { motion } from "motion/react";
import { Code, Palette, Settings, Check } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { useNavigate } from "react-router-dom";

export default function ServicesPage() {
  const navigate = useNavigate();

  const services = [
    {
      icon: <Palette className="w-16 h-16 text-primary" />,
      title: "UI/UX Design",
      description: "Creating intuitive, user-centered designs that combine beauty with functionality.",
      available: true,
      process: [
        "User research and persona development",
        "Information architecture and wireframing",
        "Visual design and prototyping",
        "Usability testing and iteration",
      ],
      deliverables: [
        "User flow diagrams",
        "High-fidelity mockups",
        "Interactive prototypes",
        "Design system documentation",
      ],
    },
    {
      icon: <Code className="w-16 h-16 text-primary" />,
      title: "Software Development",
      description: "Building robust, scalable applications with modern technologies and best practices.",
      available: true,
      process: [
        "Requirements analysis and planning",
        "Architecture design and setup",
        "Agile development sprints",
        "Quality assurance and deployment",
      ],
      deliverables: [
        "Clean, maintainable codebase",
        "Comprehensive documentation",
        "Automated testing suite",
        "Deployment and support",
      ],
    },
    {
      icon: <Settings className="w-16 h-16 text-primary" />,
      title: "Infrastructure Management",
      description: "Ensuring seamless operation and scalability of your digital infrastructure.",
      available: true,
      process: [
        "System monitoring and alerting",
        "Performance optimization",
        "Backup and disaster recovery planning",
        "Security audits and compliance",
      ],
      deliverables: [
        "Infrastructure setup scripts",
        "Monitoring dashboards",
        "Security assessment reports",
        "Disaster recovery plans",
      ],
    }
  ];

  return (
    <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl sm:text-6xl lg:text-7xl mb-6">Our Services</h1>
          <p className="text-xl sm:text-2xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive creative and technical services to bring your vision to life
          </p>
        </motion.div>

        {/* Services List */}
        <div className="space-y-16">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Card className={`overflow-hidden ${!service.available ? "opacity-60" : ""}`}>
                <CardContent className="p-8 md:p-12">
                  <div className="grid md:grid-cols-2 gap-8 md:gap-12">
                    
                    {/* Service Info */}
                    <div>
                      <div className="mb-6">{service.icon}</div>
                      <h2 className="text-3xl sm:text-4xl mb-4">
                        {service.title}
                      </h2>
                      <p className="text-lg text-muted-foreground mb-8">{service.description}</p>

                      {/* Process */}
                      <div className="mb-8">
                        <h3 className="text-xl mb-4">Our Process</h3>
                        <div className="space-y-3">
                          {service.process.map((step, idx) => (
                            <div key={idx} className="flex items-start gap-3">
                              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                                <span className="text-primary">{idx + 1}</span>
                              </div>
                              <p className="text-muted-foreground pt-1">{step}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Deliverables */}
                    <div>
                      <h3 className="text-xl mb-6">What You Get</h3>
                      <div className="space-y-4 mb-8">
                        {service.deliverables.map((item, idx) => (
                          <div key={idx} className="flex items-start gap-3">
                            <Check className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                            <p className="text-muted-foreground pt-1">{item}</p>
                          </div>
                        ))}
                      </div>

                      <Button
                        size="lg"
                        className="bg-primary hover:bg-primary/90 text-white w-full md:w-auto"
                        onClick={() => navigate("/contact")}
                      >
                        Get Started
                      </Button>
                    </div>

                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          className="mt-20 text-center bg-foreground text-background rounded-2xl p-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl sm:text-4xl mb-4 text-background">
            Not Sure Which Service You Need?
          </h2>
          <p className="text-xl text-background/80 mb-8 max-w-2xl mx-auto">
            Let's discuss your project and find the perfect solution together.
          </p>

          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-white"
            onClick={() => navigate("/contact")}
          >
            Schedule a Consultation
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
