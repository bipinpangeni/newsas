"use client";

import { useState } from "react";
import SideNavBar from "@/components/SideNavBar";
import TopAppBar from "@/components/TopAppBar";
import { useRouter } from "next/navigation";
import { CldUploadButton } from 'next-cloudinary';

export default function AgentBuilder() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    personality: "Professional & Precise",
    instructions: "",
  });
  const [knowledgeFiles, setKnowledgeFiles] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/agents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          knowledge: knowledgeFiles.map(url => ({ type: "FILE", content: url }))
        }),
      });

      if (response.ok) {
        alert("Agent Initialized successfully!");
        router.push("/");
      } else {
        const data = await response.json();
        alert(`Error: ${data.error}`);
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("An error occurred during submission.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleUploadSuccess = (result: any) => {
    if (result.info?.secure_url) {
      setKnowledgeFiles(prev => [...prev, result.info.secure_url]);
    }
  };

  return (
    <>
      <SideNavBar activePath="/agent-builder" />
      <div className="flex-1 ml-72 relative min-h-screen flex flex-col">
        <TopAppBar title="Agent Builder" />
        
        <main className="flex-1 mt-20 p-12 max-w-5xl mx-auto bg-background">
          <div className="mb-12">
            <h1 className="text-4xl font-headline font-bold text-on-surface mb-2">Initialize Agent</h1>
            <p className="text-on-surface-variant text-sm font-body">Configure the neural parameters and knowledge boundaries for your new digital entity.</p>
          </div>

          {/* Form Canvas */}
          <div className="bg-surface-container/60 backdrop-blur-xl border border-outline-variant/15 rounded-xl p-10 shadow-[0_64px_64px_-32px_rgba(0,0,0,0.3)] relative overflow-hidden">
            <form onSubmit={handleSubmit} className="space-y-16 relative z-10">
              {/* Identity Configuration */}
              <section className="space-y-6">
                <div>
                  <h2 className="text-2xl font-headline font-medium text-on-surface flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary">badge</span>
                    Identity Configuration
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="font-label uppercase tracking-widest text-xs text-on-surface-variant">Designation (Name)</label>
                    <input 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-surface-container-high rounded-t-sm border-b border-transparent border-l-2 border-l-transparent focus:border-l-primary focus:bg-surface-container-highest outline-none px-4 py-3 text-on-surface transition-all font-body text-sm placeholder:text-on-surface-variant/50" 
                      placeholder="e.g. Nexus Support Bot" 
                      type="text" 
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="font-label uppercase tracking-widest text-xs text-on-surface-variant">Primary Function (Role)</label>
                    <input 
                      name="role"
                      value={formData.role}
                      onChange={handleChange}
                      className="w-full bg-surface-container-high rounded-t-sm border-b border-transparent border-l-2 border-l-transparent focus:border-l-primary focus:bg-surface-container-highest outline-none px-4 py-3 text-on-surface transition-all font-body text-sm placeholder:text-on-surface-variant/50" 
                      placeholder="e.g. Tier 1 Customer Resolution" 
                      type="text" 
                      required
                    />
                  </div>
                </div>
              </section>

              {/* Behavioral Profile */}
              <section className="space-y-6 pt-8 border-t border-outline-variant/10">
                <div>
                  <h2 className="text-xl font-headline font-medium text-on-surface flex items-center gap-3 opacity-90">
                    <span className="material-symbols-outlined text-primary/80">psychology</span>
                    Behavioral Profile
                  </h2>
                </div>
                <div className="w-full md:w-1/2 space-y-2">
                  <label className="font-label uppercase tracking-widest text-xs text-on-surface-variant">Tone & Personality</label>
                  <div className="relative">
                    <select 
                      name="personality"
                      value={formData.personality}
                      onChange={handleChange}
                      className="w-full appearance-none bg-surface-container-high rounded-t-sm border-b border-transparent border-l-2 border-l-transparent focus:border-l-primary focus:bg-surface-container-highest outline-none px-4 py-3 pr-10 text-on-surface transition-all font-body text-sm cursor-pointer"
                    >
                      <option>Professional & Precise</option>
                      <option>Friendly & Empathetic</option>
                      <option>Direct & Analytical</option>
                      <option>Creative & Playful</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-3 top-1/2 transform -translate-y-1/2 text-on-surface-variant pointer-events-none">expand_more</span>
                  </div>
                </div>
              </section>

              {/* System Directives */}
              <section className="space-y-6 pt-8 border-t border-outline-variant/10">
                <div>
                  <h2 className="text-xl font-headline font-medium text-on-surface flex items-center gap-3 opacity-90">
                    <span className="material-symbols-outlined text-primary/80">terminal</span>
                    System Directives
                  </h2>
                </div>
                <div className="space-y-2">
                  <label className="font-label uppercase tracking-widest text-xs text-on-surface-variant">Core Instructions</label>
                  <textarea 
                    name="instructions"
                    value={formData.instructions}
                    onChange={handleChange}
                    className="w-full bg-surface-container-high rounded-t-sm border-b border-transparent border-l-2 border-l-transparent focus:border-l-primary focus:bg-surface-container-highest outline-none px-4 py-3 text-on-surface transition-all font-body text-sm resize-y placeholder:text-on-surface-variant/50" 
                    placeholder="Enter the base prompt and operating rules for the agent..." 
                    rows={4}
                    required
                  ></textarea>
                </div>
              </section>

              {/* Knowledge Base */}
              <section className="space-y-6 pt-8 border-t border-outline-variant/10">
                <div>
                  <h2 className="text-xl font-headline font-medium text-on-surface flex items-center gap-3 opacity-90">
                    <span className="material-symbols-outlined text-primary/80">folder_data</span>
                    Knowledge Integration
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Cloudinary Upload */}
                  <div className="bg-surface-container-high hover:bg-surface-container-highest transition-colors rounded-lg p-8 flex flex-col items-center justify-center text-center border border-outline-variant/15 group">
                    <div className="w-12 h-12 rounded-full bg-surface-variant flex items-center justify-center mb-4">
                      <span className="material-symbols-outlined text-secondary text-2xl">cloud_upload</span>
                    </div>
                    <CldUploadButton 
                      onSuccess={handleUploadSuccess}
                      uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET}
                      className="bg-primary/20 text-primary px-4 py-2 rounded-lg font-medium hover:bg-primary/30 transition-colors"
                    >
                      Upload Documents
                    </CldUploadButton>
                    <p className="text-xs text-on-surface-variant mt-2">PDF, DOCX, TXT via Cloudinary</p>
                  </div>

                  {/* List of uploaded files */}
                  <div className="space-y-2">
                    <label className="font-label uppercase tracking-widest text-xs text-on-surface-variant">Attached Knowledge</label>
                    <div className="space-y-2 max-h-40 overflow-y-auto">
                      {knowledgeFiles.length === 0 ? (
                        <p className="text-sm text-on-surface-variant italic">No files attached yet.</p>
                      ) : (
                        knowledgeFiles.map((url, i) => (
                          <div key={i} className="flex items-center gap-2 p-2 bg-surface-container-highest rounded-lg text-xs text-on-surface truncate">
                            <span className="material-symbols-outlined text-sm">description</span>
                            <span className="truncate flex-1">{url.split('/').pop()}</span>
                            <button 
                              type="button"
                              onClick={() => setKnowledgeFiles(prev => prev.filter((_, idx) => idx !== i))}
                              className="text-error hover:text-error-dim"
                            >
                              <span className="material-symbols-outlined text-sm">close</span>
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </section>

              <div className="pt-10 flex justify-between items-center border-t border-outline-variant/15">
                <button 
                  type="button"
                  onClick={() => router.back()}
                  className="text-primary hover:text-primary-container px-6 py-2 rounded-full font-medium transition-colors text-sm"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  disabled={loading}
                  className="bg-gradient-to-r from-primary to-primary-container text-on-primary-container font-semibold py-3 px-8 rounded-full flex items-center gap-2 hover:opacity-90 transition-opacity shadow-[0_0_20px_rgba(163,166,255,0.2)] disabled:opacity-50"
                >
                  {loading ? "Initializing..." : "Initialize Entity"}
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
            </form>
          </div>
          <div className="h-24"></div>
        </main>
      </div>
    </>
  );
}
