import { NextResponse } from "next/server";

const financialTips = [
  "You've spent 40% of your Dining budget this week. Consider cooking at home to stay on track! 🍳",
  "Great news! Your savings rate increased by 12% compared to last month. Keep it up! 🎉",
  "Your subscription costs total $89/month. Review if all services are still needed. 💡",
  "You're on track to save $2,400 this quarter at your current rate. Consider investing the surplus! 📈",
  "Transport expenses are 25% higher than average. Try carpooling or public transit to save. 🚌",
  "Your emergency fund is at 78% of the recommended 6-month target. You're almost there! 🎯",
  "Consider setting up automatic transfers to your savings account for consistent growth. 🏦",
  "You saved $340 on groceries this month by using coupons and buying in bulk. Smart shopping! 🛒",
  "Your debt-to-income ratio has improved by 5% this quarter. Keep reducing those balances! 💪",
  "Consider diversifying your investment portfolio. Tech stocks make up 68% of your holdings. ⚖️",
];

export async function POST() {
  // Simulate AI processing delay
  await new Promise((resolve) => setTimeout(resolve, 800));

  const randomTip = financialTips[Math.floor(Math.random() * financialTips.length)];

  return NextResponse.json({
    message: randomTip,
    timestamp: new Date().toISOString(),
  });
}
