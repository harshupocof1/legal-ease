import React, { useState, useCallback, useRef } from "react";
import { Document } from "@/entities/all";
import { ExtractDataFromUploadedFile, UploadFile, InvokeLLM } from "@/integrations/Core";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, ArrowLeft, Upload, FileText, Loader2 } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { motion } from "framer-motion";

import FileUploadZone from "../Components/analyzer/FileUploadZone";
import DocumentPreview from "../Components/analyzer/DocumentPreview"; 
import AnalysisResults from "../Components/analyzer/AnalysisResults";

export default function Analyzer() {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResults, setAnalysisResults] = useState(null);
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef(null);

  const handleDrag = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const droppedFiles = Array.from(e.dataTransfer.files);
    if (droppedFiles.length > 0) {
      const selectedFile = droppedFiles[0];
      if (selectedFile.type === "application/pdf" || selectedFile.type.startsWith("image/")) {
        setFile(selectedFile);
        setError(null);
      } else {
        setError("Please upload PDF or image files only");
      }
    }
  }, []);

  const handleFileInput = (e) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.type === "application/pdf" || selectedFile.type.startsWith("image/")) {
        setFile(selectedFile);
        setError(null);
      } else {
        setError("Please upload PDF or image files only");
      }
    }
  };

  const analyzeDocument = async () => {
    if (!file) return;

    setIsAnalyzing(true);
    setProgress(0);
    setError(null);

    try {
      // Step 1: Upload file
      setProgress(20);
      const { file_url } = await UploadFile({ file });
      
      // Step 2: Extract raw data
      setProgress(40);
      const extractResult = await ExtractDataFromUploadedFile({
        file_url,
        json_schema: {
          type: "object",
          properties: {
            content: { type: "string", description: "Full text content of the document" },
            document_type: { type: "string", description: "Type of legal document" }
          }
        }
      });

      if (extractResult.status !== "success") {
        throw new Error("Failed to extract document content");
      }

      // Step 3: AI Analysis
      setProgress(70);
      const analysisPrompt = `
        You are a legal expert analyzing a legal document. Please provide a comprehensive analysis of the following document:
        
        Document Content: ${extractResult.output.content}
        
        Please provide your analysis in the following JSON structure:
        {
          "summary": "Plain language summary of what this document is about",
          "document_type": "The type of legal document this is",
          "key_points": ["array", "of", "key", "takeaways"],
          "risk_clauses": [
            {
              "clause_text": "Text of concerning clause",
              "risk_level": "safe|medium|high",
              "explanation": "Why this clause is concerning",
              "recommendation": "What the user should do"
            }
          ],
          "overall_risk_level": "low|medium|high",
          "missing_clauses": ["Important clauses that should be present but aren't"],
          "recommendations": ["General recommendations for this document"]
        }
      `;

      const analysisResult = await InvokeLLM({
        prompt: analysisPrompt,
        response_json_schema: {
          type: "object",
          properties: {
            summary: { type: "string" },
            document_type: { type: "string" },
            key_points: { type: "array", items: { type: "string" } },
            risk_clauses: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  clause_text: { type: "string" },
                  risk_level: { type: "string" },
                  explanation: { type: "string" },
                  recommendation: { type: "string" }
                }
              }
            },
            overall_risk_level: { type: "string" },
            missing_clauses: { type: "array", items: { type: "string" } },
            recommendations: { type: "array", items: { type: "string" } }
          }
        }
      });

      setProgress(90);

      // Step 4: Save to database
      const documentData = {
        title: file.name,
        document_type: analysisResult.document_type,
        file_url,
        analysis_status: "completed",
        summary: analysisResult.summary,
        overall_risk_level: analysisResult.overall_risk_level,
        key_points: analysisResult.key_points,
        risk_clauses: analysisResult.risk_clauses
      };

      const savedDoc = await Document.create(documentData);
      setProgress(100);

      setAnalysisResults({
        ...analysisResult,
        document: savedDoc,
        missing_clauses: analysisResult.missing_clauses || [],
        recommendations: analysisResult.recommendations || []
      });

    } catch (error) {
      console.error("Analysis error:", error);
      setError("Failed to analyze document. Please try again.");
    }

    setIsAnalyzing(false);
  };

  const resetAnalyzer = () => {
    setFile(null);
    setAnalysisResults(null);
    setProgress(0);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-6 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4"
        >
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="icon"
              onClick={() => navigate(createPageUrl("Dashboard"))}
              className="hover:bg-white/50"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900">Document Analyzer</h1>
              <p className="text-slate-600 text-lg mt-1">Upload and analyze your legal documents</p>
            </div>
          </div>
        </motion.div>

        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-slate-900">
                  <Upload className="w-5 h-5" />
                  Upload Document
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  <FileUploadZone
                    file={file}
                    onFileSelect={handleFileInput}
                    dragActive={dragActive}
                    fileInputRef={fileInputRef}
                  />
                </div>
              </CardContent>
            </Card>

            {file && (
              <DocumentPreview
                file={file}
                onAnalyze={analyzeDocument}
                isAnalyzing={isAnalyzing}
                progress={progress}
                onReset={resetAnalyzer}
              />
            )}
          </motion.div>

          {/* Results Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {analysisResults ? (
              <AnalysisResults results={analysisResults} />
            ) : (
              <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60">
                <CardContent className="p-12 text-center">
                  <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <FileText className="w-8 h-8 text-slate-400" />
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">Analysis Results</h3>
                  <p className="text-slate-500">Upload a document to see detailed analysis, risk assessment, and recommendations</p>
                </CardContent>
              </Card>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}