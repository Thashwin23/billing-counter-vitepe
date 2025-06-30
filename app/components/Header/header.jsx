"use client";

import { DownOutlined } from "@ant-design/icons";
import { Badge, Button, Dropdown, Layout, Space, Typography } from "antd";
import { Notification } from "iconsax-react";
import { useState } from "react";

const { Header: AntHeader } = Layout;
const { Title } = Typography;

const Header = () => {
  const [visible, setVisible] = useState(false);

  return (
    <AntHeader className="px-[5rem] sticky top-0 z-10 bg-black flex items-center justify-between">
      <div className="flex items-center gap-10">
        <div className="flex items-center gap-2">
          <img src="/logo.svg" alt="Vitepe" className="h-8 w-auto" />
          <span className="text-white text-lg font-semibold">Vitepe</span>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-4">
        <Badge count={0} size="small">
          <Button
            type="text"
            icon={<Notification variant="Bold" color="#fff" />}
            onClick={() => setVisible(true)}
          />
          {/* <AnnouncementNotifications
            visible={visible}
            setVisible={setVisible}
          /> */}
        </Badge>

        {/* Main Dropdown */}

        <Dropdown trigger={["click"]}>
          <Button type="text" className="text-black bg-white hover:!bg-white">
            <Space>
              CashCounter-1
              <DownOutlined />
            </Space>
          </Button>
        </Dropdown>
      </div>
    </AntHeader>
  );
};

export default Header;
