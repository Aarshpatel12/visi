import { motion } from "framer-motion";

const VisiARiseFooter = () => {
  const footerLinks = [
    { title: "Company", links: ["About Us", "Careers", "Press"] },
    { title: "Services", links: ["AR Solutions", "VR Experiences", "Mixed Reality"] },
    { title: "Support", links: ["Documentation", "Help Center", "Contact"] }
  ];

  return (
    <footer className="bg-secondary/50 border-t border-border py-16">
      <div className="container mx-auto px-6">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-4 gap-8 mb-12"
        >
          
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="text-2xl font-bold gradient-text mb-4">VisiARise</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              ADVANCING THE FUTURE OF AUGMENTED AND VIRTUAL REALITY TECHNOLOGIES 
              WITH INNOVATIVE SOLUTIONS.
            </p>
          </div>

          {/* Links */}
          {footerLinks.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h4 className="text-foreground font-semibold mb-4 tracking-wide">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <a 
                      href="#" 
                      className="text-muted-foreground hover:text-primary transition-colors duration-300 text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}

        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          viewport={{ once: true }}
          className="border-t border-border pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-muted-foreground text-sm">
              © 2024 VisiARise. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-300 text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors duration-300 text-sm">
                Terms of Service
              </a>
            </div>
          </div>
        </motion.div>

      </div>
    </footer>
  );
};

export default VisiARiseFooter;