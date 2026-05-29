import { ParticleCanvas } from './ParticleCanvas'

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-200 dark:from-slate-900 dark:to-slate-800">
      <ParticleCanvas />

      <div className="absolute inset-0 bg-white/30 dark:bg-slate-900/30 pointer-events-none z-10" aria-hidden="true" />

      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-slate-100 mb-6">
          Your Name
        </h1>

        <div className="inline-block px-4 py-2 mb-6 rounded-full bg-slate-200 dark:bg-slate-800">
          <span className="text-lg md:text-xl text-slate-700 dark:text-slate-300">
            Full Stack Developer
          </span>
        </div>

        <p className="text-xl md:text-2xl text-slate-700 dark:text-slate-300 mb-8 max-w-2xl mx-auto">
          Building beautiful web experiences with modern technologies
        </p>

        <a
          href="#projects"
          className="inline-block px-8 py-4 bg-slate-900 dark:bg-cyan-500 text-white dark:text-slate-900 rounded-lg font-semibold text-lg hover:bg-slate-800 dark:hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-slate-400 dark:focus:ring-cyan-300"
        >
          查看项目
        </a>
      </div>
    </section>
  )
}
