import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  CheckCircle, 
  AlertTriangle, 
  XCircle, 
  FileText, 
  Shield, 
  Lightbulb,
  AlertCircle,
  Download,
  Share
} from "lucide-react";
import { motion } from "framer-motion";

export default function AnalysisResults({ results }) {
  const [activeTab, setActiveTab] = useState("overview");

  const getRiskIcon = (riskLevel) => {
    switch (riskLevel) {
      case 'safe':
      case 'low':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'medium':
        return <AlertTriangle className="w-4 h-4 text-yellow-600" />;
      case 'high':
        return <XCircle className="w-4 h-4 text-red-600" />;
      default:
        return <AlertCircle className="w-4 h-4 text-gray-400" />;
    }
  };

  const getRiskColor = (riskLevel) => {
    switch (riskLevel) {
      case 'safe':
      case 'low':
        return "bg-green-100 text-green-800 border-green-200";
      case 'medium':
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case 'high':
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-600 border-gray-200";
    }
  };

  const getOverallRiskColor = (riskLevel) => {
    switch (riskLevel) {
      case 'low':
        return "text-green-600";
      case 'medium':
        return "text-yellow-600";
      case 'high':
        return "text-red-600";
      default:
        return "text-gray-500";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Header Card */}
      <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-slate-900">
              <FileText className="w-5 h-5" />
              Analysis Complete
            </CardTitle>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Share className="w-4 h-4 mr-1" />
                Share
              </Button>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-1" />
                Export
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Overall Risk */}
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl mb-4">
            <div>
              <h3 className="font-semibold text-slate-900">Overall Risk Level</h3>
              <p className="text-sm text-slate-600">Based on clause analysis</p>
            </div>
            <div className="text-right">
              <div className={`text-2xl font-bold ${getOverallRiskColor(results.overall_risk_level)}`}>
                {results.overall_risk_level?.toUpperCase()}
              </div>
              <Badge className={`${getRiskColor(results.overall_risk_level)} border mt-1`}>
                {getRiskIcon(results.overall_risk_level)}
                <span className="ml-1">{results.overall_risk_level} risk</span>
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Detailed Analysis */}
      <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60">
        <CardHeader>
          <CardTitle className="text-slate-900">Detailed Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="risks">Risk Clauses</TabsTrigger>
              <TabsTrigger value="missing">Missing Items</TabsTrigger>
              <TabsTrigger value="recommendations">Advice</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview" className="mt-6 space-y-4">
              <div>
                <h4 className="font-semibold text-slate-900 mb-2">Document Summary</h4>
                <p className="text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-lg">
                  {results.summary}
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold text-slate-900 mb-3">Key Points</h4>
                <div className="space-y-2">
                  {results.key_points?.map((point, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-2 p-3 bg-blue-50 border border-blue-200 rounded-lg"
                    >
                      <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-blue-800">{point}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="risks" className="mt-6">
              {results.risk_clauses?.length > 0 ? (
                <div className="space-y-4">
                  {results.risk_clauses.map((clause, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="border border-slate-200 rounded-xl p-4 space-y-3"
                    >
                      <div className="flex items-start justify-between">
                        <Badge className={`${getRiskColor(clause.risk_level)} border`}>
                          {getRiskIcon(clause.risk_level)}
                          <span className="ml-1">{clause.risk_level} risk</span>
                        </Badge>
                      </div>
                      <div>
                        <h5 className="font-semibold text-slate-900 mb-2">Concerning Clause:</h5>
                        <p className="text-sm text-slate-700 bg-slate-50 p-3 rounded-lg italic">
                          "{clause.clause_text}"
                        </p>
                      </div>
                      <div>
                        <h6 className="font-medium text-slate-800 mb-1">Why this matters:</h6>
                        <p className="text-sm text-slate-600">{clause.explanation}</p>
                      </div>
                      <div>
                        <h6 className="font-medium text-slate-800 mb-1">Our recommendation:</h6>
                        <p className="text-sm text-blue-700 bg-blue-50 p-3 rounded-lg">
                          {clause.recommendation}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
                  <h3 className="font-semibold text-slate-900 mb-2">No High-Risk Clauses Found</h3>
                  <p className="text-slate-500">This document appears to have standard, low-risk terms.</p>
                </div>
              )}
            </TabsContent>
            
            <TabsContent value="missing" className="mt-6">
              {results.missing_clauses?.length > 0 ? (
                <div className="space-y-3">
                  {results.missing_clauses.map((clause, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg"
                    >
                      <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-amber-800">{clause}</span>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Shield className="w-12 h-12 text-green-500 mx-auto mb-3" />
                  <h3 className="font-semibold text-slate-900 mb-2">Complete Coverage</h3>
                  <p className="text-slate-500">No critical clauses appear to be missing.</p>
                </div>
              )}
            </TabsContent>
            
            <TabsContent value="recommendations" className="mt-6">
              {results.recommendations?.length > 0 ? (
                <div className="space-y-3">
                  {results.recommendations.map((rec, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3 p-4 bg-indigo-50 border border-indigo-200 rounded-lg"
                    >
                      <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Lightbulb className="w-4 h-4 text-indigo-600" />
                      </div>
                      <span className="text-sm text-indigo-800 leading-relaxed">{rec}</span>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Lightbulb className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                  <h3 className="font-semibold text-slate-900 mb-2">No Specific Recommendations</h3>
                  <p className="text-slate-500">This document appears to be well-structured.</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </motion.div>
  );
}