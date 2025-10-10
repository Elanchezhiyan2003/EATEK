import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Briefcase, Workflow, Palette, Settings, Check, X, ExternalLink, ArrowRight, Users, TrendingUp, Zap, Star } from 'lucide-react';
const products = [
    {
        icon: Briefcase,
        name: 'Portli',
        tagline: 'Portfolio SaaS',
        headline: 'Showcase Your Work, Attract Opportunities',
        description: 'Create stunning, professional portfolios with our drag-and-drop builder. Custom domains, analytics, and SEO optimization included.',
        features: [
            'Drag & Drop Builder',
            'Custom Domains',
            'Analytics Dashboard',
            'SEO Optimized',
            'Template Library'
        ],
        color: 'from-blue-500 to-cyan-500',
        status: 'Live',
        price: 'Starting at $9/month'
    },
    {
        icon: Workflow,
        name: 'FlowBox',
        tagline: 'Automation SaaS',
        headline: 'Streamline Workflows, Amplify Productivity',
        description: 'Intelligent automation platform with visual workflow builder, API integrations, and real-time monitoring for seamless operations.',
        features: [
            'Visual Workflow Builder',
            'API Integrations',
            'Real-time Monitoring',
            'Team Collaboration',
            'Custom Triggers'
        ],
        color: 'from-purple-500 to-pink-500',
        status: 'Beta',
        price: 'Starting at $19/month'
    },
    {
        icon: Palette,
        name: 'Stasis Artis',
        tagline: 'Creative Commerce',
        headline: 'Monetize Creativity, Build Communities',
        description: 'Empower artists and creators with tools to sell their work, build communities, and create sustainable creative businesses.',
        features: [
            'Creator Marketplace',
            'NFT Support',
            'Community Tools',
            'Revenue Analytics',
            'Commission Management'
        ],
        color: 'from-green-500 to-emerald-500',
        status: 'Coming Soon',
        price: 'Starting at $15/month'
    },
    {
        icon: Settings,
        name: 'BrandOS',
        tagline: 'Service Suite',
        headline: 'Complete Brand Management Platform',
        description: 'Comprehensive brand management solution for agencies and enterprises with guidelines, asset management, and client portals.',
        features: [
            'Brand Guidelines',
            'Asset Management',
            'Team Workflows',
            'Client Portals',
            'Version Control'
        ],
        color: 'from-orange-500 to-red-500',
        status: 'Development',
        price: 'Starting at $29/month'
    }
];
const comparisonFeatures = [
    'Custom Domains',
    'Analytics Dashboard',
    'Team Collaboration',
    'API Integrations',
    'Mobile Responsive',
    'SEO Optimization',
    'White Label',
    'Priority Support'
];
const featureMatrix = {
    'Portli': [
        true,
        true,
        false,
        false,
        true,
        true,
        true,
        false
    ],
    'FlowBox': [
        false,
        true,
        true,
        true,
        true,
        false,
        false,
        true
    ],
    'Stasis Artis': [
        true,
        true,
        true,
        false,
        true,
        true,
        false,
        true
    ],
    'BrandOS': [
        true,
        true,
        true,
        true,
        true,
        true,
        true,
        true
    ]
};
const useCases = [
    {
        title: 'Creative Agency Transformation',
        company: 'DesignCo Studio',
        challenge: 'Streamlined portfolio management and client workflows',
        solution: 'Portli + FlowBox integration',
        results: [
            '50% faster project delivery',
            '3x more client inquiries',
            '90% client satisfaction'
        ],
        icon: Users
    },
    {
        title: 'E-learning Platform Scale',
        company: 'EduTech Solutions',
        challenge: 'Automated course delivery and student engagement',
        solution: 'FlowBox automation workflows',
        results: [
            '10,000+ students onboarded',
            '80% completion rate',
            '40% cost reduction'
        ],
        icon: TrendingUp
    },
    {
        title: 'Artist Community Growth',
        company: 'Creative Collective',
        challenge: 'Monetizing digital art and building community',
        solution: 'Stasis Artis marketplace',
        results: [
            '500+ active creators',
            '$100K+ in sales',
            '95% creator retention'
        ],
        icon: Palette
    }
];
export default function Products() {
    return /*#__PURE__*/ _jsxs("div", {
        className: "min-h-screen",
        children: [
            /*#__PURE__*/ _jsx("section", {
                className: "relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-blue-950/20 dark:via-background dark:to-purple-950/20",
                children: /*#__PURE__*/ _jsx("div", {
                    className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
                    children: /*#__PURE__*/ _jsxs("div", {
                        className: "relative py-24 sm:py-32 text-center",
                        children: [
                            /*#__PURE__*/ _jsx("h1", {
                                className: "text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl",
                                children: /*#__PURE__*/ _jsx("span", {
                                    className: "block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent",
                                    children: "SaaS with Soul"
                                })
                            }),
                            /*#__PURE__*/ _jsx("p", {
                                className: "mx-auto mt-6 max-w-3xl text-lg leading-8 text-muted-foreground",
                                children: "Our product suite bridges technology and creativity, delivering solutions that don't just function — they inspire, connect, and transform how you work and create."
                            }),
                            /*#__PURE__*/ _jsxs("div", {
                                className: "mt-10 flex items-center justify-center gap-x-6",
                                children: [
                                    /*#__PURE__*/ _jsxs(Button, {
                                        size: "lg",
                                        className: "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700",
                                        children: [
                                            "Explore Products",
                                            /*#__PURE__*/ _jsx(ArrowRight, {
                                                className: "ml-2 h-4 w-4"
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ _jsx(Button, {
                                        variant: "outline",
                                        size: "lg",
                                        children: "Watch Demo"
                                    })
                                ]
                            })
                        ]
                    })
                })
            }),
            /*#__PURE__*/ _jsx("section", {
                className: "py-24 sm:py-32",
                children: /*#__PURE__*/ _jsxs("div", {
                    className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
                    children: [
                        /*#__PURE__*/ _jsxs("div", {
                            className: "mx-auto max-w-2xl text-center mb-16",
                            children: [
                                /*#__PURE__*/ _jsx("h2", {
                                    className: "text-3xl font-bold tracking-tight sm:text-4xl",
                                    children: "Our Product Suite"
                                }),
                                /*#__PURE__*/ _jsx("p", {
                                    className: "mt-6 text-lg leading-8 text-muted-foreground",
                                    children: "Four powerful SaaS solutions designed to transform how you work, create, and grow."
                                })
                            ]
                        }),
                        /*#__PURE__*/ _jsx("div", {
                            className: "grid grid-cols-1 lg:grid-cols-2 gap-8",
                            children: products.map((product)=>{
                                const Icon = product.icon;
                                return /*#__PURE__*/ _jsxs(Card, {
                                    className: "relative overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2",
                                    children: [
                                        /*#__PURE__*/ _jsx("div", {
                                            className: `absolute inset-0 bg-gradient-to-br ${product.color} opacity-5`
                                        }),
                                        /*#__PURE__*/ _jsxs(CardHeader, {
                                            className: "pb-4",
                                            children: [
                                                /*#__PURE__*/ _jsxs("div", {
                                                    className: "flex items-center justify-between mb-4",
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
                                                                            className: "text-2xl",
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
                                                }),
                                                /*#__PURE__*/ _jsx("h3", {
                                                    className: "text-xl font-semibold mb-2",
                                                    children: product.headline
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsxs(CardContent, {
                                            className: "space-y-6",
                                            children: [
                                                /*#__PURE__*/ _jsx("p", {
                                                    className: "text-muted-foreground leading-relaxed",
                                                    children: product.description
                                                }),
                                                /*#__PURE__*/ _jsxs("div", {
                                                    className: "space-y-3",
                                                    children: [
                                                        /*#__PURE__*/ _jsx("h4", {
                                                            className: "font-medium",
                                                            children: "Key Features:"
                                                        }),
                                                        /*#__PURE__*/ _jsx("div", {
                                                            className: "grid grid-cols-1 gap-2",
                                                            children: product.features.map((feature)=>/*#__PURE__*/ _jsxs("div", {
                                                                    className: "flex items-center text-sm",
                                                                    children: [
                                                                        /*#__PURE__*/ _jsx(Check, {
                                                                            className: "h-4 w-4 text-green-500 mr-3 flex-shrink-0"
                                                                        }),
                                                                        feature
                                                                    ]
                                                                }, feature))
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ _jsxs("div", {
                                                    className: "flex items-center justify-between pt-4 border-t",
                                                    children: [
                                                        /*#__PURE__*/ _jsxs("div", {
                                                            children: [
                                                                /*#__PURE__*/ _jsx("p", {
                                                                    className: "text-sm text-muted-foreground",
                                                                    children: "Pricing"
                                                                }),
                                                                /*#__PURE__*/ _jsx("p", {
                                                                    className: "font-semibold",
                                                                    children: product.price
                                                                })
                                                            ]
                                                        }),
                                                        /*#__PURE__*/ _jsxs("div", {
                                                            className: "flex space-x-2",
                                                            children: [
                                                                /*#__PURE__*/ _jsx(Button, {
                                                                    variant: "outline",
                                                                    size: "sm",
                                                                    children: "Learn More"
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
                                                                }),
                                                                product.status !== 'Live' && /*#__PURE__*/ _jsx(Button, {
                                                                    size: "sm",
                                                                    variant: "secondary",
                                                                    children: "Get Notified"
                                                                })
                                                            ]
                                                        })
                                                    ]
                                                })
                                            ]
                                        })
                                    ]
                                }, product.name);
                            })
                        })
                    ]
                })
            }),
            /*#__PURE__*/ _jsx("section", {
                className: "py-24 sm:py-32 bg-muted/30",
                children: /*#__PURE__*/ _jsxs("div", {
                    className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
                    children: [
                        /*#__PURE__*/ _jsxs("div", {
                            className: "mx-auto max-w-2xl text-center mb-16",
                            children: [
                                /*#__PURE__*/ _jsx("h2", {
                                    className: "text-3xl font-bold tracking-tight sm:text-4xl",
                                    children: "Product Comparison"
                                }),
                                /*#__PURE__*/ _jsx("p", {
                                    className: "mt-6 text-lg leading-8 text-muted-foreground",
                                    children: "Compare features across our product suite to find the perfect fit for your needs."
                                })
                            ]
                        }),
                        /*#__PURE__*/ _jsx(Card, {
                            className: "border-0 shadow-xl overflow-hidden",
                            children: /*#__PURE__*/ _jsx("div", {
                                className: "overflow-x-auto",
                                children: /*#__PURE__*/ _jsxs("table", {
                                    className: "w-full",
                                    children: [
                                        /*#__PURE__*/ _jsx("thead", {
                                            children: /*#__PURE__*/ _jsxs("tr", {
                                                className: "border-b bg-muted/50",
                                                children: [
                                                    /*#__PURE__*/ _jsx("th", {
                                                        className: "text-left p-4 font-semibold",
                                                        children: "Features"
                                                    }),
                                                    products.map((product)=>/*#__PURE__*/ _jsx("th", {
                                                            className: "text-center p-4 font-semibold min-w-[120px]",
                                                            children: /*#__PURE__*/ _jsxs("div", {
                                                                className: "flex flex-col items-center",
                                                                children: [
                                                                    /*#__PURE__*/ _jsx("span", {
                                                                        children: product.name
                                                                    }),
                                                                    /*#__PURE__*/ _jsx(Badge, {
                                                                        variant: "outline",
                                                                        className: "mt-1 text-xs",
                                                                        children: product.status
                                                                    })
                                                                ]
                                                            })
                                                        }, product.name))
                                                ]
                                            })
                                        }),
                                        /*#__PURE__*/ _jsx("tbody", {
                                            children: comparisonFeatures.map((feature, index)=>/*#__PURE__*/ _jsxs("tr", {
                                                    className: `border-b ${index % 2 === 0 ? 'bg-background' : 'bg-muted/20'}`,
                                                    children: [
                                                        /*#__PURE__*/ _jsx("td", {
                                                            className: "p-4 font-medium",
                                                            children: feature
                                                        }),
                                                        products.map((product)=>/*#__PURE__*/ _jsx("td", {
                                                                className: "p-4 text-center",
                                                                children: featureMatrix[product.name][index] ? /*#__PURE__*/ _jsx(Check, {
                                                                    className: "h-5 w-5 text-green-500 mx-auto"
                                                                }) : /*#__PURE__*/ _jsx(X, {
                                                                    className: "h-5 w-5 text-muted-foreground mx-auto"
                                                                })
                                                            }, product.name))
                                                    ]
                                                }, feature))
                                        })
                                    ]
                                })
                            })
                        })
                    ]
                })
            }),
            /*#__PURE__*/ _jsx("section", {
                className: "py-24 sm:py-32",
                children: /*#__PURE__*/ _jsxs("div", {
                    className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
                    children: [
                        /*#__PURE__*/ _jsxs("div", {
                            className: "mx-auto max-w-2xl text-center mb-16",
                            children: [
                                /*#__PURE__*/ _jsx("h2", {
                                    className: "text-3xl font-bold tracking-tight sm:text-4xl",
                                    children: "Success Stories"
                                }),
                                /*#__PURE__*/ _jsx("p", {
                                    className: "mt-6 text-lg leading-8 text-muted-foreground",
                                    children: "See how our products are transforming businesses and empowering creators worldwide."
                                })
                            ]
                        }),
                        /*#__PURE__*/ _jsx("div", {
                            className: "grid grid-cols-1 lg:grid-cols-3 gap-8",
                            children: useCases.map((useCase)=>{
                                const Icon = useCase.icon;
                                return /*#__PURE__*/ _jsxs(Card, {
                                    className: "border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1",
                                    children: [
                                        /*#__PURE__*/ _jsx(CardHeader, {
                                            children: /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center space-x-3 mb-4",
                                                children: [
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: "flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-purple-600",
                                                        children: /*#__PURE__*/ _jsx(Icon, {
                                                            className: "h-5 w-5 text-white"
                                                        })
                                                    }),
                                                    /*#__PURE__*/ _jsxs("div", {
                                                        children: [
                                                            /*#__PURE__*/ _jsx("h3", {
                                                                className: "font-semibold",
                                                                children: useCase.title
                                                            }),
                                                            /*#__PURE__*/ _jsx("p", {
                                                                className: "text-sm text-muted-foreground",
                                                                children: useCase.company
                                                            })
                                                        ]
                                                    })
                                                ]
                                            })
                                        }),
                                        /*#__PURE__*/ _jsxs(CardContent, {
                                            className: "space-y-4",
                                            children: [
                                                /*#__PURE__*/ _jsxs("div", {
                                                    children: [
                                                        /*#__PURE__*/ _jsx("p", {
                                                            className: "text-sm font-medium text-muted-foreground mb-1",
                                                            children: "Challenge:"
                                                        }),
                                                        /*#__PURE__*/ _jsx("p", {
                                                            className: "text-sm",
                                                            children: useCase.challenge
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ _jsxs("div", {
                                                    children: [
                                                        /*#__PURE__*/ _jsx("p", {
                                                            className: "text-sm font-medium text-muted-foreground mb-1",
                                                            children: "Solution:"
                                                        }),
                                                        /*#__PURE__*/ _jsx(Badge, {
                                                            variant: "secondary",
                                                            children: useCase.solution
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ _jsxs("div", {
                                                    children: [
                                                        /*#__PURE__*/ _jsx("p", {
                                                            className: "text-sm font-medium text-muted-foreground mb-2",
                                                            children: "Results:"
                                                        }),
                                                        /*#__PURE__*/ _jsx("div", {
                                                            className: "space-y-1",
                                                            children: useCase.results.map((result)=>/*#__PURE__*/ _jsxs("div", {
                                                                    className: "flex items-center text-sm",
                                                                    children: [
                                                                        /*#__PURE__*/ _jsx(Star, {
                                                                            className: "h-3 w-3 text-yellow-500 mr-2 flex-shrink-0"
                                                                        }),
                                                                        result
                                                                    ]
                                                                }, result))
                                                        })
                                                    ]
                                                })
                                            ]
                                        })
                                    ]
                                }, useCase.title);
                            })
                        }),
                        /*#__PURE__*/ _jsx("div", {
                            className: "text-center mt-12",
                            children: /*#__PURE__*/ _jsxs(Button, {
                                variant: "outline",
                                size: "lg",
                                children: [
                                    "View All Case Studies",
                                    /*#__PURE__*/ _jsx(ArrowRight, {
                                        className: "ml-2 h-4 w-4"
                                    })
                                ]
                            })
                        })
                    ]
                })
            }),
            /*#__PURE__*/ _jsxs("section", {
                className: "relative overflow-hidden bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800",
                children: [
                    /*#__PURE__*/ _jsx("div", {
                        className: "absolute inset-0 bg-black/20"
                    }),
                    /*#__PURE__*/ _jsx("div", {
                        className: "relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
                        children: /*#__PURE__*/ _jsx("div", {
                            className: "py-24 sm:py-32 text-center",
                            children: /*#__PURE__*/ _jsxs("div", {
                                className: "mx-auto max-w-3xl",
                                children: [
                                    /*#__PURE__*/ _jsx("h2", {
                                        className: "text-4xl font-bold tracking-tight text-white sm:text-5xl",
                                        children: "Ready to Transform Your Workflow?"
                                    }),
                                    /*#__PURE__*/ _jsx("p", {
                                        className: "mx-auto mt-6 max-w-2xl text-lg leading-8 text-blue-100",
                                        children: "Join thousands of creators, businesses, and innovators who are building beyond the binary with EAtek's SaaS solutions."
                                    }),
                                    /*#__PURE__*/ _jsxs("div", {
                                        className: "mt-10 flex flex-col sm:flex-row items-center justify-center gap-4",
                                        children: [
                                            /*#__PURE__*/ _jsxs(Button, {
                                                size: "lg",
                                                className: "bg-white text-blue-600 hover:bg-blue-50 font-semibold px-8 py-3 text-lg",
                                                children: [
                                                    /*#__PURE__*/ _jsx(Zap, {
                                                        className: "mr-2 h-5 w-5"
                                                    }),
                                                    "Try Demo"
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsxs(Button, {
                                                variant: "outline",
                                                size: "lg",
                                                className: "border-white/30 text-white hover:bg-white/10 px-8 py-3 text-lg",
                                                children: [
                                                    "Get Started Free",
                                                    /*#__PURE__*/ _jsx(ArrowRight, {
                                                        className: "ml-2 h-5 w-5"
                                                    })
                                                ]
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
                                                    "14-day free trial"
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center",
                                                children: [
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: "h-2 w-2 rounded-full bg-yellow-400 mr-2"
                                                    }),
                                                    "No credit card required"
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center",
                                                children: [
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: "h-2 w-2 rounded-full bg-purple-400 mr-2"
                                                    }),
                                                    "Cancel anytime"
                                                ]
                                            })
                                        ]
                                    })
                                ]
                            })
                        })
                    })
                ]
            })
        ]
    });
}

//# sourceMappingURL=Products.js.map