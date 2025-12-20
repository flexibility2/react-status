# react-status

## 状态改变引发的视图频繁更新，如何优化

1. 避免不必要的组件更新，React.memo, useMemo, useCallback

2. 拆分组件

3. ReactContext 优化

   - 避免将大量数据存储在 Context 中
   - 使用多个 Context
   - 使用 useMemo 优化 Context 值

4. 使用不可变数据结构

5. 批量更新

6. 优化 Redux

   - 使用 Reselect 等库创建选择器
   - 规范化状态结构
   - 使用中间件如 redux-thunk 或 redux-saga 处理异步操作
   - 确保 reducer 是纯函数，避免复杂的计算放在 reducer 中

7. 避免过深的组件嵌套

8. 使用合适的状态管理工具

9. 细粒颗度更新，

- 例如 Zustand useSelector api 细粒度订阅
- immer, 基于 proxy，实现细粒度

### useContext

建议所有的 Provider 都单独定义，形成子组件状态隔离

### redux

视图驱动 Action，然后 dispatcher 分发 Action 到 Store，Store 里具体的 Reducer 去更新状态 State，视图订阅 Store 变化，重新渲染视图。

#### 深入 redux 原理

- 单一状态树
- 状态是可读的
- 使用纯函数执行修改

store 是由 createStore 创建的，包含以下方法

- getState：获取当前状态
- dispatch：分发 Action
- subscribe：订阅状态变化
- replaceReducer：替换 Reducer

state 单一状态树（闭包实现？），通过 reducer 纯函数来更新 state，reducer 接受 action，根据 action 的 type
进行不同的操作。

另外需要订阅 store 的变化，store.subscribe(listener)，当 state 变化时（dispatch），调用 listener 函数，触发视图更新。

useSyncExternalStore 将 react 外部的状态变化，和 react 进行绑定，确保在并发模式下也能正确工作。
useSyncExternalStore 接受三个参数：subscribe, getState, getSnapshot

### Zustand

实现基于 hooks，核心是 create 函数，接受一个 setter 函数，返回一个自定义 hook useStore 用于状态管理
状态和动作都在这个 hook 里面定义

Zustand 的状态是全局对象管理的，每次状态变化时都会更新这个对象，并触发组件重新渲染。

### Jotai

基于原子状态管理，每个原子都是独立的状态单元，组件通过 useAtom hook 订阅原子状态变化，实现细粒度更新。

### Redux, Zustand, Jotai 对比

- Redux(redux-toolkit) 适合大型应用，结构清晰，但样板代码较多
- Zustand 适合中小型应用，API 简洁，易于上手
- Jotai 适合需要细粒度状态管理的应用，灵活但
