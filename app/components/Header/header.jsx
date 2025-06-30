"use client";

import logo from "@/../public/assests/logo.svg";
import { site } from "@/app/config/site";
import { DownOutlined } from "@ant-design/icons";
import {
  Badge,
  Button,
  Dropdown,
  Layout,
  message,
  Space,
  Typography,
} from "antd";
import { Notification as NotificationIcon } from "iconsax-react";
import Cookies from "js-cookie";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import AnnouncementNotifications from "./Annoucements";

const { Header: AntHeader } = Layout;
const { Title } = Typography;

const Header = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [selected, setSelected] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <AntHeader className="px-[5rem] sticky top-0 z-10 bg-black flex items-center justify-between">
      <div className="flex items-center gap-10">
        <div className="flex items-center gap-2">
          <Image src={logo} alt="Vitepe" className="h-8 w-auto" />
          <span className="text-white text-lg font-semibold">Vitepe</span>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-4">
        <Badge count={0} size="small">
          <Button
            type="text"
            icon={<NotificationIcon variant="Bold" color="#fff" />}
            onClick={() => setVisible(true)}
          />
          <AnnouncementNotifications
            visible={visible}
            setVisible={setVisible}
          />
        </Badge>

        {/* Main Dropdown */}

        <Dropdown menu={userMenu} trigger={["click"]}>
          <Button type="text" className="text-black bg-white hover:!bg-white">
            <Space>
              Main
              <DownOutlined />
            </Space>
          </Button>
        </Dropdown>
      </div>
    </AntHeader>
  );
};

export default Header;
