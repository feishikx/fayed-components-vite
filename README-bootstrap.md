# boostrap

初始化方案，基于：

- Vite5.x + React18 + TypeScript
- Ant Design v6
- Less（支持 module）
- Storybook v8.x（避免任何 peer 依赖冲突）⚠️ StorybookV10 有官方的核心插件 essential 缺失和引入后一堆兼容性问题，慎用！！⚠️
- 组件库名：fayed-components-vite

## 初始化

```
# ⚠️ 推荐 Vite 版本 5.x（最新 5.x 就行），保证和 Storybook v8.x 兼容。⚠️ 不要使用 Vite 6 或更高，否则 Storybook v8 报错。

npm create vite@5 fayed-components-vite -- --template react-ts
cd fayed-components-vite

npm install

npm install react react-dom antd@6 @ant-design/icons

# ⚠️ less-loader 不需要，Vite 内置 less 支持，直接通过 preprocessorOptions 配置即可。
npm install -D less


# vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  css: {
    modules: {
      localsConvention: 'camelCase', // .module.less 转 camelCase
    },
    preprocessorOptions: {
      less: {
        javascriptEnabled: true,
      },
    },
  },
});

# 在 src/main.tsx 引入 Antd 样式：
import 'antd/dist/reset.css'; // Antd v6 reset

# ⚠️不要使用 npx sb@8 init，会触发 eslint-plugin-storybook peer 依赖冲突。
npm install -D @storybook/react-vite@8 @storybook/addon-essentials@8 @storybook/builder-vite@8


# 手动配置 Storybook。创建.storybook/main.ts
import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-essentials'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  core: {
    builder: '@storybook/builder-vite',
  },
};

export default config;



# 手动配置 Storybook。创建 .storybook/preview.ts
import 'antd/dist/reset.css'; // Antd v6 reset
import '../src/index.css'; // 项目全局样式，可选


# package.json 脚本
"scripts": {
  "storybook": "storybook dev -p 6006",
  "build-storybook": "storybook build"
}
```

## 目录结构

fayed-components-vite/
├─ .storybook/
│ ├─ main.ts
│ └─ preview.ts
├─ src/
│ ├─ components/
│ │ ├─ Button/
│ │ │ ├─ Button.tsx
│ │ │ ├─ Button.module.less
│ │ │ └─ Button.stories.tsx
│ │ └─ ...
│ ├─ index.ts # 导出组件
│ └─ main.tsx
├─ vite.config.ts
├─ tsconfig.json
├─ package.json
└─ ...

```
# src/components/Button/Button.tsx

import React from 'react';
import { Button as AntdButton } from 'antd';
import styles from './Button.module.less';

export interface ButtonProps {
  label: string;
}

export const Button: React.FC<ButtonProps> = ({ label }) => {
  return <AntdButton className={styles.btn}>{label}</AntdButton>;
};


# src/components/Button/Button.module.less

.btn {
  background-color: #1890ff;
  color: #fff;
  border-radius: 4px;
}


# src/components/Button/Button.stories.tsx

import React from 'react';
import { Meta, StoryObj } from '@storybook/react';
import { Button, ButtonProps } from './Button';

const meta: Meta<ButtonProps> = {
  title: 'Components/Button',
  component: Button,
};
export default meta;

type Story = StoryObj<ButtonProps>;

export const Primary: Story = {
  args: { label: '点击我' },
};

```

## 启动

```
# 启动 Vite 本地开发，浏览器访问 http://localhost:5173/
npm run dev

# 启动 Storybook，浏览器访问 http://localhost:6006/?path=/story/components-button--primary
npm run storybook

```
