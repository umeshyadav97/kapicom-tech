import { Code2, Store, TrendingUp, Headset, Globe2, Layers3, Megaphone, ShoppingBag } from "lucide-react";

export const navLinks = [
  { label: "What We Do", href: "/services" },
  { label: "Industries", href: "/#industries" },
  { label: "Our Work", href: "/work" },
  { label: "About Us", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Get in Touch", href: "/contact" }
];

export const services = [
  { slug:"build", number:"01", title:"Build", subtitle:"Your business needs more than just a website. It needs the right digital foundation.", description:"We design and develop professional business websites, e-commerce stores and custom digital platforms that showcase your products, communicate your value and make it easier for customers to discover and connect with you.", icon:Code2, items:["Business website design & development","E-commerce stores","Custom digital platforms","Integrations & digital foundations"], detail:"We bring thoughtful design and dependable engineering together to create clear, useful digital experiences that are ready to evolve with your business." },
  { slug:"manage", number:"02", title:"Manage", subtitle:"Running an online business takes more than launching a store.", description:"We help businesses set up and manage their online stores and marketplace operations, from product listings and catalogue organisation to store management and ongoing operational tasks.", icon:Store, items:["Online store setup and management","Marketplace operations","Product listings and catalogues","Ongoing operational tasks"], detail:"We bring structure to day-to-day store operations, helping keep your products, catalogues and sales channels organised and customer-ready." },
  { slug:"grow", number:"03", title:"Grow", subtitle:"Being online is only the beginning. Your customers need to find you.", description:"We help improve your business visibility through search engine optimisation, Google Business Profile management, social media and digital advertising, helping you reach relevant audiences and create more opportunities.", icon:TrendingUp, items:["Search engine optimisation","Google Business Profile management","Social media","Digital advertising"], detail:"We connect the right visibility channels to your business goals and use performance insights to keep improving how you reach relevant audiences." },
  { slug:"support", number:"04", title:"Support", subtitle:"Your digital platforms need attention long after launch.", description:"From website updates and technical troubleshooting to performance improvements and ongoing maintenance, we help keep your digital platforms reliable, up to date and working as your business evolves.", icon:Headset, items:["Website updates","Technical troubleshooting","Performance improvements","Ongoing maintenance"], detail:"We stay close to your platforms over time, helping resolve issues and keep your digital operations dependable as your business changes." }
];

export const industries = [
  { title:"Retail & E-commerce", text:"Create better shopping experiences and more connected operations.", icon:ShoppingBag },
  { title:"Growing Businesses", text:"Build a digital foundation that can grow with your ambitions.", icon:Globe2 },
  { title:"Professional Services", text:"Make your expertise easier to discover, understand and engage with.", icon:Layers3 },
  { title:"Brands & Makers", text:"Bring products, stories and customer experiences together.", icon:Megaphone }
];


export const faqs = [
  ["Can you work with an existing website or store?","Yes. We can review what you already have and recommend improvements, ongoing management or a larger rebuild where it makes sense."],
  ["Do you work with businesses outside India?","Yes. Our model is designed to work with businesses across different markets and time zones."],
  ["Can we start with one service?","Absolutely. You can start with a focused project or service and expand the partnership as your needs evolve."],
  ["How do you scope a project?","We begin by understanding your goals, current setup, timeline and priorities. Then we recommend a clear scope and next steps."]
];
