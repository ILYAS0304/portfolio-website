import { testimonials } from "../data/content";
import { motion } from "framer-motion";

const Testimonials = () => (
  <section id="testimonials" className="section-container space-y-10">
    <div className="flex flex-col gap-4 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary-300">Testimonials</p>
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">What partners are saying</h2>
      <p className="mx-auto max-w-3xl text-slate-300">
        Trusted collaborators share how our partnerships moved the work forward—strategically, creatively, and with
        measurable outcomes.
      </p>
    </div>
    <div className="grid gap-6 md:grid-cols-3">
      {testimonials.map((testimonial, index) => (
        <motion.figure
          key={testimonial.name}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: index * 0.05, duration: 0.5, ease: "easeOut" }}
          className="flex h-full flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-8"
        >
          <p className="text-sm text-slate-200">“{testimonial.quote}”</p>
          <figcaption className="mt-auto text-sm font-medium text-primary-200">
            {testimonial.name}
            <span className="block text-xs uppercase tracking-[0.2em] text-slate-400">{testimonial.title}</span>
          </figcaption>
        </motion.figure>
      ))}
    </div>
  </section>
);

export default Testimonials;
