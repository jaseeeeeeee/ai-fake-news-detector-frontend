"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen flex flex-col">
        <section className="flex-1 px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="mx-auto max-w-4xl">
            <div className="mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-3">About TruthScan</h1>
              <p className="text-lg text-muted-foreground">
                Built to combat misinformation and synthetic content in the age of AI.
              </p>
            </div>

            <div className="space-y-12">
              <div>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Our Mission</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  TruthScan is dedicated to building trustworthy tools that help users identify and understand
                  AI-generated content and misinformation. We believe transparency and accuracy are fundamental to
                  maintaining trust in digital information.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  As AI language models become increasingly sophisticated, the ability to distinguish between
                  human-written and synthetic content becomes more important than ever. Our mission is to democratize
                  access to these detection capabilities.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Our Approach</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 border border-border rounded-lg bg-card">
                    <h3 className="font-semibold text-foreground mb-3">Research-Driven</h3>
                    <p className="text-sm text-muted-foreground">
                      Our methods are grounded in peer-reviewed research and continuously updated with the latest
                      findings in content detection.
                    </p>
                  </div>
                  <div className="p-6 border border-border rounded-lg bg-card">
                    <h3 className="font-semibold text-foreground mb-3">Privacy-First</h3>
                    <p className="text-sm text-muted-foreground">
                      User data is never sold or shared. We process content securely and delete submissions after
                      analysis.
                    </p>
                  </div>
                  <div className="p-6 border border-border rounded-lg bg-card">
                    <h3 className="font-semibold text-foreground mb-3">Transparent</h3>
                    <p className="text-sm text-muted-foreground">
                      We explain exactly why content is flagged, showing confidence scores and detection indicators.
                    </p>
                  </div>
                  <div className="p-6 border border-border rounded-lg bg-card">
                    <h3 className="font-semibold text-foreground mb-3">Continuously Improving</h3>
                    <p className="text-sm text-muted-foreground">
                      We actively train on new data and refine our models to stay ahead of evolving AI techniques.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-foreground mb-4">The Team</h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  TruthScan is built by researchers, engineers, and policy experts working at the intersection of AI
                  safety, content moderation, and information verification.
                </p>
                <div className="grid md:grid-cols-3 gap-6">
                  {["Research Lead", "Engineering Lead", "Content Specialist"].map((role, idx) => (
                    <div key={idx} className="p-6 border border-border rounded-lg bg-card text-center">
                      <div className="w-16 h-16 rounded-full bg-muted mx-auto mb-4" />
                      <h3 className="font-semibold text-foreground">Team Member</h3>
                      <p className="text-sm text-muted-foreground">{role}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Tech Stack</h2>
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div className="p-6 border border-border rounded-lg bg-card">
                    <h3 className="font-semibold text-foreground mb-3">Frontend</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• Next.js 16 - React framework with App Router</li>
                      <li>• TypeScript - Type-safe development</li>
                      <li>• Tailwind CSS - Utility-first styling</li>
                      <li>• shadcn/ui - Component library</li>
                    </ul>
                  </div>
                  <div className="p-6 border border-border rounded-lg bg-card">
                    <h3 className="font-semibold text-foreground mb-3">Detection Engine</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• Advanced NLP models for content analysis</li>
                      <li>• Machine learning for pattern detection</li>
                      <li>• Linguistic feature extraction</li>
                      <li>• Probabilistic scoring algorithms</li>
                    </ul>
                  </div>
                  <div className="p-6 border border-border rounded-lg bg-card">
                    <h3 className="font-semibold text-foreground mb-3">Infrastructure</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• Vercel deployment platform</li>
                      <li>• API-driven architecture</li>
                      <li>• Secure data processing</li>
                      <li>• Real-time analysis pipeline</li>
                    </ul>
                  </div>
                  <div className="p-6 border border-border rounded-lg bg-card">
                    <h3 className="font-semibold text-foreground mb-3">Research & Data</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• Peer-reviewed research integration</li>
                      <li>• Continuous model updates</li>
                      <li>• Multi-language support</li>
                      <li>• Benchmark datasets</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="p-8 border border-border rounded-lg bg-muted/30">
                <h2 className="text-2xl font-semibold text-foreground mb-4">Limitations & Ethics</h2>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex gap-3">
                    <span>•</span>
                    <span>
                      No detection system is 100% accurate. Results should be considered as one data point among many.
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span>•</span>
                    <span>Language-specific models may perform differently across languages and dialects.</span>
                  </li>
                  <li className="flex gap-3">
                    <span>•</span>
                    <span>We do not endorse any particular political viewpoint or fact-checking organization.</span>
                  </li>
                  <li className="flex gap-3">
                    <span>•</span>
                    <span>We are committed to preventing misuse of our technology and actively combat abuse.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <Footer />
      </main>
    </>
  )
}
