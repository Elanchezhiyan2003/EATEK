import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, Zap, Shield, Users, Rocket, Heart } from 'lucide-react';
const features = [
    {
        icon: Zap,
        title: 'Lightning Fast Development',
        description: 'Rapid prototyping and deployment with our proven frameworks and methodologies.'
    },
    {
        icon: Shield,
        title: 'Enterprise-Grade Security',
        description: 'Built with security-first principles and industry best practices.'
    },
    {
        icon: Users,
        title: 'Collaborative Approach',
        description: 'We work as an extension of your team, not just a vendor.'
    },
    {
        icon: Rocket,
        title: 'Scalable Solutions',
        description: 'Architecture designed to grow with your business needs.'
    },
    {
        icon: Heart,
        title: 'Human-Centered Design',
        description: 'Technology that connects with users on an emotional level.'
    },
    {
        icon: CheckCircle,
        title: 'Proven Track Record',
        description: 'Successful projects across education, commerce, and enterprise sectors.'
    }
];
const stats = [
    {
        label: 'Projects Delivered',
        value: '50+'
    },
    {
        label: 'Happy Clients',
        value: '30+'
    },
    {
        label: 'Fellowship Alumni',
        value: '100+'
    },
    {
        label: 'Years of Innovation',
        value: '3+'
    }
];
export function WhyEAtek() {
    return /*#__PURE__*/ _jsx("section", {
        className: "py-24 sm:py-32",
        children: /*#__PURE__*/ _jsxs("div", {
            className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
            children: [
                /*#__PURE__*/ _jsxs("div", {
                    className: "mx-auto max-w-2xl text-center",
                    children: [
                        /*#__PURE__*/ _jsx("h2", {
                            className: "text-3xl font-bold tracking-tight sm:text-4xl",
                            children: "Why Choose EAtek?"
                        }),
                        /*#__PURE__*/ _jsx("p", {
                            className: "mt-6 text-lg leading-8 text-muted-foreground",
                            children: "We don't just build software - we craft experiences that bridge the gap between technology and human emotion."
                        })
                    ]
                }),
                /*#__PURE__*/ _jsx("div", {
                    className: "mx-auto mt-16 max-w-4xl",
                    children: /*#__PURE__*/ _jsx("div", {
                        className: "grid grid-cols-2 gap-8 lg:grid-cols-4",
                        children: stats.map((stat)=>/*#__PURE__*/ _jsxs("div", {
                                className: "text-center",
                                children: [
                                    /*#__PURE__*/ _jsx("div", {
                                        className: "text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent",
                                        children: stat.value
                                    }),
                                    /*#__PURE__*/ _jsx("div", {
                                        className: "mt-2 text-sm text-muted-foreground",
                                        children: stat.label
                                    })
                                ]
                            }, stat.label))
                    })
                }),
                /*#__PURE__*/ _jsx("div", {
                    className: "mx-auto mt-20 max-w-6xl",
                    children: /*#__PURE__*/ _jsx("div", {
                        className: "grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3",
                        children: features.map((feature)=>{
                            const Icon = feature.icon;
                            return /*#__PURE__*/ _jsx(Card, {
                                className: "border-0 shadow-md hover:shadow-lg transition-shadow",
                                children: /*#__PURE__*/ _jsxs(CardContent, {
                                    className: "pt-6",
                                    children: [
                                        /*#__PURE__*/ _jsxs("div", {
                                            className: "flex items-center space-x-3",
                                            children: [
                                                /*#__PURE__*/ _jsx("div", {
                                                    className: "flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-purple-600",
                                                    children: /*#__PURE__*/ _jsx(Icon, {
                                                        className: "h-5 w-5 text-white"
                                                    })
                                                }),
                                                /*#__PURE__*/ _jsx("h3", {
                                                    className: "font-semibold",
                                                    children: feature.title
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsx("p", {
                                            className: "mt-3 text-sm text-muted-foreground",
                                            children: feature.description
                                        })
                                    ]
                                })
                            }, feature.title);
                        })
                    })
                })
            ]
        })
    });
}

//# sourceMappingURL=WhyEAtek.js.map