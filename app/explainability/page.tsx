"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import type React from "react" // Import React for JSX.Element type

function HighlightedTextDisplay() {
  const fullText =
    "Breaking news today: Scientists have discovered a revolutionary cure that works instantly. According to our analysis, this groundbreaking development will change everything. The unprecedented results show absolutely remarkable effectiveness. Experts are calling this the most significant discovery in human history."

  const highlights = [
    { text: "revolutionary", start: 47, end: 59, type: "superlative" },
    { text: "works instantly", start: 62, end: 76, type: "absolute" },
    { text: "groundbreaking", start: 119, end: 133, type: "superlative" },
    { text: "change everything", start: 148, end: 164, type: "hyperbole" },
    { text: "unprecedented", start: 208, end: 221, type: "superlative" },
    { text: "absolutely remarkable", start: 244, end: 264, type: "superlative" },
    { text: "most significant discovery in human history", start: 285, end: 328, type: "hyperbole" },
  ]

  const getHighlightColor = (type: string) => {
    switch (type) {
      case "superlative":
        return "bg-yellow-100 text-yellow-900 dark:bg-yellow-900/30 dark:text-yellow-200"
      case "absolute":
        return "bg-orange-100 text-orange-900 dark:bg-orange-900/30 dark:text-orange-200"
      case "hyperbole":
        return "bg-red-100 text-red-900 dark:bg-red-900/30 dark:text-red-200"
      default:
        return "bg-blue-100 text-blue-900 dark:bg-blue-900/30 dark:text-blue-200"
    }
  }

  const renderTextWithHighlights = () => {
    const parts: React.ElementType[] = [] // Use React.ElementType instead of JSX.Element
    let lastIndex = 0

    highlights.forEach((highlight, idx) => {
      const { start, end, type } = highlight

      if (lastIndex < start) {
        parts.push(<span key={`text-${idx}`}>{fullText.slice(lastIndex, start)}</span>)
      }

      parts.push(
        <mark
          key={`highlight-${idx}`}
          className={`${getHighlightColor(type)} rounded px-1 py-0.5 font-medium transition-colors`}
          title={`Suspicious pattern: ${type}`}
        >
          {fullText.slice(start, end)}
        </mark>,
      )

      lastIndex = end
    })

    if (lastIndex < fullText.length) {
      parts.push(<span key="text-final">{fullText.slice(lastIndex)}</span>)
    }

    return parts
  }

  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle className="text-lg">Analyzed Content</CardTitle>
        <CardDescription>Highlighted phrases indicate suspicious linguistic patterns</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="p-6 bg-muted/30 rounded-lg border border-border leading-relaxed text-foreground mb-6">
          {renderTextWithHighlights()}
        </div>

        <div className="flex flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-yellow-200" />
            <span className="text-sm text-muted-foreground">Superlatives</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-orange-200" />
            <span className="text-sm text-muted-foreground">Absolute Claims</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-red-200" />
            <span className="text-sm text-muted-foreground">Hyperbolic Language</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default function ExplainabilityPage() {
  const explanations = [
    {
      title: "Writing Style Patterns",
      description: "Analysis of sentence structure and composition",
      indicators: [
        { label: "Repetitive Structure", score: 85, detail: "Excessive use of similar sentence lengths and patterns" },
        { label: "Emotional Language", score: 79, detail: "High frequency of persuasive and emotional adjectives" },
        { label: "Information Density", score: 72, detail: "Lower information content relative to word count" },
        { label: "Transitional Flow", score: 81, detail: "Unusual patterns in logical progression" },
      ],
    },
    {
      title: "Linguistic Markers",
      description: "Detection of linguistic signatures common in AI-generated text",
      indicators: [
        {
          label: "Superlative Usage",
          score: 92,
          detail: "Excessive use of words like 'revolutionary', 'unprecedented'",
        },
        { label: "Absolute Statements", score: 88, detail: "Overuse of definitive language without qualifiers" },
        { label: "Hedging Patterns", score: 61, detail: "Unusual absence of qualifying statements" },
        { label: "Coherence Metrics", score: 83, detail: "Inconsistencies in semantic relationships" },
      ],
    },
    {
      title: "AI-Generated Content Probability",
      description: "Machine learning model confidence scores",
      indicators: [
        { label: "Token Distribution", score: 86, detail: "Statistically anomalous word frequency distribution" },
        { label: "Semantic Embeddings", score: 79, detail: "Vector space patterns similar to known AI outputs" },
        { label: "Entropy Analysis", score: 74, detail: "Predictability metrics outside human range" },
        { label: "Style Fingerprinting", score: 81, detail: "Matches known language model signatures" },
      ],
    },
  ]

  return (
    <>
      <Navbar />
      <main className="min-h-screen flex flex-col">
        <section className="flex-1 px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="mx-auto max-w-4xl">
            <div className="mb-8">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-3">Why This Content Was Flagged</h1>
              <p className="text-lg text-muted-foreground">
                Our analysis identified multiple linguistic and statistical indicators of synthetic or misleading
                content. Below we explain each finding in detail.
              </p>
            </div>

            <HighlightedTextDisplay />

            <div className="space-y-6 mb-8">
              {explanations.map((explanation, idx) => (
                <Card key={idx} className="border-l-4 border-l-accent">
                  <CardHeader>
                    <CardTitle className="text-lg">{explanation.title}</CardTitle>
                    <CardDescription>{explanation.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {explanation.indicators.map((indicator, indIdx) => (
                        <div
                          key={indIdx}
                          className="p-4 rounded-lg bg-muted/30 border border-border hover:border-accent/50 transition-colors"
                        >
                          <div className="flex items-start justify-between gap-4 mb-3">
                            <div>
                              <h4 className="font-medium text-foreground">{indicator.label}</h4>
                              <p className="text-sm text-muted-foreground mt-1">{indicator.detail}</p>
                            </div>
                            <Badge className="shrink-0" variant="secondary">
                              {indicator.score}% match
                            </Badge>
                          </div>
                          <div className="w-full bg-border rounded-full h-2">
                            <div
                              className="bg-gradient-to-r from-accent to-primary h-2 rounded-full transition-all"
                              style={{ width: `${indicator.score}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Alert className="mb-8 border-l-4 border-l-amber-500 bg-amber-50 dark:bg-amber-950/20">
              <AlertTitle className="text-amber-900 dark:text-amber-200">Important Disclaimer</AlertTitle>
              <AlertDescription className="text-amber-800 dark:text-amber-300">
                These predictions are probabilistic and should not be considered definitive proof of AI generation or
                misinformation. Our system is designed to flag potentially unreliable content for human review. False
                positives and false negatives can occur. Always verify important claims through multiple authoritative
                sources and apply critical thinking.
              </AlertDescription>
            </Alert>

            {/* Navigation buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/analyze" className="flex-1 sm:flex-none">
                <Button className="w-full sm:w-auto">Analyze Another Text</Button>
              </Link>
              <Link href="/results" className="flex-1 sm:flex-none">
                <Button variant="outline" className="w-full sm:w-auto bg-transparent">
                  Back to Results
                </Button>
              </Link>
            </div>
          </div>
        </section>
        <Footer />
      </main>
    </>
  )
}
