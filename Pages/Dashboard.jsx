import React, { useState, useEffect } from "react";
import { Document, Alert, UserProfile } from "@/entities/all";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Plus, FileText, AlertCircle, TrendingUp, Shield, Clock, Scale } from "lucide-react";
import { motion } from "framer-motion";

import WelcomeCard from "../Components/dashboard/WelcomeCard.jsx";
import DocumentOverview from "../Components/dashboard/DocumentOverview.jsx";
import AlertsPanel from "../Components/dashboard/AlertsPanel.jsx";
import RiskInsights from "../Components/dashboard/RiskInsights.jsx";
import QuickActions from "../Components/dashboard/QuickActions.jsx";

export default function Dashboard() {
  const [documents, setDocuments] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [userProfile, setUserProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    setIsLoading(true);
    try {
      const [docsData, alertsData, profileData] = await Promise.all([
        Document.list('-created_date', 10),
        Alert.filter({ is_dismissed: false }, '-created_date', 5),
        UserProfile.list()
      ]);
      
      setDocuments(docsData);
      setAlerts(alertsData);
      setUserProfile(profileData[0] || null);
    } catch (error) {
      console.error("Error loading dashboard data:", error);
    }
    setIsLoading(false);
  };

  const stats = [
    {
      title: "Total Documents",
      value: documents.length,
      icon: FileText,
      color: "text-blue-600",
      bgColor: "bg-blue-100"
    },
    {
      title: "Active Alerts",
      value: alerts.filter(a => !a.is_read).length,
      icon: AlertCircle,
      color: "text-amber-600",
      bgColor: "bg-amber-100"
    },
    {
      title: "High Risk Items",
      value: documents.filter(d => d.overall_risk_level === 'high').length,
      icon: Shield,
      color: "text-red-600",
      bgColor: "bg-red-100"
    },
    {
      title: "Recent Activity",
      value: documents.filter(d => {
        const created = new Date(d.created_date);
        const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
        return created > weekAgo;
      }).length,
      icon: TrendingUp,
      color: "text-green-600",
      bgColor: "bg-green-100"
    }
  ];

  return (
    <div className="min-h-screen p-6 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              Your Legal Dashboard
            </h1>
            <p className="text-slate-600 text-lg">
              Stay on top of your legal documents and obligations
            </p>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <Link to={createPageUrl("Chat")} className="flex-1 md:flex-none">
              <Button variant="outline" className="w-full">
                <Scale className="w-4 h-4 mr-2" />
                Ask Legal Question
              </Button>
            </Link>
            <Link to={createPageUrl("Analyzer")} className="flex-1 md:flex-none">
              <Button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                <Plus className="w-4 h-4 mr-2" />
                Upload Document
              </Button>
            </Link>
          </div>
        </div>

        {/* Welcome Card */}
        <WelcomeCard userProfile={userProfile} />

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-slate-200/60 shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600 mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            <DocumentOverview 
              documents={documents} 
              isLoading={isLoading}
              onDocumentUpdate={loadDashboardData}
            />
            <QuickActions />
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            <AlertsPanel 
              alerts={alerts}
              onAlertUpdate={loadDashboardData}
            />
            <RiskInsights documents={documents} />
          </div>
        </div>
      </div>
    </div>
  );
}