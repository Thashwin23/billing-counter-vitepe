// components/TransactionTablePanel.jsx
"use client";
import { Table, Typography } from "antd";

import dayjs from "dayjs";
import OngoingOffers from "./ongoingOffers";

const { Title, Text } = Typography;

const TransactionTablePanel = ({ data }) => {
  const columns = [
    { title: "Name", dataIndex: "userName" },
    {
      title: "Date & time",
      dataIndex: "dateTime", // your raw datetime field name
      key: "dateTime",
      render: (value) => {
        if (!value) return "-";
        const dateObj = dayjs(value);
        return dateObj.format("MMM D, YYYY h:mm A");
      },
    },

    { title: "Total", dataIndex: "total" },
    { title: "Discount", dataIndex: "discount" },
    { title: "Paid", dataIndex: "paidAmount" },
    { title: "Offer applied", dataIndex: "offerApplied" },
  ];

  const counters = ["All counters", "Counter 1", "Counter 2", "Counter 3"];

  return (
    <div className="space-y-4 mt-[2rem]">
      <OngoingOffers data={data?.ongoingOffers} />

      <div className="flex items-center justify-between ">
        <p className="text-[#858585] font-medium tracking-wide uppercase text-[14px] mt-[2rem]">
          Recent Transactions
        </p>
      </div>
      <Table
        columns={columns}
        dataSource={data?.recentTransactions}
        bordered={false}
        pagination={10}
        rowKey="name"
        className="bg-white"
      />
    </div>
  );
};

export default TransactionTablePanel;
