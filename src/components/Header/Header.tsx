import React from "react";
import { Menu } from "antd";
import styles from "./Header.module.less";

export interface HeaderProps {
  title: string;
  menuItems?: string[];
}

export const Header: React.FC<HeaderProps> = ({ title, menuItems = [] }) => {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>{title}</h1>
      {menuItems.length > 0 && (
        <Menu mode="horizontal" className={styles.menu}>
          {menuItems.map((item) => (
            <Menu.Item key={item}>{item}</Menu.Item>
          ))}
        </Menu>
      )}
    </header>
  );
};
