import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Upload, MessageCircle, BookOpen, Gavel, FileSearch, Scale } from "lucide-react";
import { motion } from "framer-motion";

export default function QuickActions() {
  const actions = [
    {
      title: "Upload Document",
      description: "Analyze contracts and legal documents",
      icon: Upload,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
      url: createPageUrl("Analyzer")
    },
    {
      title: "Ask Legal Question",
      description: "Get answers from our AI assistant",
      icon: MessageCircle,
      color: "text-green-600", 
      bgColor: "bg-green-100",
      url: createPageUrl("Chat")
    },
    {
      title: "Learn Legal Basics",
      description: "Educational content and guides",
      icon: BookOpen,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
      url: createPageUrl("Learning")
    },
    {
      title: "Court Guidance",
      description: "Navigate court processes",
      icon: Gavel,
      color: "text-amber-600",
      bgColor: "bg-amber-100", 
      url: createPageUrl("Court")
    }
  ];

  return (
    <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60">
      <CardHeader className="border-b border-slate-200/60">
        <CardTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <Scale className="w-5 h-5" />
          Quick Actions
        </CardTitle>
      </CardHeader>
      
      <CardContent className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {actions.map((action, index) => (
            <motion.div
              key={action.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Link to={action.url}>
                <Button
                  variant="ghost"
                  className="w-full h-auto p-4 justify-start hover:bg-slate-50 transition-all duration-200 group"
                >
                  <div className="flex items-center gap-4 w-full">
                    <div className={`p-3 rounded-xl ${action.bgColor} group-hover:scale-110 transition-transform duration-200`}>
                      <action.icon className={`w-5 h-5 ${action.color}`} />
                    </div>
                    <div className="text-left flex-1">
                      <h3 className="font-semibold text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">
                        {action.title}
                      </h3>
                      <p className="text-sm text-slate-500 leading-relaxed">
                        {action.description}
                      </p>
                    </div>
                  </div>
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}