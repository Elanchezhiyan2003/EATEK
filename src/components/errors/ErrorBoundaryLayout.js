import { jsx as _jsx } from "react/jsx-runtime";
import { memo } from 'react';
import { ErrorBoundary } from 'react-error-boundary';
import { Outlet } from 'react-router';
import RootBoundary from './RootBoundary';
const ErrorBoundaryLayout = ()=>{
    return /*#__PURE__*/ _jsx(ErrorBoundary, {
        FallbackComponent: RootBoundary,
        children: /*#__PURE__*/ _jsx(Outlet, {})
    });
};
export default /*#__PURE__*/ memo(ErrorBoundaryLayout);

//# sourceMappingURL=ErrorBoundaryLayout.js.map