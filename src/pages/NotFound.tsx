
import { Link } from "react-router-dom";
import { ArrowLeft, Leaf } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[65vh] items-center justify-center bg-[#f8fbf5] px-6 py-20">
      <div className="max-w-[600px] text-center">
        <Leaf
          size={45}
          className="mx-auto mb-6 text-leaf"
        />

        <p className="font-serif text-7xl font-semibold text-forest">
          404
        </p>

        <h1 className="mt-5 font-serif text-4xl text-forest">
          Page Not Found
        </h1>

        <p className="body-copy mt-5">
          The page you're looking for isn't available.
          You can return to the homepage and continue
          exploring Sphoorthi Bioenergy.
        </p>

        <Link
          to="/"
          className="btn-primary mt-8"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>
      </div>
    </section>
  );
}
