import { Code2, Store, TrendingUp, Headset, Globe2, Layers3, Megaphone, ShoppingBag } from "lucide-react";

export const navLinks = [
  { label: "Capabilities", href: "/services" },
  { label: "Solutions", href: "/work" },
  { label: "Industries", href: "/#industries" },
  { label: "About Us", href: "/about" },
  { label: "Insights", href: "/insights" }
];

export const services = [
  { slug:"build", number:"01", title:"Build", subtitle:"Digital foundations built for what comes next.", description:"We design and develop considered digital experiences that help businesses serve customers, simplify work and move forward.", icon:Code2, items:["Website design & development","E-commerce experiences","Custom web applications","Integrations & digital platforms"], detail:"From the first conversation through launch, we combine thoughtful design and dependable engineering to create digital products that are clear, useful and ready to evolve." },
  { slug:"manage", number:"02", title:"Manage", subtitle:"Keep every digital detail moving.", description:"We help manage the platforms, catalogues and everyday digital operations that keep your business running.", icon:Store, items:["E-commerce store management","Marketplace account operations","Product & catalogue management","Content and platform updates"], detail:"A great digital presence needs consistent attention. We bring structure to day-to-day operations so your channels stay accurate, organised and customer-ready." },
  { slug:"grow", number:"03", title:"Grow", subtitle:"Turn visibility into meaningful momentum.", description:"We help businesses reach the right people through a thoughtful mix of search, content and digital marketing.", icon:TrendingUp, items:["Search engine optimisation","Content strategy","Paid campaign management","Social media & brand presence"], detail:"Growth is not one campaign or one channel. We connect the right activities to your business goals, then use performance insights to improve the work over time." },
  { slug:"support", number:"04", title:"Support", subtitle:"A partner who stays after launch.", description:"We provide ongoing technical and operational support as your business and digital needs evolve.", icon:Headset, items:["Website maintenance","Technical troubleshooting","Continuous improvements","Customer experience support"], detail:"We stay close to the work, helping you respond to issues, make improvements and keep your digital ecosystem dependable." }
];

export const industries = [
  { title:"Retail & e-commerce", text:"Create better shopping experiences and more connected operations.", icon:ShoppingBag },
  { title:"Growing businesses", text:"Build a digital foundation that can grow with your ambitions.", icon:Globe2 },
  { title:"Professional services", text:"Make your expertise easier to discover, understand and engage.", icon:Layers3 },
  { title:"Brands & makers", text:"Bring products, stories and customer experiences together.", icon:Megaphone }
];

export const projects = [
  { title:"A considered commerce experience", category:"E-commerce · Digital experience", description:"A modern storefront and connected customer journey for a growing retail brand.", image:"https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=85", tag:"Commerce" },
  { title:"A clearer digital platform", category:"Web development · Platform", description:"A responsive digital experience designed to make complex information easier to navigate.", image:"https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85", tag:"Technology" }
];

export const faqs = [
  ["Can you work with an existing website or store?","Yes. We can review what you already have and recommend improvements, ongoing management or a larger rebuild where it makes sense."],
  ["Do you work with businesses outside India?","Yes. Our model is designed to work with businesses across different markets and time zones."],
  ["Can we start with one service?","Absolutely. You can start with a focused project or service and expand the partnership as your needs evolve."],
  ["How do you scope a project?","We begin by understanding your goals, current setup, timeline and priorities. Then we recommend a clear scope and next steps."]
];
