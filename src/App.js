import { jsx as _jsx } from "react/jsx-runtime";
import { RouterProvider } from "react-router-dom";
import "./index.css";
import { router } from "./routes";
const App = ()=>{
    return /*#__PURE__*/ _jsx("div", {
        className: "min-h-screen",
        children: /*#__PURE__*/ _jsx(RouterProvider, {
            router: router
        })
    });
};
export default App;

//# sourceMappingURL=App.js.map