import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Button } from '@/components/ui/button';
import { ArrowRight, Play } from 'lucide-react';
export function Hero() {
    return /*#__PURE__*/ _jsx("section", {
        className: "relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-blue-950/20 dark:via-background dark:to-purple-950/20",
        children: /*#__PURE__*/ _jsx("div", {
            className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
            children: /*#__PURE__*/ _jsxs("div", {
                className: "relative py-24 sm:py-32 lg:py-40",
                children: [
                    /*#__PURE__*/ _jsxs("div", {
                        className: "text-center",
                        children: [
                            /*#__PURE__*/ _jsxs("h1", {
                                className: "text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl",
                                children: [
                                    /*#__PURE__*/ _jsx("span", {
                                        className: "block",
                                        children: "Beyond the"
                                    }),
                                    /*#__PURE__*/ _jsx("span", {
                                        className: "block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent",
                                        children: "Binary"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ _jsx("p", {
                                className: "mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground",
                                children: "Bridging Education, Art, Technology, and Emotion to create transformative digital experiences. We build the future through innovative SaaS solutions, creative commerce, and educational programs."
                            }),
                            /*#__PURE__*/ _jsxs("div", {
                                className: "mt-10 flex items-center justify-center gap-x-6",
                                children: [
                                    /*#__PURE__*/ _jsxs(Button, {
                                        size: "lg",
                                        className: "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700",
                                        children: [
                                            "Start Building",
                                            /*#__PURE__*/ _jsx(ArrowRight, {
                                                className: "ml-2 h-4 w-4"
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ _jsxs(Button, {
                                        variant: "outline",
                                        size: "lg",
                                        children: [
                                            /*#__PURE__*/ _jsx(Play, {
                                                className: "mr-2 h-4 w-4"
                                            }),
                                            "Watch Demo"
                                        ]
                                    })
                                ]
                            })
                        ]
                    }),
                    /*#__PURE__*/ _jsxs("div", {
                        className: "absolute inset-0 -z-10 overflow-hidden",
                        children: [
                            /*#__PURE__*/ _jsx("div", {
                                className: "absolute left-[calc(50%-4rem)] top-10 -z-10 transform-gpu blur-3xl sm:left-[calc(50%-18rem)] lg:left-48 lg:top-[calc(50%-30rem)] xl:left-[calc(50%-24rem)]",
                                children: /*#__PURE__*/ _jsx("div", {
                                    className: "aspect-[1108/632] w-[69.25rem] bg-gradient-to-r from-blue-400 to-purple-400 opacity-20"
                                })
                            }),
                            /*#__PURE__*/ _jsx("div", {
                                className: "absolute inset-x-0 top-0 -z-10 flex transform-gpu justify-center overflow-hidden blur-3xl",
                                children: /*#__PURE__*/ _jsx("div", {
                                    className: "aspect-[1108/632] w-[69.25rem] flex-none bg-gradient-to-r from-purple-400 to-blue-400 opacity-20"
                                })
                            })
                        ]
                    })
                ]
            })
        })
    });
}

//# sourceMappingURL=Hero.js.map