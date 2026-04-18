import Link from 'next/link';

export default function Login() {
  return (
    <main className="min-h-screen w-full flex items-center justify-center font-body text-on-surface p-4 sm:p-8 bg-background relative overflow-hidden">
      {/* Background radial gradients as seen in CSS */}
      <div className="absolute inset-0 z-0" style={{
        backgroundImage: 'radial-gradient(circle at 15% 50%, rgba(163, 166, 255, 0.05), transparent 25%), radial-gradient(circle at 85% 30%, rgba(83, 221, 252, 0.05), transparent 25%)'
      }}></div>

      <div className="w-full max-w-md bg-surface-container/60 backdrop-blur-[24px] rounded-lg p-8 border border-outline-variant/15 relative overflow-hidden z-10">
        <div className="absolute -top-10 -left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-secondary/10 rounded-full blur-3xl"></div>
        
        <div className="relative z-10 text-center mb-8">
          <h1 className="font-headline font-bold text-2xl sm:text-3xl tracking-tight text-primary mb-2">Ethereal Intelligence</h1>
          <h2 className="font-headline font-medium text-xl text-on-surface-variant">Welcome Back</h2>
        </div>

        <div className="relative z-10 space-y-6">
          <button className="w-full flex items-center justify-center gap-3 py-3 px-4 bg-surface-container-high hover:bg-surface-container-highest transition-colors rounded-full border border-outline-variant/15 text-on-surface font-medium text-sm">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
            </svg>
            Sign in with Google
          </button>

          <div className="flex items-center gap-4">
            <div className="h-px flex-1 bg-surface-container-highest"></div>
            <span className="text-xs font-label uppercase tracking-[0.05em] text-on-surface-variant">or</span>
            <div className="h-px flex-1 bg-surface-container-highest"></div>
          </div>

          <form className="space-y-4">
            <div>
              <label className="sr-only" htmlFor="email">Email</label>
              <input className="w-full bg-surface-container-high text-on-surface border-none rounded-t-sm focus:ring-0 focus:bg-surface-container-highest focus:border-l-2 focus:border-l-primary transition-all p-3 text-sm placeholder-on-surface-variant" id="email" placeholder="Email Address" type="email"/>
            </div>
            <div>
              <label className="sr-only" htmlFor="password">Password</label>
              <input className="w-full bg-surface-container-high text-on-surface border-none rounded-t-sm focus:ring-0 focus:bg-surface-container-highest focus:border-l-2 focus:border-l-primary transition-all p-3 text-sm placeholder-on-surface-variant" id="password" placeholder="Password" type="password"/>
            </div>
            <div className="flex justify-end">
              <Link className="text-xs text-primary hover:text-secondary transition-colors font-medium" href="/forgot-password">Forgot Password?</Link>
            </div>
            <button className="w-full py-3 px-6 rounded-full bg-gradient-to-r from-primary to-primary-container text-on-primary-container font-headline font-semibold text-sm transition-all hover:opacity-90" type="submit">
              Sign In
            </button>
          </form>

          <div className="text-center mt-6">
            <p className="text-sm text-on-surface-variant">
              Don't have an account? <Link className="text-primary hover:text-secondary transition-colors font-medium ml-1" href="/signup">Create an account</Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
