import { Building2, MoveUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { demoAuthNotice } from "../services/authService";

function AuthLayout({ children, eyebrow, title, description }) {
  return (
    <main className="min-h-screen bg-[#FEFFC9] lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(480px,0.95fr)]">
      <aside className="relative min-h-[300px] overflow-hidden bg-[#0F3D3A] text-white sm:min-h-[360px] lg:sticky lg:top-0 lg:h-screen lg:min-h-[700px]">
        <img
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=85"
          alt="Sunlit modern home surrounded by greenery"
          className="absolute inset-0 h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0F3D3A]/95 via-[#0F3D3A]/65 to-[#0F3D3A]/30" />
        <div className="relative flex h-full min-h-[300px] flex-col justify-between p-6 sm:min-h-[360px] sm:p-10 lg:p-14">
          <Link to="/" className="flex w-fit items-center gap-3" aria-label="HomeValue home">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#FEFFC9] backdrop-blur">
              <Building2 size={22} />
            </span>
            <span className="text-xl font-bold tracking-tight">
              HomeValue<span className="text-[#FEFFC9]">.</span>
            </span>
          </Link>

          <div className="mt-10 max-w-xl pb-2 lg:pb-8">
            <p className="mb-5 text-[10px] font-bold uppercase tracking-[2.4px] text-[#FEFFC9]">
              Find your place
            </p>
            <h1 className="font-display text-4xl font-medium leading-tight sm:text-5xl lg:text-6xl">
              A more considered way to find home.
            </h1>
            <p className="mt-5 max-w-md text-sm leading-7 text-white/75">
              Discover thoughtful listings, compare your options and make your
              next move with confidence.
            </p>
            <div className="mt-8 hidden items-center gap-2 text-xs font-semibold text-white/75 sm:flex">
              Explore with intention <MoveUpRight size={15} className="text-[#FEFFC9]" />
            </div>
          </div>
        </div>
      </aside>

      <section className="flex min-h-[620px] items-center justify-center px-5 py-12 sm:px-10 lg:min-h-screen lg:px-14 lg:py-16">
        <div className="w-full max-w-[470px]">
          <Link
            to="/"
            className="mb-10 inline-flex items-center gap-2 text-xs font-semibold text-[#77847b] transition hover:text-[#0F3D3A] lg:hidden"
          >
            <Building2 size={16} className="text-[#0F3D3A]" />
            HomeValue
          </Link>
          <p className="text-[10px] font-bold uppercase tracking-[2.3px] text-[#0F3D3A]">
            {eyebrow}
          </p>
          <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-[#0F3D3A] sm:text-[42px]">
            {title}
          </h2>
          <p className="mt-3 text-sm leading-6 text-[#77847b]">{description}</p>
          <div className="mt-8">{children}</div>
          <p className="mt-10 border-t border-[#e9ebe5] pt-5 text-[10px] leading-5 text-[#929a93]">
            {demoAuthNotice}
          </p>
        </div>
      </section>
    </main>
  );
}

export default AuthLayout;
