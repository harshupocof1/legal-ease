import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { BookOpen, MessageCircle, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function WelcomeCard({ userProfile }) {
  const getWelcomeMessage = () => {
    if (!userProfile) return "Welcome to LegalEase";
    const context = userProfile.user_context;
    
    const messages = {
      tenant: "Managing rental agreements made simple",
      freelancer: "Navigate contracts with confidence", 
      student: "Learn legal basics at your pace",
      borrower: "Understand your loan agreements",
      consumer: "Know your consumer rights"
    };
    
    return messages[context] || "Your personal legal assistant";
  };

  const getRecommendedAction = () => {
    if (!userProfile) return null;
    
    const actions = {
      beginner: {
        title: "Start Learning",
        description: "Begin with legal basics",
        icon: BookOpen,
        url: createPageUrl("Learning")
      },
      intermediate: {
        title: "Ask Questions", 
        description: "Get specific legal guidance",
        icon: MessageCircle,
        url: createPageUrl("Chat")
      },
      advanced: {
        title: "Analyze Documents",
        description: "Review complex agreements",
        icon: Sparkles,
        url: createPageUrl("Analyzer")
      }
    };
    
    return actions[userProfile.experience_level] || actions.beginner;
  };

  const recommendedAction = getRecommendedAction();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative overflow-hidden"
    >
      <Card className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 border-0 text-white">
        <div className="absolute inset-0 bg-white/5 backdrop-blur-3xl" />
        
        <CardContent className="relative p-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-5 h-5 text-yellow-300" />
                <span className="text-sm font-medium text-blue-100">
                  {userProfile ? `${userProfile.experience_level.charAt(0).toUpperCase() + userProfile.experience_level.slice(1)} Level` : "New User"}
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold mb-2">
                {getWelcomeMessage()}
              </h2>
              <p className="text-blue-100 text-lg leading-relaxed">
                Upload documents, ask questions, and get personalized legal guidance tailored to your needs.
              </p>
            </div>
            
            {recommendedAction && (
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 min-w-[240px]">
                <div className="text-center">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <recommendedAction.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-white mb-1">{recommendedAction.title}</h3>
                  <p className="text-blue-100 text-sm mb-4">{recommendedAction.description}</p>
                  <Link to={recommendedAction.url}>
                    <Button variant="secondary" size="sm" className="w-full bg-white text-blue-700 hover:bg-blue-50">
                      Get Started
                    </Button>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}