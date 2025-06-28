// import { Link } from "react-router-dom";
// import lightl from "../../shared/svgicons/light.png";
// import Darkl from "../../shared/svgicons/Dark.png";
// import { useTheme } from "../../ThemeProvider/ThemeProvider";
// import { cn } from "../../lib/utils";

// export function Footer() {
//   const { theme } = useTheme();

//   return (
//     <footer className="w-full bg-background text-foreground border-t mt-10">
//       <div className="w-full bg-background">
//         <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-4 py-10 grid grid-cols-1 md:grid-cols-5 gap-10">

//           <div className="flex w-full justify-center sm:justify-center md:justify-start ml-[-40px] ">
//             <Link to="/" className="flex items-center gap-2">
//               <img
//                 src={theme === "dark" ? Darkl : lightl}
//                 alt="Logo"
//                 width={250}
//                 height={82}
//                 className={cn("transition-transform duration-300")}
//               />
//             </Link>
//           </div>

//           <div>
//             <h4 className="text-foreground font-semibold mb-2">Platform</h4>
//             <ul className="space-y-1 text-sm text-muted-foreground">
//               <li><Link to="/about" className="hover:underline hover:text-foreground">About Us</Link></li>
//               <li><Link to="/team" className="hover:underline hover:text-foreground">Team</Link></li>
//               <li><Link to="/careers" className="hover:underline hover:text-foreground">Careers</Link></li>
//               <li><Link to="/Home" className="hover:underline hover:text-foreground">Home</Link></li>
//             </ul>
//           </div>
        

//           <div>
//             <h4 className="text-foreground font-semibold mb-2">Resources</h4>
//             <ul className="space-y-1 text-sm text-muted-foreground">
//               <li><Link to="/blog" className="hover:underline hover:text-foreground">Blog</Link></li>
//               <li><Link to="/guides" className="hover:underline hover:text-foreground">Guides</Link></li>
//               <li><Link to="/help" className="hover:underline hover:text-foreground">Help Center</Link></li>
//               <li><Link to="/Course" className="hover:underline hover:text-foreground">Corses</Link></li>
//             </ul>
//           </div>

//           <div>
//             <h4 className="text-foreground font-semibold mb-2">Legal</h4>
//             <ul className="space-y-1 text-sm text-muted-foreground">
//               <li><Link to="/privacy" className="hover:underline hover:text-foreground">Privacy Policy</Link></li>
//               <li><Link to="/terms" className="hover:underline hover:text-foreground">Terms</Link></li>
//               <li><Link to="/cookies" className="hover:underline hover:text-foreground">Cookies</Link></li>
//             </ul>
//           </div>

//           <div>
//             <h4 className="text-foreground font-semibold mb-2">Social</h4>
//             <ul className="space-y-1 text-sm text-muted-foreground">
//               <li><a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-foreground">Twitter</a></li>
//               <li><a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-foreground">Facebook</a></li>
//               <li><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-foreground">LinkedIn</a></li>
//             </ul>
//           </div>

//         </div>
//       </div>

//       <div className="border-t border-muted px-4 sm:px-6 lg:px-8 py-4">
//         <p className="text-center text-xs md:text-sm text-muted-foreground">
//           Built on{" "}
//           <a
//             href="https://meditalks.com"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="underline hover:text-foreground"
//           >
//             Medi-talks
//           </a>. Source on{" "}
//           <a
//             href="https://github.com"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="underline hover:text-foreground"
//           >
//             GitHub
//           </a>. © {new Date().getFullYear()}
//         </p>
//       </div>
//     </footer>
//   );
// }


import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import lightl from "../../shared/svgicons/light.png";
import Darkl from "../../shared/svgicons/Dark.png";
import { useTheme } from "../../ThemeProvider/ThemeProvider";
// import { cn } from "../../lib/utils";
import { 
  Twitter, 
  Facebook, 
  Linkedin, 
  ArrowUpCircle,
  Mail,
  Instagram 
} from "lucide-react";

const footerLinks = {
  platform: [
    { name: "About Us", path: "/about" },
    { name: "Team", path: "/team" },
    { name: "Careers", path: "/careers" },
    { name: "Home", path: "/Home" }
  ],
  resources: [
    { name: "Blog", path: "/blog" },
    { name: "Guides", path: "/guides" },
    { name: "Help Center", path: "/help" },
    { name: "Courses", path: "/Course" }
  ],
  legal: [
    { name: "Privacy Policy", path: "/privacy" },
    { name: "Terms", path: "/terms" },
    { name: "Cookies", path: "/cookies" }
  ]
};

const socialLinks = [
  { name: "Twitter", icon: Twitter, url: "https://twitter.com" },
  { name: "Facebook", icon: Facebook, url: "https://facebook.com" },
  { name: "LinkedIn", icon: Linkedin, url: "https://linkedin.com" },
  { name: "Instagram", icon: Instagram, url: "https://instagram.com" }
];

export function Footer() {
  const { theme } = useTheme();
  const [email, setEmail] = useState("");

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    // Add newsletter logic here
    console.log("Newsletter signup:", email);
    setEmail("");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-background text-foreground border-t mt-10 relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
      >
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-8">
          {/* Logo Section */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block mb-4">
              <motion.img
                whileHover={{ scale: 1.05 }}
                src={theme === "dark" ? Darkl : lightl}
                alt="Logo"
                width={200}
                height={65}
                className="transition-all duration-300"
              />
            </Link>
            {/* Newsletter Signup */}
            <div className="mt-4">
              <h4 className="text-sm font-semibold mb-2">Subscribe to our newsletter</h4>
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-3 py-2 rounded-md bg-background border border-input text-sm"
                  required
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
                >
                  <Mail className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>

          {/* Links Sections */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:col-span-3 gap-8">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4 className="text-foreground font-semibold mb-3 capitalize">{category}</h4>
                <ul className="space-y-2">
                  {links.map((link) => (
                    <motion.li
                      key={link.path}
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Link
                        to={link.path}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {link.name}
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Social Links */}
          <div className="lg:col-span-1">
            <h4 className="text-foreground font-semibold mb-3">Connect</h4>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  whileHover={{ y: -3 }}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-muted pt-8 mt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground text-center sm:text-left">
            © {new Date().getFullYear()} Medi-talks. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://meditalks.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              About Medi-talks
            </a>
            <span className="text-muted-foreground">•</span>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              GitHub
            </a>
          </div>
        </div>
      </motion.div>

      {/* Scroll to top button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 p-2 bg-primary text-primary-foreground rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
        aria-label="Scroll to top"
      >
        <ArrowUpCircle className="h-6 w-6" />
      </motion.button>
    </footer>
  );
}