import LoginForm from "@/components/LoginForm";
import { LightRays } from "@/components/ui/light-rays";
import { GlassyLogoAnimation } from "@/components/ui/GlassyLogoAnimation";

const page = () => {
  return (
    <main className="relative flex h-screen w-full overflow-hidden bg-[#020617]">
      {/* Ambient Light Rays Background */}
      <LightRays className="absolute inset-0 z-0 opacity-40" />

      {/* LEFT — Dynamic Visual Experience */}
      <section className="relative z-10 hidden lg:flex w-[55%] items-center justify-center p-12">
        <div className="relative w-full h-full">
          <GlassyLogoAnimation />
          
          {/* Bottom Branding Tag */}
          <div className="absolute bottom-12 left-12 z-30">
            <div className="flex items-center gap-4 px-6 py-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
              <div className="h-2 w-2 rounded-full bg-red-600 animate-pulse" />
              <p className="text-xs font-bold text-slate-400 tracking-widest uppercase">
                Systems Online • v2.4.0
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* RIGHT — Authentication Panel */}
      <section className="relative z-10 flex w-full lg:w-[45%] items-center justify-center p-6 lg:p-20">
        <div className="w-full max-w-xl">
          <div className="mb-10 space-y-4">
            <div className="lg:hidden flex items-center gap-3 mb-8">
              <div className="h-10 w-10 rounded-xl bg-red-600 flex items-center justify-center text-white font-bold">S</div>
              <h1 className="text-2xl font-bold text-white">SnapStaff</h1>
            </div>
            <h3 className="text-4xl font-black text-white tracking-tight">Access Dashboard</h3>
            <p className="text-lg text-slate-400 font-medium">
              Enterprise Workforce Management & Analytics
            </p>
          </div>

          <div className="relative">
            {/* Decorative Glow */}
            <div className="absolute -inset-4 bg-red-600/5 blur-3xl rounded-[3rem]" />
            
            <div className="relative rounded-[2.5rem] border border-white/10 bg-slate-900/40 p-8 lg:p-12 shadow-2xl shadow-black backdrop-blur-3xl">
              <LoginForm />
            </div>
          </div>

          {/* Footer Context */}
          <div className="mt-12 space-y-6">
            <div className="flex items-center gap-4">
              <div className="h-[1px] flex-1 bg-slate-800" />
              <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Security Protocol</span>
              <div className="h-[1px] flex-1 bg-slate-800" />
            </div>
            <p className="text-xs leading-relaxed text-slate-500 text-center max-w-md mx-auto">
              This portal is restricted to authorized SnapStaff personnel. 
              Multifactor authentication and session logging are active to ensure 
              enterprise-grade security compliance.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default page;
