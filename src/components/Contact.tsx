import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Mail, Phone, MapPin, Github, Linkedin, Twitter } from "lucide-react";
import { useState } from "react";
import { useToast } from "./ui/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message sent!",
      description: "Thank you for reaching out. I'll get back to you soon.",
    });
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section className="py-20 px-4 bg-background relative" id="contact">
      <div className="absolute inset-0 tech-grid opacity-20" />
      <div className="absolute inset-0 circuit-pattern opacity-10" />
      
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="terminal-effect inline-block mb-4 mx-auto block text-center">
          <span className="text-primary">$</span> npm run contact
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          <span className="text-gradient">GET IN TOUCH</span>
        </h2>
        <p className="text-center text-muted-foreground mb-16 text-xl font-mono">CONTACT ME</p>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8 animate-slide-up">
            <div className="glass p-6 rounded-2xl space-y-6 tech-border data-stream">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0 relative">
                  <Mail className="h-6 w-6 text-white relative z-10" />
                  <div className="absolute inset-0 rounded-xl border-2 border-primary/50 animate-ping opacity-0 group-hover:opacity-100" />
                </div>
                <div>
                  <div className="font-mono text-xs text-primary opacity-50 mb-1">[How to contact me]</div>
                  <h3 className="font-semibold mb-1 font-mono">Email</h3>
                  <p className="text-muted-foreground text-sm">mogalekgasago17@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                  <Phone className="h-6 w-6 text-white" />
                </div>
                <div>
                  <div className="font-mono text-xs text-primary opacity-50 mb-1">[To ensure I have recieved communication]</div>
                  <h3 className="font-semibold mb-1 font-mono">Phone</h3>
                  <p className="text-muted-foreground text-sm">065 875 6146</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-6 w-6 text-white" />
                </div>
                <div>
                  <div className="font-mono text-xs text-primary opacity-50 mb-1">[Where I currently reside]</div>
                  <h3 className="font-semibold mb-1 font-mono">Location</h3>
                  <p className="text-muted-foreground text-sm">Cape Town, South Africa</p>
                </div>
              </div>
            </div>

            <div className="code-snippet">
              <div className="font-mono text-xs space-y-1">
                <div><span className="text-primary">const</span> status = <span className="text-green-500">"Available"</span>;</div>
                <div><span className="text-primary">const</span> response = <span className="text-green-500">"Business hours"</span>;</div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              <a href="https://github.com/psycho2k3" className="glass p-4 rounded-xl hover:glow transition-all duration-300 hover:scale-110 tech-border data-stream">
                <Github className="w-6 h-6" />
              </a>
              <a href="https://www.linkedin.com/in/mogale-kgasago-0218b2367/" className="glass p-4 rounded-xl hover:glow transition-all duration-300 hover:scale-110 tech-border data-stream">
                <Linkedin className="w-6 h-6" />
              </a>
              {/* <a href="#" className="glass p-4 rounded-xl hover:glow transition-all duration-300 hover:scale-110 tech-border data-stream">
                <Twitter className="w-6 h-6" />
              </a> */}
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-6 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <div className="glass p-8 rounded-2xl space-y-6 tech-border scan-line">
              <div className="font-mono text-xs text-primary opacity-50 mb-4">
                // send_message.js
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 font-mono">
                  <span className="text-primary">$</span> name
                </label>
                <Input
                  name="name"
                  placeholder="your_name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="bg-background/50 font-mono"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 font-mono">
                  <span className="text-primary">$</span> email
                </label>
                <Input
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="bg-background/50 font-mono"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2 font-mono">
                  <span className="text-primary">$</span> message
                </label>
                <Textarea
                  name="message"
                  placeholder="Your message..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="bg-background/50 resize-none font-mono"
                />
              </div>
              <Button type="submit" className="w-full data-stream tech-border font-mono" size="lg">
                EXECUTE_SEND( )
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
