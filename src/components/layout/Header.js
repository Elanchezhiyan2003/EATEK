import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';
const navigation = [
    {
        name: 'Home',
        href: '/'
    },
    {
        name: 'About',
        href: '/about'
    },
    // { name: 'Products', href: '/products' },
    {
        name: 'Programs',
        href: '/programs'
    },
    {
        name: 'Services',
        href: '/services'
    },
    // { name: 'Community', href: '/community' },
    // { name: 'Insights', href: '/insights' },
    {
        name: 'Careers',
        href: '/careers'
    },
    {
        name: 'Contact',
        href: '/contact'
    }
];
export function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    return /*#__PURE__*/ _jsx("header", {
        className: "sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60",
        children: /*#__PURE__*/ _jsx("div", {
            className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
            children: /*#__PURE__*/ _jsxs("div", {
                className: "flex h-16 items-center justify-between",
                children: [
                    /*#__PURE__*/ _jsx("div", {
                        className: "flex items-center",
                        children: /*#__PURE__*/ _jsxs(Link, {
                            to: "/",
                            className: "flex items-center space-x-2",
                            children: [
                                /*#__PURE__*/ _jsx("div", {
                                    className: "h-8 w-8 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center"
                                }),
                                /*#__PURE__*/ _jsx("span", {
                                    className: "text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent",
                                    children: "EAtek"
                                })
                            ]
                        })
                    }),
                    /*#__PURE__*/ _jsx("nav", {
                        className: "hidden md:flex items-center space-x-8",
                        children: navigation.map((item)=>/*#__PURE__*/ _jsx(Link, {
                                to: item.href,
                                className: `text-sm font-medium transition-colors hover:text-primary ${location.pathname === item.href ? 'text-primary' : 'text-muted-foreground'}`,
                                children: item.name
                            }, item.name))
                    }),
                    /*#__PURE__*/ _jsx("div", {
                        className: "hidden md:flex items-center space-x-4",
                        children: /*#__PURE__*/ _jsx(Button, {
                            size: "sm",
                            className: "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700",
                            children: "Contact Us"
                        })
                    }),
                    /*#__PURE__*/ _jsxs(Sheet, {
                        open: isOpen,
                        onOpenChange: setIsOpen,
                        children: [
                            /*#__PURE__*/ _jsx(SheetTrigger, {
                                asChild: true,
                                className: "md:hidden",
                                children: /*#__PURE__*/ _jsxs(Button, {
                                    variant: "ghost",
                                    size: "sm",
                                    children: [
                                        /*#__PURE__*/ _jsx(Menu, {
                                            className: "h-5 w-5"
                                        }),
                                        /*#__PURE__*/ _jsx("span", {
                                            className: "sr-only",
                                            children: "Open menu"
                                        })
                                    ]
                                })
                            }),
                            /*#__PURE__*/ _jsx(SheetContent, {
                                side: "right",
                                className: "w-[300px] sm:w-[400px]",
                                children: /*#__PURE__*/ _jsxs("div", {
                                    className: "flex flex-col space-y-4 mt-8",
                                    children: [
                                        navigation.map((item)=>/*#__PURE__*/ _jsx(Link, {
                                                to: item.href,
                                                onClick: ()=>setIsOpen(false),
                                                className: `text-lg font-medium transition-colors hover:text-primary ${location.pathname === item.href ? 'text-primary' : 'text-muted-foreground'}`,
                                                children: item.name
                                            }, item.name)),
                                        /*#__PURE__*/ _jsxs("div", {
                                            className: "pt-4 space-y-2",
                                            children: [
                                                /*#__PURE__*/ _jsx(Button, {
                                                    variant: "outline",
                                                    className: "w-full",
                                                    children: "Get Started"
                                                }),
                                                /*#__PURE__*/ _jsx(Button, {
                                                    className: "w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700",
                                                    children: "Let's Build"
                                                })
                                            ]
                                        })
                                    ]
                                })
                            })
                        ]
                    })
                ]
            })
        })
    });
}

//# sourceMappingURL=Header.js.map