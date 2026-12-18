"use client";
import { useState } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/button";
export function ContactForm() {
 const [sent,setSent]=useState(false);
 const [form,setForm]=useState({name:"",email:"",company:"",service:"",message:""});
 const update=(e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>)=>setForm({...form,[e.target.name]:e.target.value});
 const submit=(e:React.FormEvent)=>{e.preventDefault();const subject=encodeURIComponent(`New enquiry from ${form.name}`);const body=encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company}\nService: ${form.service}\n\n${form.message}`);window.location.href=`mailto:dev.umeshyadav97@gmail.com?subject=${subject}&body=${body}`;setSent(true);};
 return <form onSubmit={submit} className="space-y-5">
  {sent&&<p className="flex items-center gap-2 rounded-xl bg-mist p-4 text-sm text-deep"><CheckCircle2 size={17}/> Your email app should open with your enquiry ready to send.</p>}
  <div className="grid gap-5 sm:grid-cols-2">
   <label className="field-label">Your name<input required name="name" value={form.name} onChange={update} placeholder="Name" className="field-input"/></label>
   <label className="field-label">Email address<input required type="email" name="email" value={form.email} onChange={update} placeholder="you@company.com" className="field-input"/></label>
   <label className="field-label">Company<input name="company" value={form.company} onChange={update} placeholder="Company name" className="field-input"/></label>
   <label className="field-label">What can we help with?<select name="service" value={form.service} onChange={update} className="field-input"><option value="">Select a service</option><option>Build</option><option>Manage</option><option>Grow</option><option>Support</option><option>Not sure yet</option></select></label>
  </div>
  <label className="field-label">A little about your project<textarea required rows={5} name="message" value={form.message} onChange={update} placeholder="Tell us what you're looking to achieve..." className="field-input resize-y"/></label>
  <Button type="submit">Send enquiry <ArrowUpRight size={17}/></Button>
 </form>;
}
