import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
export default function NotFound() {
    return /*#__PURE__*/ _jsxs("div", {
        className: "flex min-h-screen flex-col items-center justify-center",
        children: [
            /*#__PURE__*/ _jsx("h1", {
                className: "text-4xl font-bold",
                children: "404"
            }),
            /*#__PURE__*/ _jsx("p", {
                className: "mt-4 text-lg",
                children: "Oops! Page not found"
            }),
            /*#__PURE__*/ _jsx(Link, {
                to: "/",
                className: "mt-6 rounded-md bg-blue-500 px-4 py-2 text-white hover:bg-blue-600",
                children: "Go back home"
            })
        ]
    });
}

//# sourceMappingURL=NotFound.js.map