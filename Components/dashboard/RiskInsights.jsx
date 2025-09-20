import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Shield, TrendingDown, TrendingUp, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";

export default function RiskInsights({ documents }) {
  const calculateRiskMetrics = () => {
    if (documents.length === 0) return { low: 0, medium: 0, high: 0, total: 0 };
    
    const riskCounts = documents.reduce((acc, doc) => {
      if (doc.overall_risk_level) {
        acc[doc.overall_risk_level]++;
        acc.total++;
      }
      return acc;
    }, { low: 0, medium: 0, high: 0, total: 0 });
    
    return riskCounts;
  };

  const getTopRisks = () => {
    const allRisks = [];
    documents.forEach(doc => {
      if (doc.risk_clauses) {
        doc.risk_clauses.forEach(clause => {
          if (clause.risk_level === 'high') {
            allRisks.push({
              document: doc.title,
              clause: clause.clause_text?.substring(0, 60) + '...',
              explanation: clause.explanation
            });
          }
        });
      }
    });
    return allRisks.slice(0, 3);
  };

  const riskMetrics = calculateRiskMetrics();
  const topRisks = getTopRisks();
  const riskPercentage = riskMetrics.total > 0 ? 
    Math.round(((riskMetrics.low + riskMetrics.medium * 0.5) / riskMetrics.total) * 100) : 100;

  return (
    <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60">
      <CardHeader className="border-b border-slate-200/60">
        <CardTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <Shield className="w-5 h-5" />
          Risk Overview
        </CardTitle>
      </CardHeader>
      
      <CardContent className="p-6">
        {documents.length > 0 ? (
          <div className="space-y-6">
            {/* Risk Score */}
            <div className="text-center">
              <div className="relative w-24 h-24 mx-auto mb-4">
                <svg className="transform -rotate-90 w-24 h-24">
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    className="text-slate-200"
                  />
                  <circle
                    cx="48"
                    cy="48"
                    r="40"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={`${2 * Math.PI * 40}`}
                    strokeDashoffset={`${2 * Math.PI * 40 * (1 - riskPercentage / 100)}`}
                    className={
                      riskPercentage >= 80 ? "text-green-500" :
                      riskPercentage >= 50 ? "text-yellow-500" : "text-red-500"
                    }
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl font-bold text-slate-900">{riskPercentage}</span>
                </div>
              </div>
              <h3 className="font-semibold text-slate-900 mb-1">Safety Score</h3>
              <p className="text-sm text-slate-500">
                {riskPercentage >= 80 ? "Looking good!" :
                 riskPercentage >= 50 ? "Room for improvement" : "Needs attention"}
              </p>
            </div>

            {/* Risk Breakdown */}
            <div className="space-y-3">
              <h4 className="font-medium text-slate-900">Risk Breakdown</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-slate-600">Low Risk</span>
                  </div>
                  <span className="text-sm font-medium text-slate-900">{riskMetrics.low}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <span className="text-sm text-slate-600">Medium Risk</span>
                  </div>
                  <span className="text-sm font-medium text-slate-900">{riskMetrics.medium}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span className="text-sm text-slate-600">High Risk</span>
                  </div>
                  <span className="text-sm font-medium text-slate-900">{riskMetrics.high}</span>
                </div>
              </div>
            </div>

            {/* Top Risks */}
            {topRisks.length > 0 && (
              <div className="space-y-3">
                <h4 className="font-medium text-slate-900 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-500" />
                  Top Concerns
                </h4>
                <div className="space-y-2">
                  {topRisks.map((risk, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="p-3 bg-red-50 border border-red-200 rounded-lg"
                    >
                      <p className="text-sm font-medium text-red-800 mb-1">{risk.document}</p>
                      <p className="text-xs text-red-600">{risk.clause}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-8">
            <Shield className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="font-semibold text-slate-900 mb-2">No Risk Data</h3>
            <p className="text-sm text-slate-500">Upload documents to see risk insights</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}