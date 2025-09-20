import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { FileText, Image, Play, RotateCcw, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export default function DocumentPreview({ file, onAnalyze, isAnalyzing, progress, onReset }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-slate-900">
            {file.type === "application/pdf" ? (
              <FileText className="w-5 h-5 text-red-500" />
            ) : (
              <Image className="w-5 h-5 text-blue-500" />
            )}
            Document Preview
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* File Info */}
          <div className="bg-slate-50 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium text-slate-700">{file.name}</span>
              <span className="text-sm text-slate-500">
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </span>
            </div>
            <div className="text-sm text-slate-600">
              Type: {file.type === "application/pdf" ? "PDF Document" : "Image File"}
            </div>
          </div>

          {/* Analysis Progress */}
          {isAnalyzing && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3"
            >
              <div className="flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                <span className="font-medium text-slate-700">Analyzing Document...</span>
              </div>
              <Progress value={progress} className="h-2" />
              <div className="text-sm text-slate-500">
                {progress < 30 && "Uploading document..."}
                {progress >= 30 && progress < 60 && "Extracting content..."}
                {progress >= 60 && progress < 90 && "AI analysis in progress..."}
                {progress >= 90 && "Finalizing results..."}
              </div>
            </motion.div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button
              onClick={onAnalyze}
              disabled={isAnalyzing}
              className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 mr-2" />
                  Start Analysis
                </>
              )}
            </Button>
            <Button
              variant="outline"
              onClick={onReset}
              disabled={isAnalyzing}
            >
              <RotateCcw className="w-4 h-4" />
            </Button>
          </div>

          {/* What to Expect */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <h4 className="font-semibold text-blue-900 mb-2">What you'll get:</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Plain language summary</li>
              <li>• Risk assessment with severity levels</li>
              <li>• Clause-by-clause breakdown</li>
              <li>• Personalized recommendations</li>
              <li>• Missing clauses identification</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}