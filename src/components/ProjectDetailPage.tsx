import { motion } from "motion/react";
import {
  ArrowLeft,
  Calendar,
  Users,
  Target,
} from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useNavigate, useParams } from "react-router-dom";
import React from "react";
import Zoom from "react-medium-image-zoom";
import "react-medium-image-zoom/dist/styles.css";

export function ProjectDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams(); 
  const projectId = Number(id);


interface ProjectDetailPageProps {
  projectId: number;
  onNavigate: (page: string) => void;
}
  // Mock project data - in a real app, this would be fetched based on projectId
  const projects: Record<number, any> = {
    1: {
      title: "Hotel Booking Website",
      category: "Web App",
      client: "Regnum Pavilion",
      date: "August 2025",
      duration: "3 months",
      team: "4 designers, 3 developers",
      hero: "/regpav1.png?w=1200&h=800&fit=crop",
      overview: "A comprehensive hotel booking platform designed to streamline reservations, enhance user experience, and boost occupancy rates for hospitality businesses.",
      challenge: "The client needed a solution that enables people from all over the world to make bookings and reservations for services in the hotel.",
      solution: "We designed a modular, scalable platform with a focus on user experience and performance. The interface was built with accessibility in mind, featuring easy navigation, easy-to-fill forms and a seamless booking process.",
      result: "The platform increased bookings by 40% User satisfaction scores reached 4.8/5, and the client saw a 200% increase in user adoption within the first quarter.",
      role: "Full-stack design and development, from initial research through launch and post-launch optimization.",
      images: [
        "/regpav1.png?w=1200&h=800&fit=crop",
        "/regpav2.png?w=1200&h=800&fit=crop",
        "/regpav3.png?w=1200&h=800&fit=crop",
        "/regpav4.png?w=1200&h=800&fit=crop",
        "/regpav5.png?w=1200&h=800&fit=crop",
        "/regpav6.png?w=1200&h=800&fit=crop",
        "/regpav7.png?w=1200&h=800&fit=crop",
        "/regpav8.png?w=1200&h=800&fit=crop",
        "/regpav9.png?w=1200&h=800&fit=crop",
        "/regpav10.png?w=1200&h=800&fit=crop",
        "/regpav11.png?w=1200&h=800&fit=crop",
      ],
    },
    2: {
      title: "Substrybe Mobile App",
      category: "Mobile UI",
      client: "Substrybe Inc.",
      date: "August 2025",
      duration: "1 month",
      team: "2 designers",
      hero: "/substrybe1.png?w=1200&h=800&fit=crop",
      overview: "A mobile UI concept for Substrybe, a subscription management app designed to help users track, organize, and optimize all their digital subscriptions from one place.",
      challenge: "Users increasingly struggle with forgotten subscriptions, unexpected charges, and the difficulty of tracking multiple renewal dates. The challenge was to design an interface that makes subscription management simple, friendly, and transparent.",
      solution: "We designed a sleek mobile UI featuring dashboards for active subscriptions, renewal reminders, spending analytics, and cancellation options. The design uses soft colors, smooth iconography, and logical content grouping to keep the experience calm and intuitive.",
      result: "The resulting UI delivers clarity and control. It helps users understand their monthly spending, avoid unwanted renewals, and manage their digital life with ease. The design is clean, approachable, and aligned with modern mobile UX standards.",
      role: "The resulting UI delivers clarity and control. It helps users understand their monthly spending, avoid unwanted renewals, and manage their digital life with ease. The design is clean, approachable, and aligned with modern mobile UX standards.",
      images: [
        "/substrybe2.png?w=1200&h=800&fit=crop",
        "/substrybe3.png?w=1200&h=800&fit=crop",
        "/substrybe4.png?w=1200&h=800&fit=crop",
      ],
    },
    3: {
      title: "Developer Dashboard",
      category: "Web App",
      client: "DevTools Co.",
      date: "July 2025",
      duration: "2 months",
      team: "2 designers, 4 developers",
      hero: "/dashapp1.png?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMGNvZGV8ZW58MXx8fHwxNzYwNDYzOTYwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      overview: "A modern internal dashboard designed to help organizations visualize employee workloads, monitor active projects, and improve team productivity. It brings clarity to task distribution through clean interfaces and data-driven insights.",
      challenge: "Teams often struggle with scattered project information, uneven task distribution, and difficulty identifying bottlenecks. Managers lack a central tool that provides a real-time snapshot of who is doing what.",
      solution: "We designed and built a responsive dashboard that displays employee workloads, ongoing projects, deadlines, and performance indicators. The app uses intuitive UI sections, color-coded workload states, and smart filters that allow team leads to view responsibilities at a glance.",
      result: "The dashboard provides instant visibility into team capacity, reduces confusion around task ownership, and supports better planning. It creates a structured environment where managers can make informed decisions and employees stay aligned with their priorities.",
      role: "Full design and frontend development, data visualization, and API integration.",
      images: [
        "/dashapp2.png?w=1200&h=800&fit=crop",
        "/dashapp3.png?w=1200&h=800&fit=crop",
        "/dashapp4.png?w=1200&h=800&fit=crop",
        "/dashapp5.png?w=1200&h=800&fit=crop",
        "/dashapp6.png?w=1200&h=800&fit=crop",
      ],
    },
    4: {
      title: "E-commerce Platform",
      category: "Web App",
      client: "Veloura Perfumes",
      date: "September 2025",
      duration: "2 months",
      team: "2 designers, 2 developers",
      hero: "/ecomm1.png?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMGNvZGV8ZW58MXx8fHwxNzYwNDYzOTYwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      overview: "A stylish, conversion-focused e-commerce platform created for a boutique perfume brand. The website highlights product details, fragrance notes, and customer reviews with a premium aesthetic.",
      challenge: "The perfume brand needed a digital storefront that felt luxurious while still being simple to navigate. It needed to showcase fragrances in a way that communicates scent, personality, and value without overwhelming users.",
      solution: "We created a clean, elegant e-commerce website with high-quality visuals, smart product categorization, and a streamlined checkout flow. The UI emphasizes brand identity with smooth transitions, minimal layouts, and bold product displays that help users quickly discover scents.",
      result: "The final interface simulates an in-store luxury experience online. It enhances product discovery, encourages browsing, and presents fragrances in an appealing, story-driven format that improves customer engagement and purchase confidence.",
      role: "Full design and frontend development, data visualization, and API integration.",
      images: [
        "/ecomm2.png?w=1200&h=800&fit=crop",
        "/ecomm3.png?w=1200&h=800&fit=crop",
        "/ecomm4.png?w=1200&h=800&fit=crop",
        "/ecomm5.png?w=1200&h=800&fit=crop",
      ],
    },
  };

   const project = projects[projectId];
  if (!project) return navigate("/portfolio");

  /** --------------------------
   * LIGHTBOX STATE
   * -------------------------- */
  const [index, setIndex] = React.useState<number | null>(null);

  const next = () =>
    setIndex((prev) =>
      prev! < project.images.length - 1 ? prev! + 1 : 0
    );

  const previous = () =>
    setIndex((prev) =>
      prev! > 0 ? prev! - 1 : project.images.length - 1
    );

  /** --------------------------
   * SWIPE HANDLERS
   * -------------------------- */
  const startX = React.useRef<number | null>(null);

  const handleStart = (e: any) => {
    startX.current = e.touches ? e.touches[0].clientX : e.clientX;
  };

  const handleEnd = (e: any) => {
    if (startX.current === null) return;

    const endX = e.changedTouches
      ? e.changedTouches[0].clientX
      : e.clientX;

    const diff = startX.current - endX;

    if (diff > 50) next();
    if (diff < -50) previous();

    startX.current = null;
  };

  /** --------------------------
   * KEYBOARD CONTROLS
   * -------------------------- */
  React.useEffect(() => {
    if (index === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") previous();
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [index]);

  return (
    <div className="pt-20">

      {/* ---------------- BACK BUTTON ---------------- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <Button
          variant="ghost"
          onClick={() => navigate("/portfolio")}
          className="mb-8 -ml-4"
        >
          <ArrowLeft className="mr-2" /> Back to Portfolio
        </Button>
      </div>

      {/* ---------------- HERO ---------------- */}
      <motion.div
        className="w-full h-[60vh] relative mb-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <ImageWithFallback
          src={project.hero}
          alt={project.title}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-linear-to-t from-background to-transparent" />
      </motion.div>

      {/* ---------------- HEADER ---------------- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-primary mb-4">{project.category}</p>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl mb-8">
            {project.title}
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-muted-foreground">
            <div className="flex gap-3">
              <Calendar className="text-primary" />
              <div>
                <p className="text-sm">Date</p>
                <p className="text-foreground">{project.date}</p>
              </div>
            </div>

            <div className="flex gap-3">
              <Target className="text-primary" />
              <div>
                <p className="text-sm">Client</p>
                <p className="text-foreground">{project.client}</p>
              </div>
            </div>

            <div className="flex gap-3">
              <Users className="text-primary" />
              <div>
                <p className="text-sm">Team</p>
                <p className="text-foreground">{project.team}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ---------------- OVERVIEW ---------------- */}
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          <motion.div
            className="md:col-span-2 space-y-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <section>
              <h2 className="text-3xl mb-4">Project Overview</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                {project.overview}
              </p>
            </section>

            <section>
              <h2 className="text-3xl mb-4">The Challenge</h2>
              <p className="text-lg text-muted-foreground">
                {project.challenge}
              </p>
            </section>

            <section>
              <h2 className="text-3xl mb-4">Our Solution</h2>
              <p className="text-lg text-muted-foreground">
                {project.solution}
              </p>
            </section>

            <section>
              <h2 className="text-3xl mb-4">The Result</h2>
              <p className="text-lg text-muted-foreground">
                {project.result}
              </p>
            </section>
          </motion.div>

          {/* ---------------- SIDEBAR ---------------- */}
          <aside>
            <motion.div
              className="bg-white rounded-2xl p-8 sticky top-28 shadow-sm"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h3 className="text-xl mb-4">Our Role</h3>
              <p className="text-muted-foreground mb-6">{project.role}</p>

              <h3 className="text-xl mb-4">Project Details</h3>
              <p className="text-muted-foreground">
                <strong className="text-foreground">Duration:</strong>{" "}
                {project.duration}
              </p>
              <p className="text-muted-foreground mb-6">
                <strong className="text-foreground">Team Size:</strong>{" "}
                {project.team}
              </p>

              <Button
                size="lg"
                className="w-full bg-primary hover:bg-primary/90 text-white"
                onClick={() => navigate("/contact")}
              >
                Start Your Project
              </Button>
            </motion.div>
          </aside>
        </div>

        {/* ---------------- GALLERY ---------------- */}
        <h2 className="text-3xl mb-8">Project Gallery</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {project.images.map((img: string, i: number) => (
            <div
              key={i}
              className="rounded-lg overflow-hidden cursor-pointer"
              onClick={() => setIndex(i)}
            >
              <ImageWithFallback
                src={img}
                alt={`${project.title} image ${i + 1}`}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>

      {/* ---------------- FULLSCREEN LIGHTBOX ---------------- */}
      {index !== null && (
        <motion.div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-9999"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {/* Close on background click */}
          <div
            className="absolute inset-0 cursor-pointer"
            onClick={() => setIndex(null)}
          />

          {/* IMAGE + PINCH SUPPORT */}
          <div
            className="relative z-50 max-w-[95%] max-h-[90%]"
            onTouchStart={handleStart}
            onTouchEnd={handleEnd}
            onMouseDown={handleStart}
            onMouseUp={handleEnd}
          >
            <Zoom>
              <img
                src={project.images[index]}
                className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-xl"
              />
            </Zoom>
          </div>

          {/* LEFT ARROW */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              previous();
            }}
            className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full"
          >
            <ArrowLeft className="w-7 h-7" />
          </button>

          {/* RIGHT ARROW */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full"
          >
            <ArrowLeft className="w-7 h-7 rotate-180" />
          </button>
        </motion.div>
      )}
    </div>
  );
}

