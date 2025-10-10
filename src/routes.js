import { jsx as _jsx } from "react/jsx-runtime";
import { createBrowserRouter } from "react-router-dom";
import { Layout } from "./components/layout/Layout";
import Index from "./pages/index";
import About from "./pages/About";
import Products from "./pages/Products";
import Programs from "./pages/Programs";
import Services from "./pages/Services";
import Community from "./pages/Community";
import Insights from "./pages/Insights";
import Careers from "./pages/Careers";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
const routes = [
    {
        path: "/",
        element: /*#__PURE__*/ _jsx(Layout, {}),
        children: [
            {
                index: true,
                element: /*#__PURE__*/ _jsx(Index, {})
            },
            {
                path: "about",
                element: /*#__PURE__*/ _jsx(About, {})
            },
            {
                path: "products",
                element: /*#__PURE__*/ _jsx(Products, {})
            },
            {
                path: "programs",
                element: /*#__PURE__*/ _jsx(Programs, {})
            },
            {
                path: "services",
                element: /*#__PURE__*/ _jsx(Services, {})
            },
            {
                path: "community",
                element: /*#__PURE__*/ _jsx(Community, {})
            },
            {
                path: "insights",
                element: /*#__PURE__*/ _jsx(Insights, {})
            },
            {
                path: "careers",
                element: /*#__PURE__*/ _jsx(Careers, {})
            },
            {
                path: "contact",
                element: /*#__PURE__*/ _jsx(Contact, {})
            },
            {
                path: "*",
                element: /*#__PURE__*/ _jsx(NotFound, {})
            }
        ]
    }
];
export const router = createBrowserRouter(routes);

//# sourceMappingURL=routes.js.map