import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PlusCircle, TrendingUp, TrendingDown, AlertCircle, Wallet, Target, Calendar } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import Header from "@/components/Header";

interface Transaction {
  id: string;
  amount: number;
  type: "income" | "expense";
  category: string;
  description: string;
  transaction_date: string;
}

interface SavingsGoal {
  id: string;
  target_amount: number;
  current_amount: number;
  purpose: string;
  deadline: string | null;
}

interface RecurringExpense {
  id: string;
  amount: number;
  category: string;
  description: string;
  due_date: number;
  frequency: string;
}

const FinanceTracker = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [savingsGoals, setSavingsGoals] = useState<SavingsGoal[]>([]);
  const [recurringExpenses, setRecurringExpenses] = useState<RecurringExpense[]>([]);
  const [prediction, setPrediction] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [crisisMode, setCrisisMode] = useState(false);
  const [daysRemaining, setDaysRemaining] = useState(0);
  const { toast } = useToast();

  // Form states
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<"income" | "expense">("expense");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    checkCrisisMode();
  }, [transactions, recurringExpenses]);

  const checkCrisisMode = () => {
    const totalIncome = transactions
      .filter((t) => t.type === "income")
      .reduce((sum, t) => sum + Number(t.amount), 0);

    const totalExpense = transactions
      .filter((t) => t.type === "expense")
      .reduce((sum, t) => sum + Number(t.amount), 0);

    const balance = totalIncome - totalExpense;

    // Calculate upcoming expenses (next 30 days)
    const upcomingExpenses = recurringExpenses.reduce((sum, exp) => sum + Number(exp.amount), 0);

    // Activate crisis mode if balance is low or expenses exceed available funds
    const avgDailyExpense = totalExpense / Math.max(transactions.filter(t => t.type === "expense").length, 1);
    const daysLeft = avgDailyExpense > 0 ? Math.floor(balance / avgDailyExpense) : 0;

    if (balance < upcomingExpenses || daysLeft < 7) {
      setCrisisMode(true);
      setDaysRemaining(daysLeft);
      if (!crisisMode) {
        toast({
          title: "⚠️ Crisis Mode Activated",
          description: `Your funds are running low. You have approximately ${daysLeft} days of spending left.`,
          variant: "destructive",
        });
      }
    } else {
      setCrisisMode(false);
    }
  };

  const fetchData = async () => {
    const currentUser = localStorage.getItem("currentUser");
    if (!currentUser) {
      toast({
        title: "Authentication Required",
        description: "Please log in to track your finances",
        variant: "destructive",
      });
      return;
    }

    const user = JSON.parse(currentUser);

    // Fetch transactions
    const { data: transData } = await supabase
      .from("transactions")
      .select("*")
      .eq("user_id", user.id)
      .order("transaction_date", { ascending: false })
      .limit(50);

    if (transData) setTransactions(transData as Transaction[]);

    // Fetch savings goals
    const { data: savingsData } = await supabase
      .from("savings_goals")
      .select("*")
      .eq("user_id", user.id);

    if (savingsData) setSavingsGoals(savingsData);

    // Fetch recurring expenses
    const { data: recurringData } = await supabase
      .from("recurring_expenses")
      .select("*")
      .eq("user_id", user.id);

    if (recurringData) setRecurringExpenses(recurringData);
  };

  const addTransaction = async () => {
    if (!amount || !category) {
      toast({
        title: "Missing Information",
        description: "Please fill in amount and category",
        variant: "destructive",
      });
      return;
    }

    const currentUser = localStorage.getItem("currentUser");
    if (!currentUser) {
      toast({
        title: "Authentication Required",
        description: "Please log in first",
        variant: "destructive",
      });
      return;
    }

    const user = JSON.parse(currentUser);

    const { error } = await supabase.from("transactions").insert({
      user_id: user.id,
      amount: parseFloat(amount),
      type,
      category,
      description: description || null,
    });

    if (error) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
      return;
    }

    toast({ title: "Success", description: "Transaction added" });
    setAmount("");
    setCategory("");
    setDescription("");
    fetchData();
  };

  const getPrediction = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke("predict-cashflow", {
        body: {
          transactions,
          recurringExpenses,
          savingsGoals,
        },
      });

      if (error) throw error;
      setPrediction(data.prediction);
    } catch (error: any) {
      toast({
        title: "Prediction Failed",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const balance = totalIncome - totalExpense;

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Header />
      <div className="container mx-auto px-6 py-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="mb-4 text-foreground">Personal Finance Tracker</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Track your daily earnings & expenses, get AI predictions for cash shortages, and build your micro-saving buffer
            </p>
          </div>

          {/* Summary Cards */}
          {balance > 0 && (
            <Card className="p-6 mb-6 bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-300 shadow-lg">
              <div className="flex items-start gap-4">
                <Wallet className="w-8 h-8 text-green-600 flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-green-700 mb-2">✨ Financial Health Monitor</h2>
                  <p className="text-green-600 mb-4">
                    Great work! You have <span className="font-bold text-2xl">₹{balance.toFixed(2)}</span> available. {daysRemaining > 0 && `This can cover approximately ${daysRemaining} days at your current spending rate.`}
                  </p>
                  <div className="space-y-2 bg-white/70 p-4 rounded-lg">
                    <h3 className="font-semibold text-green-700">💡 Smart Financial Tips:</h3>
                    <ul className="space-y-1 text-sm text-green-600">
                      <li>• Keep building your emergency buffer with micro-savings</li>
                      <li>• Review your expenses regularly to maintain healthy cash flow</li>
                      <li>• Set savings goals to stay motivated and track progress</li>
                      <li>• Track recurring expenses to better predict future needs</li>
                    </ul>
                    <div className="mt-3 pt-3 border-t border-green-200">
                      <p className="text-xs text-green-500 font-medium">🎯 Goal: Try to save 10-15% of your income each month</p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="p-6 bg-gradient-to-br from-green-50 to-background border-green-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Income</p>
                  <p className="text-2xl font-bold text-green-600">₹{totalIncome.toFixed(2)}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-600" />
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-red-50 to-background border-red-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Expenses</p>
                  <p className="text-2xl font-bold text-red-600">₹{totalExpense.toFixed(2)}</p>
                </div>
                <TrendingDown className="w-8 h-8 text-red-600" />
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-trust-blue-lighter to-background border-trust-blue">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Current Balance</p>
                  <p className={`text-2xl font-bold ${balance >= 0 ? "text-trust-blue" : "text-red-600"}`}>
                    ₹{balance.toFixed(2)}
                  </p>
                </div>
                <Wallet className="w-8 h-8 text-trust-blue" />
              </div>
            </Card>
          </div>

          <Tabs defaultValue="transactions" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="transactions">Transactions</TabsTrigger>
              <TabsTrigger value="savings">Savings Goals</TabsTrigger>
              <TabsTrigger value="recurring">Recurring</TabsTrigger>
              <TabsTrigger value="predictions">AI Predictions</TabsTrigger>
            </TabsList>

            <TabsContent value="transactions">
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4">Add Transaction</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
                  <Input
                    type="number"
                    placeholder="Amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                  <Select value={type} onValueChange={(v) => setType(v as "income" | "expense")}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="income">Income</SelectItem>
                      <SelectItem value="expense">Expense</SelectItem>
                    </SelectContent>
                  </Select>
                  <Input
                    placeholder="Category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  />
                  <Input
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                  <Button onClick={addTransaction} className="w-full">
                    <PlusCircle className="w-4 h-4 mr-2" />
                    Add
                  </Button>
                </div>

                <div className="space-y-3">
                  <h3 className="text-lg font-semibold">Recent Transactions</h3>
                  {transactions.map((t) => (
                    <div
                      key={t.id}
                      className="flex items-center justify-between p-4 bg-background/50 rounded-lg border"
                    >
                      <div className="flex items-center gap-3">
                        {t.type === "income" ? (
                          <TrendingUp className="w-5 h-5 text-green-600" />
                        ) : (
                          <TrendingDown className="w-5 h-5 text-red-600" />
                        )}
                        <div>
                          <p className="font-medium">{t.category}</p>
                          <p className="text-sm text-muted-foreground">{t.description}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`font-bold ${t.type === "income" ? "text-green-600" : "text-red-600"}`}>
                          {t.type === "income" ? "+" : "-"}₹{t.amount}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(t.transaction_date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="savings">
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  Savings Goals
                </h2>
                {savingsGoals.length === 0 ? (
                  <p className="text-muted-foreground">No savings goals yet. Create one to start building your buffer!</p>
                ) : (
                  <div className="space-y-4">
                    {savingsGoals.map((goal) => (
                      <div key={goal.id} className="p-4 bg-background/50 rounded-lg border">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <p className="font-semibold">{goal.purpose}</p>
                            {goal.deadline && (
                              <p className="text-sm text-muted-foreground flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                {new Date(goal.deadline).toLocaleDateString()}
                              </p>
                            )}
                          </div>
                          <Badge variant="outline">
                            ₹{goal.current_amount} / ₹{goal.target_amount}
                          </Badge>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div
                            className="bg-primary h-2 rounded-full transition-all"
                            style={{ width: `${(goal.current_amount / goal.target_amount) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            </TabsContent>

            <TabsContent value="recurring">
              <Card className="p-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Recurring Expenses
                </h2>
                {recurringExpenses.length === 0 ? (
                  <p className="text-muted-foreground">No recurring expenses tracked yet.</p>
                ) : (
                  <div className="space-y-3">
                    {recurringExpenses.map((exp) => (
                      <div key={exp.id} className="flex items-center justify-between p-4 bg-background/50 rounded-lg border">
                        <div>
                          <p className="font-semibold">{exp.category}</p>
                          <p className="text-sm text-muted-foreground">{exp.description}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Due: Day {exp.due_date} ({exp.frequency})
                          </p>
                        </div>
                        <p className="text-lg font-bold text-red-600">₹{exp.amount}</p>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            </TabsContent>

            <TabsContent value="predictions">
              <Card className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-primary" />
                    AI Cash Flow Predictions
                  </h2>
                  <Button onClick={getPrediction} disabled={loading}>
                    {loading ? "Analyzing..." : "Get Prediction"}
                  </Button>
                </div>

                {prediction ? (
                  <div className="prose max-w-none">
                    <div className="bg-primary/5 p-6 rounded-lg border border-primary/20">
                      <pre className="whitespace-pre-wrap font-sans text-foreground">{prediction}</pre>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12 text-muted-foreground">
                    <AlertCircle className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>Click "Get Prediction" to analyze your cash flow and get personalized recommendations</p>
                  </div>
                )}
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default FinanceTracker;