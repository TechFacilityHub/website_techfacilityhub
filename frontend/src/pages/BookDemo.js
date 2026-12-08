import { Eyebrow } from "../components/common/Reveal";
import DemoForm from "../components/common/DemoForm";

export default function BookDemo() {
  return (
    <main className="pt-28 lg:pt-36 pb-20 lg:pb-28">
      <div className="container-x">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <Eyebrow>Book a Free Demo</Eyebrow>
          <h1 className="mt-4 font-display font-extrabold tracking-tight text-slate-900 text-4xl sm:text-5xl leading-[1.08]" data-testid="book-demo-heading">
            Experience Smarter Facility Management <span className="text-gradient">with TF-HUB.</span>
          </h1>
          <p className="mt-5 text-lg text-slate-600 leading-relaxed">
            Fill in your details and our team will schedule a personalized walkthrough of the platform — configured for
            your industry and facility type.
          </p>
        </div>
        <div className="max-w-3xl mx-auto">
          <DemoForm />
        </div>
      </div>
    </main>
  );
}
