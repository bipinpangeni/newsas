"use client";

import { useEffect, useState } from "react";
import SideNavBar from "@/components/SideNavBar";
import TopAppBar from "@/components/TopAppBar";
import Link from "next/link";

interface Agent {
  id: string;
  name: string;
  role: string;
  status: string;
  model: string;
  msgCount: number;
  successRate: number;
}

export default function Home() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAgents() {
      try {
        const res = await fetch("/api/agents");
        if (res.ok) {
          const data = await res.json();
          setAgents(data);
        }
      } catch (error) {
        console.error("Failed to fetch agents:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchAgents();
  }, []);

  return (
    <>
      <SideNavBar activePath="/" />
      <div className="flex-1 ml-72 relative min-h-screen flex flex-col">
        <TopAppBar title="System Dashboard" />
        
        <main className="flex-1 pt-28 px-12 pb-12 overflow-y-auto bg-background">
          <div className="flex justify-between items-end mb-10">
            <div className="max-w-2xl">
              <h1 className="font-headline text-4xl font-bold tracking-tight text-on-surface mb-2" style={{ letterSpacing: "-0.02em" }}>System Dashboard</h1>
              <p className="text-on-surface-variant text-base leading-relaxed">Overview of your active agents, recent operations, and overall intelligence cluster health.</p>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/agent-builder" className="bg-gradient-to-r from-primary to-primary-container text-on-primary-container rounded-full px-6 py-3 font-medium flex items-center gap-2 hover:shadow-[0_0_20px_rgba(163,166,255,0.2)] transition-all">
                <span className="material-symbols-outlined">add</span>
                Create New Agent
              </Link>
            </div>
          </div>

          {/* KPI Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-surface-container-low rounded-xl p-6 ring-1 ring-outline-variant/15 flex flex-col justify-between relative overflow-hidden group hover:bg-surface-container transition-colors">
              <div className="flex justify-between items-start mb-6">
                <span className="font-label text-[0.75rem] uppercase tracking-widest text-on-surface-variant">Active Intelligence</span>
                <div className="w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[20px]">smart_toy</span>
                </div>
              </div>
              <div>
                <div className="font-headline text-4xl font-bold text-on-surface mb-1">{agents.length}<span className="text-on-surface-variant text-xl font-normal ml-1">/15</span></div>
                <div className="text-sm text-secondary flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">arrow_upward</span>
                  <span>System Online</span>
                </div>
              </div>
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-primary/10 rounded-full blur-[40px] group-hover:bg-primary/20 transition-all"></div>
            </div>

            <div className="bg-surface-container-low rounded-xl p-6 ring-1 ring-outline-variant/15 flex flex-col justify-between relative overflow-hidden group hover:bg-surface-container transition-colors">
              <div className="flex justify-between items-start mb-6">
                <span className="font-label text-[0.75rem] uppercase tracking-widest text-on-surface-variant">Total Messages</span>
                <div className="w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined text-[20px]">forum</span>
                </div>
              </div>
              <div>
                <div className="font-headline text-4xl font-bold text-on-surface mb-1">
                  {agents.reduce((acc, curr) => acc + curr.msgCount, 0).toLocaleString()}
                </div>
                <div className="text-sm text-secondary flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">bolt</span>
                  <span>Real-time Sync</span>
                </div>
              </div>
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-secondary/10 rounded-full blur-[40px] group-hover:bg-secondary/20 transition-all"></div>
            </div>

            <div className="bg-surface-container-low rounded-xl p-6 ring-1 ring-outline-variant/15 flex flex-col justify-between relative overflow-hidden group hover:bg-surface-container transition-colors">
              <div className="flex justify-between items-start mb-6">
                <span className="font-label text-[0.75rem] uppercase tracking-widest text-on-surface-variant">Success Rate</span>
                <div className="w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[20px]">task_alt</span>
                </div>
              </div>
              <div>
                <div className="font-headline text-4xl font-bold text-on-surface mb-1">99.8<span className="text-on-surface-variant text-xl font-normal ml-1">%</span></div>
                <div className="text-sm text-on-surface-variant flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">horizontal_rule</span>
                  <span>Cluster Stable</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-surface-container/60 backdrop-blur-[24px] rounded-xl ring-1 ring-outline-variant/15 p-8 flex flex-col gap-6 relative overflow-hidden">
              <div className="flex justify-between items-center border-b border-outline-variant/10 pb-4">
                <h2 className="font-headline text-xl font-medium text-on-surface">Active Operations</h2>
                <button className="text-primary hover:text-primary-container text-sm font-medium transition-colors">View All</button>
              </div>
              
              <div className="space-y-4">
                {loading ? (
                  <p className="text-on-surface-variant">Loading agents...</p>
                ) : agents.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-on-surface-variant mb-4">No agents found.</p>
                    <Link href="/agent-builder" className="text-primary hover:underline">Create your first agent</Link>
                  </div>
                ) : (
                  agents.map((agent) => (
                    <div key={agent.id} className="bg-surface-container-highest/50 rounded-lg p-5 flex items-center justify-between group hover:bg-surface-container-highest transition-colors cursor-pointer">
                      <div className="flex items-center gap-5">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center ring-1 ring-primary/20">
                          <span className="material-symbols-outlined text-primary text-[24px]">support_agent</span>
                        </div>
                        <div>
                          <h3 className="font-medium text-on-surface text-base mb-1">{agent.name}</h3>
                          <div className="flex items-center gap-3 text-sm">
                            <span className="bg-secondary-container/40 text-secondary px-2 py-0.5 rounded text-[11px] font-label uppercase tracking-wider flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></span> {agent.status}
                            </span>
                            <span className="text-on-surface-variant">Model: {agent.model}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-on-surface font-medium mb-1">{agent.msgCount.toLocaleString()} msgs</div>
                        <div className="text-on-surface-variant text-sm">{agent.successRate}% success</div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="flex flex-col gap-6">
              {/* Health Widget */}
              <div className="bg-surface-container/60 backdrop-blur-[24px] rounded-xl ring-1 ring-outline-variant/15 p-6 flex flex-col gap-4">
                <h3 className="font-headline text-lg font-medium text-on-surface">Cluster Health</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-on-surface-variant">Database Status</span>
                      <span className="text-secondary font-medium">Connected</span>
                    </div>
                    <div className="w-full h-1 bg-surface-container-low rounded-full">
                      <div className="h-full bg-secondary w-full rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
