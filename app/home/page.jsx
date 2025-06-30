// components/DashboardLayout.jsx
import React from "react";
import TransactionTablePanel from "../components/DashBoard/home/restaurantHomePage";
import CustomerInteractionPanel from "../components/DashBoard/home/customerBilling";
import CounterStatusCard from "../components/DashBoard/header";

export default async function DashboardLayout() {
  return (
    <>
      <div className="bg-white">
        {/* Header */}
        <CounterStatusCard />

        {/* Grid layout for main content */}
        <div className="grid grid-cols-12 min-h-screen bg-[#F9F9F9]  pl-[5rem] gap-1 relative">
          {/* Left Panel: Transaction Table */}
          <div className=" col-span-9 max-w-full overflow-x-auto pr-4 mt-4">
            <TransactionTablePanel />
          </div>

          {/* Right Panel: Customer Interaction */}
          <div className=" col-span-3  bg-white ">
            <CustomerInteractionPanel />
          </div>
        </div>
      </div>
    </>
  );
}
