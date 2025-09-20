import React from "react";
import { Button } from "@/components/ui/button";
import { Upload, FileText, Image } from "lucide-react";

export default function FileUploadZone({ file, onFileSelect, dragActive, fileInputRef }) {
  const handleBrowseClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div
      className={`relative border-2 border-dashed rounded-xl p-8 transition-all duration-200 ${
        dragActive 
          ? "border-blue-400 bg-blue-50" 
          : "border-slate-300 hover:border-slate-400"
      }`}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.png,.jpg,.jpeg"
        onChange={onFileSelect}
        className="hidden"
      />
      
      <div className="text-center">
        <div className="w-16 h-16 mx-auto mb-4 bg-slate-100 rounded-2xl flex items-center justify-center">
          <Upload className="w-8 h-8 text-slate-400" />
        </div>
        
        <h3 className="text-lg font-semibold text-slate-900 mb-2">
          {file ? "File Selected" : "Upload Legal Document"}
        </h3>
        
        {file ? (
          <div className="space-y-3">
            <div className="flex items-center justify-center gap-2 p-3 bg-slate-50 rounded-lg">
              {file.type === "application/pdf" ? (
                <FileText className="w-5 h-5 text-red-500" />
              ) : (
                <Image className="w-5 h-5 text-blue-500" />
              )}
              <span className="font-medium text-slate-700">{file.name}</span>
            </div>
            <p className="text-sm text-slate-500">
              {(file.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-slate-600 mb-4">
              Drag & drop your legal document here, or click to browse
            </p>
            <Button
              type="button"
              onClick={handleBrowseClick}
              className="bg-blue-600 hover:bg-blue-700"
            >
              <Upload className="w-4 h-4 mr-2" />
              Choose File
            </Button>
            <p className="text-xs text-slate-400 mt-4">
              Supported formats: PDF, PNG, JPEG (Max 10MB)
            </p>
          </div>
        )}
      </div>
    </div>
  );
}