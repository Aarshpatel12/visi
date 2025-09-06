import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";

const VisiARiseServices = () => {
  const services = [
    {
      title: "AR SOLUTIONS",
      description: "WE SPECIALIZE IN THE SUPPLY OF IMPORTED INDUSTRIAL AR EQUIPMENT, AR TOOL IMPLEMENTATION, MACHINE TOOLS. THE LIST OF SUPPLIED EQUIPMENT FOR AR PROCESSING, BENDING AND CUTTING IS CONSTANTLY EXPANDING.",
      image: "/placeholder.svg"
    },
    {
      title: "VR EXPERIENCES", 
      description: "IMMERSIVE VIRTUAL REALITY SOLUTIONS FOR TRAINING, SIMULATION AND ENTERTAINMENT PURPOSES WITH CUTTING-EDGE TECHNOLOGY.",
      image: "/placeholder.svg"
    },
    {
      title: "MIXED REALITY",
      description: "ADVANCED MIXED REALITY APPLICATIONS THAT BRIDGE THE GAP BETWEEN PHYSICAL AND DIGITAL WORLDS.",
      image: "/placeholder.svg"
    }
  ];

  const processSteps = [
    { number: "1", title: "ACCURACY, RESOLUTION, TRUST", description: "PRECISE CALIBRATION AND SETUP OF AR SYSTEMS FOR OPTIMAL PERFORMANCE AND USER EXPERIENCE." },
    { number: "2", title: "SMART VISION SYSTEMS", description: "INTELLIGENT COMPUTER VISION ALGORITHMS THAT ENHANCE AR OBJECT RECOGNITION AND TRACKING." },
    { number: "3", title: "REAL-TIME PROCESSING", description: "LIGHTNING-FAST PROCESSING CAPABILITIES FOR SEAMLESS AR EXPERIENCES WITHOUT LATENCY ISSUES." }
  ];

  return (
    <section className="py-20 bg-secondary/20">
      <div className="container mx-auto px-6">
        
        {/* Services Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-6xl font-black text-foreground mb-4 tracking-tight">SERVICES</h2>
          <div className="w-20 h-1 bg-primary mb-12"></div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="bg-card border-border p-6 h-full hover:bg-card/80 transition-all duration-300 hover:shadow-[0_10px_40px_-10px_rgba(139,69,255,0.3)]">
                  <div className="h-48 bg-muted rounded mb-4 flex items-center justify-center">
                    <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                      <div className="w-8 h-8 bg-primary rounded-full"></div>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3 tracking-wide">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Process Steps */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-black text-foreground mb-8 tracking-tight">OUR PROCESS</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="bg-card border border-border p-6 rounded-lg">
                  <div className="text-6xl font-black text-primary/30 mb-4">{step.number}</div>
                  <h3 className="text-xl font-bold text-foreground mb-3 tracking-wide">{step.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default VisiARiseServices;