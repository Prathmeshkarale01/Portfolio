"use client";

import { motion } from "framer-motion";
import { Separator } from "@/components/ui/separator";
import { Mail, Linkedin, Github, MapPin, Heart, ArrowUp } from "lucide-react";

const socialLinks = [
  {
    name: "Email",
    href: "mailto:karaleprathmesh9@gmail.com",
    icon: Mail,
    color: "hover:text-red-400",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/prathmesh-karale-414a98315/",
    icon: Linkedin,
    color: "hover:text-blue-400",
  },
  {
    name: "GitHub",
    href: "https://github.com/Prathmeshkarale01",
    icon: Github,
    color: "hover:text-gray-400",
  },
];

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const hoverVariants = {
  hover: {
    scale: 1.05,
    transition: {
      duration: 0.2,
      ease: "easeInOut",
    },
  },
};

const iconVariants = {
  hover: {
    scale: 1.2,
    rotate: 5,
    transition: {
      duration: 0.3,
      ease: "easeInOut",
    },
  },
};

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleQuickLinkClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative bg-gradient-to-b from-background to-muted/30 border-t border-border/50">
      {/* Background Decoration */}
      <div className="absolute inset-0 bg-grid-slate-200/[0.02] bg-[size:20px_20px]" />
      
      <div className="container relative mx-auto px-4 py-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12"
        >
          {/* Brand Section */}
          <motion.div
            variants={itemVariants}
            className="space-y-4 lg:space-y-6"
          >
            <motion.div
              whileHover="hover"
              variants={hoverVariants}
              className="inline-block"
            >
              <h3 className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Prathmesh Karale
              </h3>
            </motion.div>
            
            <motion.p
              variants={itemVariants}
              className="text-sm text-muted-foreground leading-relaxed"
            >
              BE in Computer Engineering. Passionate Full-Stack Developer 
              focused on building modern, scalable, and user-friendly applications 
              with cutting-edge technologies.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex items-center gap-2 text-sm text-muted-foreground"
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <MapPin className="w-4 h-4 text-primary" />
              </motion.div>
              <span>Karvenagar, Pune, India</span>
            </motion.div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            variants={itemVariants}
            className="space-y-4 lg:space-y-6"
          >
            <motion.h3 
              variants={itemVariants}
              className="text-lg font-semibold"
            >
              Quick Links
            </motion.h3>
            
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={link.name}
                  variants={itemVariants}
                  custom={index}
                  whileHover="hover"
                  variants={hoverVariants}
                >
                  <button
                    onClick={() => handleQuickLinkClick(link.href)}
                    className="text-sm text-muted-foreground hover:text-primary transition-all duration-300 flex items-center gap-2 group"
                  >
                    <motion.span
                      className="w-1 h-1 bg-primary rounded-full opacity-0 group-hover:opacity-100"
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                    {link.name}
                  </button>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Social Links */}
          <motion.div
            variants={itemVariants}
            className="space-y-4 lg:space-y-6"
          >
            <motion.h3 
              variants={itemVariants}
              className="text-lg font-semibold"
            >
              Connect With Me
            </motion.h3>
            
            <div className="space-y-3">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    variants={itemVariants}
                    custom={index}
                    whileHover="hover"
                    variants={hoverVariants}
                    className={`flex items-center gap-3 text-sm text-muted-foreground ${social.color} group transition-all duration-300 p-2 rounded-lg hover:bg-accent/50`}
                  >
                    <motion.div
                      variants={iconVariants}
                      className="p-1.5 bg-accent rounded-lg group-hover:bg-accent/80 transition-colors"
                    >
                      <Icon className="w-4 h-4" />
                    </motion.div>
                    <span>{social.name}</span>
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Contact Call-to-Action */}
          <motion.div
            variants={itemVariants}
            className="space-y-4 lg:space-y-6"
          >
            <motion.h3 
              variants={itemVariants}
              className="text-lg font-semibold"
            >
              Let&apos;s Collaborate
            </motion.h3>
            
            <motion.p
              variants={itemVariants}
              className="text-sm text-muted-foreground leading-relaxed"
            >
              Open to internships, full-time roles, and exciting collaboration 
              opportunities. Let&apos;s build something amazing together!
            </motion.p>
            
            <motion.div
              variants={itemVariants}
              whileHover="hover"
              variants={hoverVariants}
            >
              <a
                href="mailto:karaleprathmesh9@gmail.com"
                className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-all duration-300 text-sm font-medium"
              >
                <Mail className="w-4 h-4" />
                Start Conversation
              </a>
            </motion.div>
          </motion.div>
        </motion.div>

        <Separator className="my-12 bg-border/50" />

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-center gap-4 text-center"
        >
          <motion.p
            whileHover={{ scale: 1.02 }}
            className="text-sm text-muted-foreground flex items-center gap-1"
          >
            Crafted with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> by Prathmesh Karale
          </motion.p>
          
          <motion.p
            whileHover={{ scale: 1.02 }}
            className="text-sm text-muted-foreground"
          >
            © {new Date().getFullYear()} Prathmesh Karale — All Rights Reserved.
          </motion.p>

          {/* Scroll to Top Button */}
          <motion.button
            onClick={scrollToTop}
            whileHover="hover"
            variants={hoverVariants}
            className="flex items-center gap-2 px-4 py-2 text-sm text-muted-foreground hover:text-primary transition-all duration-300 border border-border rounded-lg hover:border-primary/50"
          >
            Back to Top
            <motion.div
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ArrowUp className="w-4 h-4" />
            </motion.div>
          </motion.button>
        </motion.div>
      </div>
    </footer>
  );
}