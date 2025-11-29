import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BarChart3, TrendingUp, AlertTriangle, Shield } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/Header";

interface CallAnalysis {
  id: string;
  created_at: string;
  agent_name: string | null;
  product_type: string | null;
  risk_score: number;
  risk_level: string;
  status: string;
}

const Dashboard = () => {
  const [analyses, setAnalyses] = useState<CallAnalysis[]>([]);
  const [filteredAnalyses, setFilteredAnalyses] = useState<CallAnalysis[]>([]);
  const [riskFilter, setRiskFilter] = useState<string>("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalyses();
  }, []);

  useEffect(() => {
    if (riskFilter === "all") {
      setFilteredAnalyses(analyses);
    } else {
      setFilteredAnalyses(analyses.filter(a => a.risk_level === riskFilter));
    }
  }, [riskFilter, analyses]);

  const fetchAnalyses = async () => {
    try {
      const { data, error } = await supabase
        .from("call_analyses")
        .select("id, created_at, agent_name, product_type, risk_score, risk_level, status")
        .order("created_at", { ascending: false })
        .limit(50);

      if (error) throw error;
      setAnalyses(data || []);
    } catch (error) {
      console.error("Error fetching analyses:", error);
    } finally {
      setLoading(false);
    }
  };

  const stats = {
    total: analyses.length,
    highRisk: analyses.filter(a => a.risk_level === "high").length,
    needsReview: analyses.filter(a => a.status === "needs_review").length,
    avgScore: analyses.length > 0 
      ? Math.round(analyses.reduce((sum, a) => sum + a.risk_score, 0) / analyses.length)
      : 0
  };

  const getRiskBadge = (level: string) => {
    switch (level) {
      case "low":
        return <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Low Risk</Badge>;
      case "medium":
        return <Badge className="bg-yellow-100 text-yellow-700 hover:bg-yellow-100">Medium Risk</Badge>;
      case "high":
        return <Badge className="bg-red-100 text-red-700 hover:bg-red-100">High Risk</Badge>;
      default:
        return <Badge>Unknown</Badge>;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "compliant":
        return <Badge className="bg-primary/10 text-primary hover:bg-primary/10">Compliant</Badge>;
      case "needs_review":
        return <Badge className="bg-warm-coral/10 text-warm-coral hover:bg-warm-coral/10">Needs Review</Badge>;
      case "analyzed":
        return <Badge variant="outline">Analyzed</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-6 py-24">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <h1 className="mb-4 text-foreground">Analytics Dashboard</h1>
            <p className="text-lg text-muted-foreground">
              Monitor call compliance and team performance
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="p-6 shadow-smooth">
              <div className="flex items-center justify-between mb-2">
                <span className="text-muted-foreground text-sm">Total Calls</span>
                <BarChart3 className="w-5 h-5 text-primary" />
              </div>
              <p className="text-3xl font-bold text-foreground">{stats.total}</p>
            </Card>

            <Card className="p-6 shadow-smooth">
              <div className="flex items-center justify-between mb-2">
                <span className="text-muted-foreground text-sm">High Risk Calls</span>
                <AlertTriangle className="w-5 h-5 text-warm-coral" />
              </div>
              <p className="text-3xl font-bold text-foreground">{stats.highRisk}</p>
            </Card>

            <Card className="p-6 shadow-smooth">
              <div className="flex items-center justify-between mb-2">
                <span className="text-muted-foreground text-sm">Needs Review</span>
                <Shield className="w-5 h-5 text-yellow-600" />
              </div>
              <p className="text-3xl font-bold text-foreground">{stats.needsReview}</p>
            </Card>

            <Card className="p-6 shadow-smooth">
              <div className="flex items-center justify-between mb-2">
                <span className="text-muted-foreground text-sm">Avg Risk Score</span>
                <TrendingUp className="w-5 h-5 text-primary" />
              </div>
              <p className="text-3xl font-bold text-foreground">{stats.avgScore}</p>
            </Card>
          </div>

          {/* Filters */}
          <Card className="p-6 shadow-smooth mb-6">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <label className="text-sm font-medium text-foreground">Filter by Risk Level:</label>
              <Select value={riskFilter} onValueChange={setRiskFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Levels</SelectItem>
                  <SelectItem value="low">Low Risk</SelectItem>
                  <SelectItem value="medium">Medium Risk</SelectItem>
                  <SelectItem value="high">High Risk</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </Card>

          {/* Calls Table */}
          <Card className="shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-secondary">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Date</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Agent</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Product</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Risk Score</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Risk Level</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {loading ? (
                    <tr>
                      <td colSpan={6} className="px-6 py-8 text-center text-muted-foreground">
                        Loading analyses...
                      </td>
                    </tr>
                  ) : filteredAnalyses.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-6 py-8 text-center text-muted-foreground">
                        No call analyses found. Try the demo page to analyze your first call!
                      </td>
                    </tr>
                  ) : (
                    filteredAnalyses.map((analysis) => (
                      <tr key={analysis.id} className="hover:bg-secondary/50 transition-smooth">
                        <td className="px-6 py-4 text-sm text-foreground">
                          {new Date(analysis.created_at).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 text-sm text-foreground">
                          {analysis.agent_name || "Demo Agent"}
                        </td>
                        <td className="px-6 py-4 text-sm text-foreground">
                          {analysis.product_type || "Credit Card"}
                        </td>
                        <td className="px-6 py-4 text-sm font-medium text-foreground">
                          {analysis.risk_score}
                        </td>
                        <td className="px-6 py-4">{getRiskBadge(analysis.risk_level)}</td>
                        <td className="px-6 py-4">{getStatusBadge(analysis.status)}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
