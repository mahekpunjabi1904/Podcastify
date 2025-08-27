import { PDFUploader } from "@/components/pdf-uploader"
import { ChatInterface } from "@/components/chat-interface"
import { AudioPlayer } from "@/components/audio-player"
import { Card } from "@/components/ui/card"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">AI</span>
              </div>
              <h1 className="text-xl font-bold text-foreground">PDF to Podcast</h1>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                How it works
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                Examples
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Hero Section */}
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-balance">Transform Your PDFs into Engaging Podcasts</h2>
            <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto">
              Upload any PDF document and our AI will create a natural-sounding podcast conversation. Then chat with the
              AI to explore the content further.
            </p>
          </div>

          {/* PDF Upload Section */}
          <Card className="p-6">
            <PDFUploader />
          </Card>

          {/* Chat Interface */}
          <Card className="p-6">
            <ChatInterface />
          </Card>

          {/* Audio Player */}
          <Card className="p-6">
            <AudioPlayer />
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-muted-foreground">
            <p>Built with AI • Transform documents into conversations</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
