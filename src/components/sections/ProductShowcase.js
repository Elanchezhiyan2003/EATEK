import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Briefcase, Workflow, Palette, Settings, ExternalLink, ArrowRight } from 'lucide-react';
const products = [
    {
        icon: Briefcase,
        name: 'Portli',
        tagline: 'Portfolio SaaS',
        description: 'Create stunning, professional portfolios that showcase your work and attract opportunities.',
        features: [
            'Drag & Drop Builder',
            'Custom Domains',
            'Analytics Dashboard',
            'SEO Optimized'
        ],
        color: 'from-blue-500 to-cyan-500',
        status: 'Live'
    },
    {
        icon: Workflow,
        name: 'FlowBox',
        tagline: 'Automation SaaS',
        description: 'Streamline your workflows with intelligent automation and seamless integrations.',
        features: [
            'Visual Workflow Builder',
            'API Integrations',
            'Real-time Monitoring',
            'Team Collaboration'
        ],
        color: 'from-purple-500 to-pink-500',
        status: 'Beta'
    },
    {
        icon: Palette,
        name: 'Stasis Artis',
        tagline: 'Creative Commerce',
        description: 'Empower artists and creators with tools to monetize their creativity and build communities.',
        features: [
            'Creator Marketplace',
            'NFT Support',
            'Community Tools',
            'Revenue Analytics'
        ],
        color: 'from-green-500 to-emerald-500',
        status: 'Coming Soon'
    },
    {
        icon: Settings,
        name: 'BrandOS',
        tagline: 'Service Suite',
        description: 'Complete brand management platform for agencies and enterprises.',
        features: [
            'Brand Guidelines',
            'Asset Management',
            'Team Workflows',
            'Client Portals'
        ],
        color: 'from-orange-500 to-red-500',
        status: 'Development'
    }
];
export function ProductShowcase() {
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
                            children: "Product Showcase"
                        }),
                        /*#__PURE__*/ _jsx("p", {
                            className: "mt-6 text-lg leading-8 text-muted-foreground",
                            children: "Innovative SaaS solutions designed to transform how you work, create, and connect."
                        })
                    ]
                }),
                /*#__PURE__*/ _jsx("div", {
                    className: "mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-2",
                    children: products.map((product)=>{
                        const Icon = product.icon;
                        return /*#__PURE__*/ _jsxs(Card, {
                            className: "relative overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1",
                            children: [
                                /*#__PURE__*/ _jsx("div", {
                                    className: `absolute inset-0 bg-gradient-to-br ${product.color} opacity-5`
                                }),
                                /*#__PURE__*/ _jsx(CardHeader, {
                                    children: /*#__PURE__*/ _jsxs("div", {
                                        className: "flex items-center justify-between",
                                        children: [
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center space-x-3",
                                                children: [
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: `flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br ${product.color}`,
                                                        children: /*#__PURE__*/ _jsx(Icon, {
                                                            className: "h-6 w-6 text-white"
                                                        })
                                                    }),
                                                    /*#__PURE__*/ _jsxs("div", {
                                                        children: [
                                                            /*#__PURE__*/ _jsx(CardTitle, {
                                                                className: "text-xl",
                                                                children: product.name
                                                            }),
                                                            /*#__PURE__*/ _jsx("p", {
                                                                className: "text-sm text-muted-foreground",
                                                                children: product.tagline
                                                            })
                                                        ]
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsx(Badge, {
                                                variant: product.status === 'Live' ? 'default' : 'secondary',
                                                className: product.status === 'Live' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100' : '',
                                                children: product.status
                                            })
                                        ]
                                    })
                                }),
                                /*#__PURE__*/ _jsxs(CardContent, {
                                    className: "space-y-4",
                                    children: [
                                        /*#__PURE__*/ _jsx("p", {
                                            className: "text-muted-foreground",
                                            children: product.description
                                        }),
                                        /*#__PURE__*/ _jsxs("div", {
                                            className: "space-y-2",
                                            children: [
                                                /*#__PURE__*/ _jsx("h4", {
                                                    className: "text-sm font-medium",
                                                    children: "Key Features:"
                                                }),
                                                /*#__PURE__*/ _jsx("div", {
                                                    className: "grid grid-cols-2 gap-2",
                                                    children: product.features.map((feature)=>/*#__PURE__*/ _jsxs("div", {
                                                            className: "flex items-center text-sm",
                                                            children: [
                                                                /*#__PURE__*/ _jsx("div", {
                                                                    className: "h-1.5 w-1.5 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 mr-2"
                                                                }),
                                                                feature
                                                            ]
                                                        }, feature))
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsxs("div", {
                                            className: "flex space-x-2 pt-2",
                                            children: [
                                                /*#__PURE__*/ _jsxs(Button, {
                                                    variant: "outline",
                                                    size: "sm",
                                                    className: "flex-1",
                                                    children: [
                                                        "Learn More",
                                                        /*#__PURE__*/ _jsx(ArrowRight, {
                                                            className: "ml-2 h-3 w-3"
                                                        })
                                                    ]
                                                }),
                                                product.status === 'Live' && /*#__PURE__*/ _jsxs(Button, {
                                                    size: "sm",
                                                    className: `bg-gradient-to-r ${product.color} hover:opacity-90`,
                                                    children: [
                                                        /*#__PURE__*/ _jsx(ExternalLink, {
                                                            className: "mr-2 h-3 w-3"
                                                        }),
                                                        "Try Now"
                                                    ]
                                                })
                                            ]
                                        })
                                    ]
                                })
                            ]
                        }, product.name);
                    })
                }),
                /*#__PURE__*/ _jsx("div", {
                    className: "text-center mt-12",
                    children: /*#__PURE__*/ _jsxs(Button, {
                        variant: "outline",
                        size: "lg",
                        children: [
                            "View All Products",
                            /*#__PURE__*/ _jsx(ArrowRight, {
                                className: "ml-2 h-4 w-4"
                            })
                        ]
                    })
                })
            ]
        })
    });
}

//# sourceMappingURL=ProductShowcase.js.map