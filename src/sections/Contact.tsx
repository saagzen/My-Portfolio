export default function Contact() {
  return (
    <section 
      id="contact"
      className="relative w-full py-20 md:py-32"
      style={{ backgroundColor: '#0A0A0A' }}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <h2 
          className="font-display font-medium mb-12"
          style={{ 
            fontSize: 'clamp(36px, 6vw, 72px)',
            color: '#FFFFFF'
          }}
        >
          GET IN TOUCH
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Left - Info */}
          <div>
            <p className="font-body text-lg mb-8" style={{ color: '#969696' }}>
              Have a project in mind? Let's create something amazing together.
            </p>

            <div className="space-y-6">
              <div>
                <p className="font-body text-sm uppercase tracking-wider mb-2" style={{ color: '#00FF94' }}>
                  Email
                </p>
                <p className="font-body text-lg text-white">
                  sagaradhana008@gmail.com
                </p>
              </div>

              <div>
                <p className="font-body text-sm uppercase tracking-wider mb-2" style={{ color: '#00FF94' }}>
                  Phone
                </p>
                <p className="font-body text-lg text-white">
                  +91 9520968975
                </p>
              </div>

              <div>
                <p className="font-body text-sm uppercase tracking-wider mb-2" style={{ color: '#00FF94' }}>
                  Location
                </p>
                <p className="font-body text-lg text-white">
                  Meerut, India
                </p>
              </div>
            </div>
          </div>

          {/* Right - Social Links */}
          <div>
            <p className="font-body text-sm uppercase tracking-wider mb-6" style={{ color: '#00FF94' }}>
              Follow Me
            </p>
            <div className="space-y-4">
              <a href="https://github.com/saagzen" target="_blank" className="block font-body text-lg text-white hover:text-[#00FF94] transition-colors">
                GitHub →
              </a>
              <a href="https://www.linkedin.com/in/sagar-adhana-741ab631b/" target="_blank" className="block font-body text-lg text-white hover:text-[#00FF94] transition-colors">
                LinkedIn →
              </a>
              <a href="https://x.com/Sagar1dhana" target="_blank" className="block font-body text-lg text-white hover:text-[#00FF94] transition-colors">
                Twitter →
              </a>
              <a href="https://www.instagram.com/saagar_adhana?igsh=MW1oenF3emV5NXpkNQ==" target="_blank" className="block font-body text-lg text-white hover:text-[#00FF94] transition-colors">
                Instagram →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}