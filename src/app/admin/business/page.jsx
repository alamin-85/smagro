
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Calculator,
  ShoppingCart,
  Package,
  Wallet,
  TrendingUp,
  ArrowUpRight,
  Plus,
  BarChart3,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

const summaryCards = [
  {
    title: "আজকের বিক্রি",
    subtitle: "Today's Sales",
    type: "sale",
    icon: ShoppingCart,
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    title: "আজকের ক্রয়",
    subtitle: "Today's Purchase",
    type: "purchase",
    icon: Package,
    color: "bg-blue-100 text-blue-700",
  },
  {
    title: "মোট খরচ",
    subtitle: "Total Expenses",
    type: "expense",
    icon: Wallet,
    color: "bg-orange-100 text-orange-700",
  },
  {
    title: "মোট হিসাব",
    subtitle: "Total Transactions",
    type: "total",
    icon: TrendingUp,
    color: "bg-purple-100 text-purple-700",
  },
];

const modules = [
  {
    title: "বিক্রির হিসাব",
    subtitle: "Sales Management",
    description: "নতুন বিক্রি এবং কাস্টমারের হিসাব রাখুন।",
    icon: ShoppingCart,
    href: "/admin/business/sales",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    title: "ক্রয়ের হিসাব",
    subtitle: "Purchase Management",
    description: "সাপ্লায়ারের কাছ থেকে পণ্য ক্রয় ও খরচ লিখুন।",
    icon: Package,
    href: "/admin/business/purchase",
    color: "bg-blue-100 text-blue-700",
  },
  {
    title: "স্টক ম্যানেজমেন্ট",
    subtitle: "Inventory Management",
    description: "পণ্যের পরিমাণ এবং বর্তমান স্টক দেখুন।",
    icon: BarChart3,
    href: "/admin/business/stock",
    color: "bg-purple-100 text-purple-700",
  },
  {
    title: "বাকি হিসাব",
    subtitle: "Due Management",
    description: "কাস্টমারের পাওনা এবং সাপ্লায়ারের দেনা রাখুন।",
    icon: Wallet,
    href: "/admin/business/due",
    color: "bg-orange-100 text-orange-700",
  },
  {
    title: "মোট ব্যবসার হিসাব",
    subtitle: "Business Accounts",
    description: "বিক্রি, ক্রয়, খরচ এবং লাভের হিসাব দেখুন।",
    icon: Calculator,
    href: "/admin/business/accounts",
    color: "bg-indigo-100 text-indigo-700",
  },
];

export default function BusinessDashboard() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadBusinessData = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/api/business`, {
        method: "GET",
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Business Data Load Failed");
      }

      setTransactions(data.transactions || []);
    } catch (err) {
      setError(err.message || "হিসাব লোড করা যায়নি");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBusinessData();
  }, []);

  const today = new Date().toDateString();

  const todayTransactions = transactions.filter(
    (item) => new Date(item.createdAt).toDateString() === today
  );

  const todaySales = todayTransactions
    .filter((item) => item.type === "sale")
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);

  const todayPurchase = todayTransactions
    .filter((item) => item.type === "purchase")
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);

  const totalExpenses = transactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-BD", {
      style: "currency",
      currency: "BDT",
      maximumFractionDigits: 2,
    }).format(amount);

  const getCardAmount = (type) => {
    if (type === "sale") return todaySales;
    if (type === "purchase") return todayPurchase;
    if (type === "expense") return totalExpenses;
    if (type === "total") return transactions.length;
    return 0;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-8">

        {/* Header */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <div className="rounded-xl bg-emerald-600 p-2 text-white">
                <Calculator size={22} />
              </div>

              <span className="text-sm font-semibold uppercase tracking-wider text-emerald-700">
                SMAGRO Business Management
              </span>
            </div>

            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              ব্যবসার হিসাব
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              বিক্রি, ক্রয়, স্টক, বাকি ও ব্যবসার হিসাব এক জায়গায়।
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={loadBusinessData}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 disabled:opacity-50"
            >
              <RefreshCw size={17} className={loading ? "animate-spin" : ""} />
              Refresh
            </button>

            <Link
              href="/admin/business/sales"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
            >
              <Plus size={18} />
              নতুন বিক্রি
            </Link>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-red-700">
            <AlertCircle size={20} className="mt-0.5 shrink-0" />

            <div>
              <p className="font-semibold">Business Data Load Failed</p>
              <p className="mt-1 text-sm">{error}</p>
            </div>
          </div>
        )}

        {/* Summary Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {summaryCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.type}
                className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">
                      {card.title}
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      {card.subtitle}
                    </p>
                  </div>

                  <div className={`rounded-xl p-3 ${card.color}`}>
                    <Icon size={22} />
                  </div>
                </div>

                <h2 className="mt-5 text-2xl font-bold text-gray-900">
                  {loading
                    ? "Loading..."
                    : card.type === "total"
                    ? getCardAmount(card.type)
                    : formatCurrency(getCardAmount(card.type))}
                </h2>

                <p className="mt-2 text-xs text-gray-500">
                  {card.type === "sale"
                    ? "আজকের মোট বিক্রি"
                    : card.type === "purchase"
                    ? "আজকের মোট ক্রয়"
                    : card.type === "expense"
                    ? "সকল Entry-এর মোট খরচ"
                    : "মোট Transaction"}
                </p>
              </div>
            );
          })}
        </div>

        {/* Modules */}
        <div>
          <div className="mb-5">
            <h2 className="text-xl font-bold text-gray-900">
              হিসাবের বিভাগসমূহ
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              প্রয়োজনীয় বিভাগ নির্বাচন করে ব্যবসা পরিচালনা করুন।
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {modules.map((module) => {
              const Icon = module.icon;

              return (
                <Link
                  key={module.title}
                  href={module.href}
                  className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg"
                >
                  <div className="flex items-start justify-between">
                    <div className={`rounded-2xl p-4 ${module.color}`}>
                      <Icon size={25} />
                    </div>

                    <ArrowUpRight
                      size={20}
                      className="text-gray-400 transition group-hover:text-emerald-600"
                    />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-gray-900">
                    {module.title}
                  </h3>

                  <p className="mt-1 text-xs font-medium uppercase tracking-wide text-emerald-600">
                    {module.subtitle}
                  </p>

                  <p className="mt-3 text-sm leading-6 text-gray-500">
                    {module.description}
                  </p>

                  <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-emerald-700">
                    হিসাব খুলুন
                    <ArrowUpRight size={16} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <div className="flex flex-col gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                সাম্প্রতিক হিসাব
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Latest Business Transactions
              </p>
            </div>

            <span className="rounded-lg bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700">
              {transactions.length} Entries
            </span>
          </div>

          {loading ? (
            <div className="p-10 text-center text-gray-500">
              হিসাব লোড হচ্ছে...
            </div>
          ) : transactions.length === 0 ? (
            <div className="p-10 text-center">
              <Calculator size={35} className="mx-auto text-gray-300" />

              <p className="mt-3 font-semibold text-gray-700">
                এখনো কোনো হিসাব যোগ করা হয়নি
              </p>

              <p className="mt-1 text-sm text-gray-500">
                নতুন বিক্রি বা ক্রয়ের হিসাব যোগ করলে এখানে দেখা যাবে।
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left text-sm">
                <thead className="bg-gray-50 text-gray-500">
                  <tr>
                    <th className="px-5 py-4 font-semibold">Transaction</th>
                    <th className="px-5 py-4 font-semibold">Type</th>
                    <th className="px-5 py-4 font-semibold">Payment</th>
                    <th className="px-5 py-4 font-semibold">Date</th>
                    <th className="px-5 py-4 text-right font-semibold">Amount</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {transactions.slice(0, 10).map((item) => (
                    <tr key={item._id} className="hover:bg-gray-50">
                      <td className="px-5 py-4 font-medium text-gray-900">
                        {item.title}
                      </td>

                      <td className="px-5 py-4">
                        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
                          {item.type}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {item.paymentMethod || "Cash"}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {new Date(item.createdAt).toLocaleDateString("en-BD")}
                      </td>

                      <td className="px-5 py-4 text-right font-bold text-gray-900">
                        {formatCurrency(Number(item.amount || 0))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
