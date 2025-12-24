"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function AnalyzePage() {
  const [textInput, setTextInput] = useState("")
  const [selectedType, setSelectedType] = useState("both")
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const handleAnalyze = () => {
    setIsAnalyzing(true)
    // Simulate analysis
    setTimeout(() => {
      setIsAnalyzing(false)
      // In a real app, navigate to results with data
      window.location.href = "/results"
    }, 2000)
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen flex flex-col">
        <section className="flex-1 px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="mx-auto max-w-3xl">
            <div className="mb-8">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-3">Analyze Content</h1>
              <p className="text-lg text-muted-foreground">
                Paste your text below to detect AI-generated content and identify potential misinformation.
              </p>
            </div>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-3">Analysis Type</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { value: "both", label: "Both", desc: "AI & Fake News" },
                    { value: "ai", label: "AI Content Only", desc: "Detect synthetic text" },
                    { value: "misinformation", label: "Misinformation", desc: "Fact-check news" },
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setSelectedType(option.value)}
                      className={`p-4 rounded-lg border transition-all text-left ${
                        selectedType === option.value
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50 bg-card"
                      }`}
                    >
                      <div className="font-medium text-foreground">{option.label}</div>
                      <div className="text-sm text-muted-foreground">{option.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="text-input" className="block text-sm font-medium text-foreground mb-3">
                  Text Input
                </label>
                <textarea
                  id="text-input"
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  placeholder="Paste the text you want to analyze here... (minimum 100 characters)"
                  className="w-full h-64 p-4 border border-input rounded-lg bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                />
                <div className="mt-2 text-sm text-muted-foreground">{textInput.length} characters</div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleAnalyze}
                  disabled={textInput.length < 100 || isAnalyzing}
                  className="px-6 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {isAnalyzing ? "Analyzing..." : "Analyze Text"}
                </button>
                <button
                  onClick={() => setTextInput("")}
                  className="px-6 py-3 border border-border text-foreground font-medium rounded-lg hover:bg-muted transition-colors"
                >
                  Clear
                </button>
              </div>
            </div>

            <div className="mt-12 p-6 border border-border rounded-lg bg-muted/30">
              <h3 className="font-semibold text-foreground mb-3">Tips for Best Results</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Use at least 100 characters for accurate analysis</li>
                <li>• Longer texts provide better detection accuracy</li>
                <li>• Results are available immediately after analysis</li>
                <li>• Your submitted text is not stored permanently</li>
              </ul>
            </div>
          </div>
        </section>
        <Footer />
      </main>
    </>
  )
}
