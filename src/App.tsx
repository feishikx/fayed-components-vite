import styles from "./App.module.less";

function App() {
  return (
    <div className={styles.app}>
      <h1>Fayed Components Vite</h1>
      <ul>
        <li>Vite5.x + React18 + TypeScript</li>
        <li>Ant Design v6</li>
        <li>Less（支持 module）</li>
        <li>Storybook v8.x</li>
      </ul>
    </div>
  );
}

export default App;
