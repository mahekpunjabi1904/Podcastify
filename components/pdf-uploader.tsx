"use client"

import { useState, useCallback } from "react"
import { useDropzone } from "react-dropzone"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Upload, FileText, X, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface UploadedFile {
  file: File
  content: string
  status: "processing" | "completed" | "error"
}

export function PDFUploader() {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([])
  const [isProcessing, setIsProcessing] = useState(false)

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const pdfFiles = acceptedFiles.filter((file) => file.type === "application/pdf")

    for (const file of pdfFiles) {
      setUploadedFiles((prev) => [...prev, { file, content: "", status: "processing" }])
      setIsProcessing(true)

      try {
        // Extract text from PDF
        const formData = new FormData()
        formData.append("file", file)

        const response = await fetch("/api/extract-pdf", {
          method: "POST",
          body: formData,
        })

        if (!response.ok) throw new Error("Failed to extract PDF content")

        const { content } = await response.json()

        setUploadedFiles((prev) =>
          prev.map((f) => (f.file.name === file.name ? { ...f, content, status: "completed" } : f)),
        )
      } catch (error) {
        console.error("Error processing PDF:", error)
        setUploadedFiles((prev) => prev.map((f) => (f.file.name === file.name ? { ...f, status: "error" } : f)))
      } finally {
        setIsProcessing(false)
      }
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
    },
    multiple: true,
  })

  const removeFile = (fileName: string) => {
    setUploadedFiles((prev) => prev.filter((f) => f.file.name !== fileName))
  }

  const generatePodcast = async (fileContent: string, fileName: string) => {
    try {
      setIsProcessing(true)
      const response = await fetch("/api/generate-podcast", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: fileContent, fileName }),
      })

      if (!response.ok) throw new Error("Failed to generate podcast")

      const { audioUrl } = await response.json()
      // Handle audio URL (pass to audio player component)
      console.log("Generated podcast:", audioUrl)
    } catch (error) {
      console.error("Error generating podcast:", error)
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h3 className="text-xl font-semibold">Upload Your PDF</h3>
        <p className="text-muted-foreground">Drag and drop your PDF files here, or click to browse</p>
      </div>

      {/* Upload Area */}
      <Card
        {...getRootProps()}
        className={cn(
          "border-2 border-dashed p-8 text-center cursor-pointer transition-colors",
          isDragActive ? "border-primary bg-primary/5" : "border-border hover:border-primary/50",
        )}
      >
        <input {...getInputProps()} />
        <div className="flex flex-col items-center gap-4">
          <div className="p-4 rounded-full bg-primary/10">
            <Upload className="h-8 w-8 text-primary" />
          </div>
          {isDragActive ? (
            <p className="text-lg">Drop your PDF files here...</p>
          ) : (
            <div className="space-y-2">
              <p className="text-lg">Choose PDF files or drag them here</p>
              <p className="text-sm text-muted-foreground">Supports multiple PDF files up to 10MB each</p>
            </div>
          )}
          <Button variant="outline" type="button">
            Browse Files
          </Button>
        </div>
      </Card>

      {/* Uploaded Files */}
      {uploadedFiles.length > 0 && (
        <div className="space-y-4">
          <h4 className="font-medium">Uploaded Files</h4>
          <div className="space-y-3">
            {uploadedFiles.map((uploadedFile, index) => (
              <Card key={index} className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium">{uploadedFile.file.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {(uploadedFile.file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {uploadedFile.status === "processing" && <Loader2 className="h-4 w-4 animate-spin text-primary" />}
                    {uploadedFile.status === "completed" && (
                      <Button
                        onClick={() => generatePodcast(uploadedFile.content, uploadedFile.file.name)}
                        disabled={isProcessing}
                        size="sm"
                      >
                        Generate Podcast
                      </Button>
                    )}
                    <Button variant="ghost" size="sm" onClick={() => removeFile(uploadedFile.file.name)}>
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                {uploadedFile.status === "error" && (
                  <p className="text-sm text-destructive mt-2">Error processing file. Please try again.</p>
                )}
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
