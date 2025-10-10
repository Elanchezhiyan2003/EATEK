import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import * as React from 'react';
import { memo } from 'react';
import { useRouteError, isRouteErrorResponse } from 'react-router-dom';
import { AlertCircle, RefreshCw, Copy, Check } from 'lucide-react';
const RootBoundary = ()=>{
    const error = useRouteError();
    const [copied, setCopied] = React.useState(false);
    let errorMessage = "An unexpected error occurred";
    if (isRouteErrorResponse(error)) {
        errorMessage = error.statusText || error.data?.message;
    } else if (error instanceof Error) {
        errorMessage = error.message;
    }
    const copyError = async ()=>{
        const errorText = error instanceof Error ? `Error: ${error.message}\n\nStack Trace:\n${error.stack}` : errorMessage;
        await navigator.clipboard.writeText(errorText);
        setCopied(true);
        setTimeout(()=>setCopied(false), 2000);
    };
    return /*#__PURE__*/ _jsx("div", {
        className: "fixed inset-0 flex items-center justify-center p-4",
        children: /*#__PURE__*/ _jsx("div", {
            className: "max-w-[32rem] p-6 border rounded-lg shadow-md bg-white",
            children: /*#__PURE__*/ _jsxs("div", {
                className: "flex flex-col gap-4 items-center",
                children: [
                    /*#__PURE__*/ _jsxs("div", {
                        className: "flex gap-2 items-center",
                        children: [
                            /*#__PURE__*/ _jsx(AlertCircle, {}),
                            /*#__PURE__*/ _jsx("h2", {
                                className: "text-xl font-semibold",
                                children: "Error Detected"
                            })
                        ]
                    }),
                    /*#__PURE__*/ _jsx("p", {
                        className: "text-gray-600 text-sm",
                        children: "Try to copy and send it to the AI to fix it."
                    }),
                    /*#__PURE__*/ _jsx("p", {
                        className: "text-gray-600 text-xs",
                        children: errorMessage
                    }),
                    error instanceof Error && /*#__PURE__*/ _jsxs("div", {
                        className: "w-full relative border rounded p-4",
                        children: [
                            /*#__PURE__*/ _jsx("button", {
                                className: "absolute right-2 top-2 p-1 hover:bg-gray-100 rounded",
                                onClick: copyError,
                                children: copied ? /*#__PURE__*/ _jsx(Check, {
                                    width: "16",
                                    height: "16"
                                }) : /*#__PURE__*/ _jsx(Copy, {
                                    width: "16",
                                    height: "16"
                                })
                            }),
                            /*#__PURE__*/ _jsx("pre", {
                                className: "text-xs text-gray-600 max-h-[50vh] overflow-auto whitespace-pre-wrap break-words",
                                children: error.stack
                            })
                        ]
                    }),
                    /*#__PURE__*/ _jsxs("button", {
                        className: "flex items-center gap-2 px-4 py-2 border rounded hover:bg-gray-100",
                        onClick: ()=>window.location.reload(),
                        children: [
                            /*#__PURE__*/ _jsx(RefreshCw, {
                                width: "16",
                                height: "16"
                            }),
                            "Reload"
                        ]
                    })
                ]
            })
        })
    });
};
export default /*#__PURE__*/ memo(RootBoundary);

//# sourceMappingURL=RootBoundary.js.map