import Link from 'next/link';

export default function SignUp() {
  return (
    <main className="min-h-screen w-full flex items-center justify-center font-body text-on-surface p-4 sm:p-8 bg-background relative overflow-hidden">
      {/* Ambient Background Elements */}
      <div className="absolute top-[-10vw] left-[-10vw] w-[40vw] h-[40vw] bg-primary/40 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[-5vw] right-[-5vw] w-[30vw] h-[30vw] bg-secondary/20 rounded-full blur-[120px] pointer-events-none z-0"></div>

      <div className="w-full max-w-md bg-surface-container/60 backdrop-blur-[24px] rounded-lg p-8 md:p-10 border border-outline-variant/15 relative z-10 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]">
        {/* Header Section */}
        <div className="mb-8 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-3 mb-6">
            <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
              hub
            </span>
            <h1 className="font-headline font-bold text-xl tracking-tighter text-surface-tint">
              Ethereal Intelligence
            </h1>
          </div>
          <h2 className="font-headline font-medium text-3xl md:text-4xl tracking-tight text-on-surface mb-2">
            Start Building
          </h2>
          <p className="font-body text-on-surface-variant text-sm">
            Create an account to access the intelligence platform.
          </p>
        </div>

        {/* Form Section */}
        <form className="space-y-5">
          {/* Social Signup */}
          <button className="w-full flex items-center justify-center gap-3 py-3 px-4 bg-surface-container-high hover:bg-surface-container-highest transition-colors rounded-full border border-outline-variant/15 text-on-surface font-medium text-sm" type="button">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25C22.56 11.47 22.49 10.72 22.36 10H12V14.26H17.92C17.67 15.63 16.89 16.79 15.72 17.57V20.34H19.28C21.36 18.42 22.56 15.6 22.56 12.25Z" fill="#4285F4"></path>
              <path d="M12 23C14.97 23 17.46 22.02 19.28 20.34L15.72 17.57C14.73 18.23 13.47 18.63 12 18.63C9.15 18.63 6.74 16.71 5.88 14.12H2.21V16.97C4.01 20.55 7.71 23 12 23Z" fill="#34A853"></path>
              <path d="M5.88 14.12C5.66 13.47 5.54 12.76 5.54 12C5.54 11.24 5.66 10.53 5.88 9.88V7.03H2.21C1.47 8.52 1.05 10.2 1.05 12C1.05 13.8 1.47 15.48 2.21 16.97L5.88 14.12Z" fill="#FBBC05"></path>
              <path d="M12 5.38C13.62 5.38 15.07 5.94 16.22 7.03L19.35 3.9C17.45 2.12 14.97 1 12 1C7.71 1 4.01 3.45 2.21 7.03L5.88 9.88C6.74 7.29 9.15 5.38 12 5.38Z" fill="#EA4335"></path>
            </svg>
            Sign up with Google
          </button>

          {/* Divider */}
          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-outline-variant/30"></div>
            <span className="flex-shrink-0 mx-4 text-on-surface-variant text-xs font-label uppercase tracking-widest">or</span>
            <div className="flex-grow border-t border-outline-variant/30"></div>
          </div>

          {/* Input Group */}
          <div className="space-y-4">
            <div>
              <label className="sr-only" htmlFor="name">Full Name</label>
              <input className="w-full bg-surface-container-high text-on-surface border-none rounded-t-sm focus:ring-0 focus:bg-surface-container-highest focus:border-l-2 focus:border-l-primary transition-all p-3 text-sm placeholder-on-surface-variant" id="name" name="name" placeholder="Full Name" required type="text"/>
            </div>
            <div>
              <label className="sr-only" htmlFor="email">Email Address</label>
              <input className="w-full bg-surface-container-high text-on-surface border-none rounded-t-sm focus:ring-0 focus:bg-surface-container-highest focus:border-l-2 focus:border-l-primary transition-all p-3 text-sm placeholder-on-surface-variant" id="email" name="email" placeholder="Email Address" required type="email"/>
            </div>
            <div>
              <label className="sr-only" htmlFor="password">Password</label>
              <input className="w-full bg-surface-container-high text-on-surface border-none rounded-t-sm focus:ring-0 focus:bg-surface-container-highest focus:border-l-2 focus:border-l-primary transition-all p-3 text-sm placeholder-on-surface-variant" id="password" name="password" placeholder="Password" required type="password"/>
            </div>
          </div>

          {/* Terms Checkbox */}
          <div className="flex items-start gap-3 py-2">
            <div className="flex items-center h-5">
              <input 
                className="appearance-none bg-surface-container-high border border-outline-variant/50 rounded w-5 h-5 cursor-pointer checked:bg-primary checked:border-primary transition-all relative after:content-[''] after:absolute after:hidden checked:after:block after:left-1.5 after:top-0.5 after:w-1.5 after:h-2.5 after:border-white after:border-b-2 after:border-r-2 after:rotate-45" 
                id="terms" 
                name="terms" 
                required 
                type="checkbox"
              />
            </div>
            <label className="text-sm text-on-surface-variant font-body leading-tight cursor-pointer" htmlFor="terms">
              I agree to the <Link className="text-primary hover:text-secondary transition-colors" href="/terms">Terms of Service</Link> and <Link className="text-primary hover:text-secondary transition-colors" href="/privacy">Privacy Policy</Link>.
            </label>
          </div>

          {/* Submit Action */}
          <div className="pt-2">
            <button className="w-full bg-gradient-to-r from-primary to-primary-container text-on-primary-container rounded-full py-3.5 px-8 font-label font-semibold uppercase tracking-widest text-sm flex justify-center items-center gap-2 hover:opacity-90 transform hover:-translate-y-px transition-all shadow-[0_4px_12px_rgba(163,166,255,0.2)]" type="submit">
              Create Account
              <span className="material-symbols-outlined text-[1.1rem]">
                arrow_forward
              </span>
            </button>
          </div>
        </form>

        {/* Footer Link */}
        <div className="mt-8 text-center">
          <p className="text-sm text-on-surface-variant font-body">
            Already have an account? 
            <Link className="text-secondary hover:text-white font-medium transition-colors" href="/login">Log in</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
