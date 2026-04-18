export default function TopAppBar({ title }: { title: string }) {
  return (
    <header className="bg-background/60 backdrop-blur-xl text-primary font-body text-sm tracking-wide fixed top-0 right-0 w-[calc(100%-18rem)] z-50 shadow-none flex justify-between items-center px-12 h-20 border-b border-outline-variant/15">
      <div className="flex-1">
        <h2 className="font-headline font-bold text-xl text-on-surface tracking-tight">{title}</h2>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex gap-4">
          <button className="text-on-surface-variant hover:text-secondary transition-colors cursor-pointer active:opacity-80 transition-opacity">
            <span className="material-symbols-outlined">notifications_active</span>
          </button>
          <button className="text-on-surface-variant hover:text-secondary transition-colors cursor-pointer active:opacity-80 transition-opacity">
            <span className="material-symbols-outlined">auto_awesome</span>
          </button>
        </div>
        <button className="bg-gradient-to-r from-primary to-primary-container text-on-primary-container font-semibold py-2 px-6 rounded-full hover:shadow-[0_0_20px_rgba(163,166,255,0.3)] transition-all">
          Deploy Agent
        </button>
        <div className="h-10 w-10 rounded-full bg-surface-container-high border border-outline-variant/30 overflow-hidden ml-4">
          <img
            alt="Operator Profile"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6cZFLeaXwGFO8mWmMYw9a3NfTRYHQSu0nhlOUR8cH3bAcTObe9Sz8mb4A13R8pbLbAgclO4tCQ07lf4yxHgjgZ2MuKlBFLTSqu1fhPyBpEnsfhFjF8KreSIFSRgTTEIokpf5H92cBXbqcjzkzUnENtvKz45GMSRn9ccTxof5glj1ZEguEQqWCFDLHjdC7QKmDV61wdgq1gfS4T4ZrKHl3OhQPxNCUPQya0ly1y85_105GYX4Y0UVoRkpAYMhQxNMEqaxxA7hBD-wy"
          />
        </div>
      </div>
    </header>
  );
}
