import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert } from "@/entities/all";
import { Bell, X, Calendar, AlertTriangle, BookOpen, Clock } from "lucide-react";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";

export default function AlertsPanel({ alerts, onAlertUpdate }) {
  const handleDismissAlert = async (alertId) => {
    try {
      await Alert.update(alertId, { is_dismissed: true });
      onAlertUpdate();
    } catch (error) {
      console.error("Error dismissing alert:", error);
    }
  };

  const getAlertIcon = (type) => {
    switch (type) {
      case 'deadline': return <Calendar className="w-4 h-4" />;
      case 'renewal': return <Clock className="w-4 h-4" />;
      case 'risk_warning': return <AlertTriangle className="w-4 h-4" />;
      case 'educational': return <BookOpen className="w-4 h-4" />;
      default: return <Bell className="w-4 h-4" />;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent': return "bg-red-100 text-red-800 border-red-200";
      case 'high': return "bg-orange-100 text-orange-800 border-orange-200";
      case 'medium': return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case 'low': return "bg-blue-100 text-blue-800 border-blue-200";
      default: return "bg-gray-100 text-gray-600 border-gray-200";
    }
  };

  return (
    <Card className="bg-white/80 backdrop-blur-sm border-slate-200/60">
      <CardHeader className="border-b border-slate-200/60">
        <CardTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <Bell className="w-5 h-5" />
          Active Alerts
          {alerts.length > 0 && (
            <Badge variant="secondary" className="ml-2">
              {alerts.length}
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      
      <CardContent className="p-0">
        {alerts.length > 0 ? (
          <div className="max-h-96 overflow-y-auto">
            <AnimatePresence>
              {alerts.map((alert, index) => (
                <motion.div
                  key={alert.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: index * 0.05 }}
                  className="p-4 border-b border-slate-100 last:border-b-0 hover:bg-slate-50/50 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="p-2 bg-slate-100 rounded-lg">
                        {getAlertIcon(alert.alert_type)}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-slate-900 mb-1">
                          {alert.title}
                        </h4>
                        <p className="text-sm text-slate-600 leading-relaxed mb-2">
                          {alert.message}
                        </p>
                        <div className="flex items-center gap-2">
                          <Badge className={`${getPriorityColor(alert.priority)} border text-xs`}>
                            {alert.priority}
                          </Badge>
                          {alert.due_date && (
                            <span className="text-xs text-slate-500">
                              Due: {format(new Date(alert.due_date), 'MMM d')}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDismissAlert(alert.id)}
                      className="text-slate-400 hover:text-slate-600 p-1"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="p-8 text-center">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-3">
              <Bell className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="font-semibold text-slate-900 mb-1">All caught up!</h3>
            <p className="text-sm text-slate-500">No active alerts at the moment</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}