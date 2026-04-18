import SideNavBar from "@/components/SideNavBar";
import TopAppBar from "@/components/TopAppBar";

export default function ActivityLogs() {
  return (
    <>
      <SideNavBar activePath="/activity-logs" />
      <div className="flex-1 ml-72 relative min-h-screen flex flex-col">
        <TopAppBar title="The Obsidian Shell" />
        
        <main className="flex-1 pt-28 px-12 pb-12 overflow-y-auto bg-background">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="font-headline text-3xl font-bold text-on-surface tracking-tight mb-2">Activity Logs</h2>
              <p className="text-on-surface-variant max-w-2xl">Monitor real-time interactions across all deployed intelligence agents. Intervene when human oversight is required.</p>
            </div>
            <div className="flex gap-3">
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
                <input className="bg-surface-container-high border-0 rounded-sm rounded-t text-on-surface pl-10 pr-4 py-2 w-64 focus:ring-0 focus:bg-surface-container-highest border-l-2 border-l-transparent focus:border-l-primary transition-all" placeholder="Search conversations..." type="text"/>
              </div>
              <button className="bg-surface-container-high hover:bg-surface-container-highest text-on-surface px-4 py-2 rounded flex items-center gap-2 transition-colors border border-outline-variant/15">
                <span className="material-symbols-outlined text-sm">filter_list</span>
                Filter
              </button>
            </div>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
            <div className="glass-card p-6 flex flex-col justify-between">
              <span className="text-xs font-label uppercase tracking-widest text-on-surface-variant mb-2">Total Interactions</span>
              <div className="flex items-end justify-between">
                <span className="font-headline text-3xl font-medium text-on-surface">12,483</span>
                <span className="text-secondary text-sm flex items-center"><span className="material-symbols-outlined text-sm mr-1">trending_up</span> 14%</span>
              </div>
            </div>
            <div className="glass-card p-6 flex flex-col justify-between">
              <span className="text-xs font-label uppercase tracking-widest text-on-surface-variant mb-2">Active Agents</span>
              <div className="flex items-end justify-between">
                <span className="font-headline text-3xl font-medium text-on-surface">8</span>
                <span className="text-on-surface-variant text-sm flex items-center">Stable</span>
              </div>
            </div>
            <div className="glass-card p-6 flex flex-col justify-between">
              <span className="text-xs font-label uppercase tracking-widest text-on-surface-variant mb-2">Avg. Resolution</span>
              <div className="flex items-end justify-between">
                <span className="font-headline text-3xl font-medium text-on-surface">1.2m</span>
                <span className="text-secondary text-sm flex items-center"><span className="material-symbols-outlined text-sm mr-1">trending_down</span> 5s</span>
              </div>
            </div>
            <div className="glass-card p-6 flex flex-col justify-between border-l-2 border-l-error/50">
              <span className="text-xs font-label uppercase tracking-widest text-error mb-2">Needs Attention</span>
              <div className="flex items-end justify-between">
                <span className="font-headline text-3xl font-medium text-on-surface">3</span>
                <span className="text-error-dim text-sm flex items-center">Action Required</span>
              </div>
            </div>
          </div>

          {/* Main Log Container */}
          <div className="glass-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low border-b border-outline-variant/15">
                    <th className="py-4 px-6 text-xs font-label uppercase tracking-widest text-on-surface-variant font-medium">Status / Agent</th>
                    <th className="py-4 px-6 text-xs font-label uppercase tracking-widest text-on-surface-variant font-medium">Channel</th>
                    <th className="py-4 px-6 text-xs font-label uppercase tracking-widest text-on-surface-variant font-medium">User / Query Snippet</th>
                    <th className="py-4 px-6 text-xs font-label uppercase tracking-widest text-on-surface-variant font-medium">Time</th>
                    <th className="py-4 px-6 text-xs font-label uppercase tracking-widest text-on-surface-variant font-medium text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/10">
                  {/* Row 1: Attention needed */}
                  <tr className="hover:bg-surface-container-highest transition-colors group bg-surface-container-high/30">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-error animate-pulse"></div>
                        <div>
                          <div className="font-medium text-on-surface">Support_Bot_V2</div>
                          <div className="text-xs text-on-surface-variant">Low Confidence (42%)</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2 text-on-surface-variant">
                        <span className="material-symbols-outlined text-sm">mail</span> Email
                      </div>
                    </td>
                    <td className="py-4 px-6 max-w-md">
                      <div className="font-medium text-on-surface mb-1">alex.chen@example.com</div>
                      <div className="text-sm text-on-surface-variant truncate">"My account is completely locked out and the reset link isn't..."</div>
                    </td>
                    <td className="py-4 px-6 text-sm text-on-surface-variant">Just now</td>
                    <td className="py-4 px-6 text-right">
                      <button className="bg-surface-container-highest border border-error/30 text-error hover:bg-error hover:text-on-error px-4 py-1.5 rounded text-sm font-medium transition-all flex items-center gap-2 ml-auto">
                        <span className="material-symbols-outlined text-sm">pan_tool</span>
                        Take Over
                      </button>
                    </td>
                  </tr>
                  {/* Row 2: Standard */}
                  <tr className="hover:bg-surface-container-highest transition-colors group">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-secondary"></div>
                        <div>
                          <div className="font-medium text-on-surface">Sales_Qualifier</div>
                          <div className="text-xs text-on-surface-variant">Handling</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2 text-on-surface-variant">
                        <span className="material-symbols-outlined text-sm">chat</span> Web Chat
                      </div>
                    </td>
                    <td className="py-4 px-6 max-w-md">
                      <div className="font-medium text-on-surface mb-1">Guest_4992</div>
                      <div className="text-sm text-on-surface-variant truncate">"What are the pricing tiers for the enterprise API?"</div>
                    </td>
                    <td className="py-4 px-6 text-sm text-on-surface-variant">2m ago</td>
                    <td className="py-4 px-6 text-right">
                      <button className="text-primary hover:bg-surface-bright/10 px-3 py-1.5 rounded text-sm font-medium transition-all flex items-center gap-2 ml-auto">
                        <span className="material-symbols-outlined text-sm">visibility</span>
                        View
                      </button>
                    </td>
                  </tr>
                  {/* Row 3: Standard */}
                  <tr className="hover:bg-surface-container-highest transition-colors group">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-outline-variant"></div>
                        <div>
                          <div className="font-medium text-on-surface">Onboarding_Agent</div>
                          <div className="text-xs text-on-surface-variant">Resolved</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2 text-on-surface-variant">
                        <span className="material-symbols-outlined text-sm">forum</span> Slack
                      </div>
                    </td>
                    <td className="py-4 px-6 max-w-md">
                      <div className="font-medium text-on-surface mb-1">Sarah Jenkins</div>
                      <div className="text-sm text-on-surface-variant truncate">"Thanks, that clears up how to connect the database."</div>
                    </td>
                    <td className="py-4 px-6 text-sm text-on-surface-variant">15m ago</td>
                    <td className="py-4 px-6 text-right">
                      <button className="text-primary hover:bg-surface-bright/10 px-3 py-1.5 rounded text-sm font-medium transition-all flex items-center gap-2 ml-auto">
                        <span className="material-symbols-outlined text-sm">visibility</span>
                        View
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            {/* Pagination */}
            <div className="bg-surface-container-low border-t border-outline-variant/15 p-4 flex justify-between items-center">
              <span className="text-sm text-on-surface-variant">Showing 1 to 3 of 12,483 entries</span>
              <div className="flex gap-1">
                <button className="p-1 text-on-surface-variant hover:text-on-surface disabled:opacity-50"><span className="material-symbols-outlined">chevron_left</span></button>
                <button className="w-8 h-8 flex items-center justify-center rounded bg-surface-container-highest text-primary font-medium text-sm">1</button>
                <button className="w-8 h-8 flex items-center justify-center rounded hover:bg-surface-container-high text-on-surface-variant text-sm transition-colors">2</button>
                <button className="w-8 h-8 flex items-center justify-center rounded hover:bg-surface-container-high text-on-surface-variant text-sm transition-colors">3</button>
                <span className="w-8 h-8 flex items-center justify-center text-on-surface-variant text-sm">...</span>
                <button className="p-1 text-on-surface-variant hover:text-on-surface"><span class="material-symbols-outlined">chevron_right</span></button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
