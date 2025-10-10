import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Outlet } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
export function Layout() {
    return /*#__PURE__*/ _jsxs("div", {
        className: "min-h-screen flex flex-col",
        children: [
            /*#__PURE__*/ _jsx(Header, {}),
            /*#__PURE__*/ _jsx("main", {
                className: "flex-1",
                children: /*#__PURE__*/ _jsx(Outlet, {})
            }),
            /*#__PURE__*/ _jsx(Footer, {})
        ]
    });
}

//# sourceMappingURL=Layout.js.map