import React from "react";
import { Button as AntdButton } from "antd";
import styles from "./Button.module.less";

export interface ButtonProps {
  label: string;
}

export const Button: React.FC<ButtonProps> = ({ label }) => {
  return <AntdButton className={styles.btn}>{label}</AntdButton>;
};
