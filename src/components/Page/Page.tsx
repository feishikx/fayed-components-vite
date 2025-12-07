import React from "react";
import { Header } from "../Header/Header";
import styles from "./Page.module.less";

export interface PageProps {
  title: string;
  content: React.ReactNode;
  menuItems?: string[];
}

export const Page: React.FC<PageProps> = ({ title, content, menuItems }) => {
  return (
    <div className={styles.page}>
      <Header title={title} menuItems={menuItems} />
      <main className={styles.content}>{content}</main>
    </div>
  );
};
