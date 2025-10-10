import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';
export function CTABanner() {
    return /*#__PURE__*/ _jsxs("section", {
        className: "relative overflow-hidden bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800",
        children: [
            /*#__PURE__*/ _jsx("div", {
                className: "absolute inset-0 bg-black/20"
            }),
            /*#__PURE__*/ _jsxs("div", {
                className: "absolute inset-0 overflow-hidden",
                children: [
                    /*#__PURE__*/ _jsx("div", {
                        className: "absolute -top-40 -right-40 h-80 w-80 rounded-full bg-white/10 blur-3xl"
                    }),
                    /*#__PURE__*/ _jsx("div", {
                        className: "absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-white/10 blur-3xl"
                    })
                ]
            }),
            /*#__PURE__*/ _jsx("div", {
                className: "relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
                children: /*#__PURE__*/ _jsx("div", {
                    className: "py-24 sm:py-32 text-center",
                    children: /*#__PURE__*/ _jsxs("div", {
                        className: "mx-auto max-w-3xl",
                        children: [
                            /*#__PURE__*/ _jsx("div", {
                                className: "flex justify-center mb-6",
                                children: /*#__PURE__*/ _jsxs("div", {
                                    className: "inline-flex items-center rounded-full bg-white/20 px-4 py-2 text-sm text-white",
                                    children: [
                                        /*#__PURE__*/ _jsx(Sparkles, {
                                            className: "mr-2 h-4 w-4"
                                        }),
                                        "Ready to transform your ideas?"
                                    ]
                                })
                            }),
                            /*#__PURE__*/ _jsxs("h2", {
                                className: "text-4xl font-bold tracking-tight text-white sm:text-6xl",
                                children: [
                                    "Let's Build Beyond",
                                    /*#__PURE__*/ _jsx("br", {}),
                                    /*#__PURE__*/ _jsx("span", {
                                        className: "bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent",
                                        children: "the Binary"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ _jsx("p", {
                                className: "mx-auto mt-6 max-w-2xl text-lg leading-8 text-blue-100",
                                children: "Join us in creating the future of technology, education, and innovation. Whether you're a student, entrepreneur, or enterprise, we're here to help you build something extraordinary."
                            }),
                            /*#__PURE__*/ _jsxs("div", {
                                className: "mt-10 flex flex-col sm:flex-row items-center justify-center gap-4",
                                children: [
                                    /*#__PURE__*/ _jsxs(Button, {
                                        size: "lg",
                                        className: "bg-white text-blue-600 hover:bg-blue-50 font-semibold px-8 py-3 text-lg",
                                        children: [
                                            "Start Your Journey",
                                            /*#__PURE__*/ _jsx(ArrowRight, {
                                                className: "ml-2 h-5 w-5"
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ _jsx(Button, {
                                        variant: "outline",
                                        size: "lg",
                                        className: "border-white/30 text-white hover:bg-white/10 px-8 py-3 text-lg",
                                        children: "Schedule a Call"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ _jsxs("div", {
                                className: "mt-8 flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-blue-100",
                                children: [
                                    /*#__PURE__*/ _jsxs("div", {
                                        className: "flex items-center",
                                        children: [
                                            /*#__PURE__*/ _jsx("div", {
                                                className: "h-2 w-2 rounded-full bg-green-400 mr-2"
                                            }),
                                            "Free Consultation"
                                        ]
                                    }),
                                    /*#__PURE__*/ _jsxs("div", {
                                        className: "flex items-center",
                                        children: [
                                            /*#__PURE__*/ _jsx("div", {
                                                className: "h-2 w-2 rounded-full bg-yellow-400 mr-2"
                                            }),
                                            "Custom Solutions"
                                        ]
                                    }),
                                    /*#__PURE__*/ _jsxs("div", {
                                        className: "flex items-center",
                                        children: [
                                            /*#__PURE__*/ _jsx("div", {
                                                className: "h-2 w-2 rounded-full bg-purple-400 mr-2"
                                            }),
                                            "Expert Mentorship"
                                        ]
                                    })
                                ]
                            })
                        ]
                    })
                })
            })
        ]
    });
}

//# sourceMappingURL=CTABanner.js.map