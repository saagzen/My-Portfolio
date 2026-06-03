export default function About() {
  return (
    <section 
      id="about"
      className="relative w-full py-20 md:py-32"
      style={{ backgroundColor: '#000000' }}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <p 
          className="font-body text-sm uppercase tracking-[0.2em] mb-6"
          style={{ color: '#00FF94' }}
        >
          About Me
        </p>

        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          
          {/* LEFT - Text (Completely Left) */}
          <div className="space-y-6">
            <h2 
              className="font-display font-medium leading-[1.1]"
              style={{ 
                fontSize: 'clamp(32px, 5vw, 64px)',
                color: '#FFFFFF',
                letterSpacing: '-0.02em'
              }}
            >
              Crafting digital
              <br />
              experiences with
              <br />
              <span style={{ color: '#00FF94' }}>passion & code</span>
            </h2>

            <p className="font-body text-base md:text-lg leading-relaxed" style={{ color: '#969696' }}>
              Hi, I'm Sagar Adhana — a Full Stack Developer and UI Designer 
              based in India. I specialize in building modern web applications.
            </p>

            <p className="font-body text-base md:text-lg leading-relaxed" style={{ color: '#969696' }}>
              With expertise in React, TypeScript, Node.js, and modern UI frameworks.
            </p>

            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-[#222]">
              <div>
                <p className="font-display font-medium text-3xl" style={{ color: '#00FF94' }}>3+</p>
                <p className="font-body text-sm mt-2" style={{ color: '#666' }}>Years Experience</p>
              </div>
              <div>
                <p className="font-display font-medium text-3xl" style={{ color: '#00FF94' }}>20+</p>
                <p className="font-body text-sm mt-2" style={{ color: '#666' }}>Projects</p>
              </div>
              <div>
                <p className="font-display font-medium text-3xl" style={{ color: '#00FF94' }}>50+</p>
                <p className="font-body text-sm mt-2" style={{ color: '#666' }}>Clients</p>
              </div>
            </div>
          </div>

          {/* RIGHT - Photo (Completely Right + Black & White + Bigger) */}
          <div className="flex justify-end items-center">
            <div className="relative">
              <img
                src="/images/sagar-cutout.png"
                alt="Sagar Adhana"
                className="w-full max-w-[500px] md:max-w-[550px] h-auto object-contain relative z-10"
                style={{ 
                  filter: 'grayscale(100%) drop-shadow(0 20px 60px rgba(0,255,148,0.15))',
                  transform: 'scale(1.1)'
                }}
              />
              {/* Glow effect behind photo */}
              <div 
                className="absolute inset-0 -z-0 blur-3xl"
                style={{
                  background: 'radial-gradient(circle at 50% 80%, rgba(0,255,148,0.15) 0%, transparent 60%)',
                  transform: 'scale(1.2)'
                }}
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}