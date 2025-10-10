import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Users, Heart, GitBranch, TrendingUp, ArrowRight, Sparkles, MessageCircle, Code, Lightbulb, Star, ExternalLink, Github, UserPlus, Handshake, Rocket, Award } from 'lucide-react';
const communityFeatures = [
    {
        icon: Users,
        title: 'Fellowship Network',
        intro: 'Every EAtek fellow joins a thriving peer-to-peer ecosystem that grows beyond the program.',
        why: 'True learning happens in communities, not in isolation.',
        positioning: 'A lifelong network of learners, builders, and creators who support each other.',
        features: [
            'Peer-to-peer learning',
            'Alumni network',
            'Collaborative projects',
            'Lifetime access'
        ],
        color: 'from-blue-500 to-cyan-500'
    },
    {
        icon: Heart,
        title: 'Mentorship Circle',
        intro: 'Fellows are guided by mentors and industry experts who bring real-world insights.',
        why: 'Classrooms often miss practical perspectives — mentorship fills that gap.',
        positioning: 'A bridge between ambition and industry reality.',
        features: [
            '1-on-1 mentoring',
            'Industry experts',
            'Career guidance',
            'Real-world insights'
        ],
        color: 'from-purple-500 to-pink-500'
    },
    {
        icon: GitBranch,
        title: 'Open Source First',
        intro: 'EAtek actively contributes to open source and encourages fellows to build in public.',
        why: 'Collaboration accelerates innovation and keeps knowledge accessible.',
        positioning: 'We don\'t just consume tech — we give back to the ecosystem.',
        features: [
            'Open source projects',
            'Public building',
            'Knowledge sharing',
            'Community contributions'
        ],
        color: 'from-green-500 to-emerald-500'
    }
];
const impactStories = [
    {
        icon: Rocket,
        title: 'Students Launching Startups',
        name: 'Arjun & Team',
        story: 'Three ELAN fellows co-founded a EdTech startup that now serves 10,000+ students across India.',
        achievement: 'Raised ₹50L in seed funding',
        category: 'Entrepreneurship',
        image: '/api/placeholder/60/60'
    },
    {
        icon: Heart,
        title: 'Learners Becoming Mentors',
        name: 'Priya Sharma',
        story: 'From BuildVerse participant to leading mentor, now guiding 20+ fellows in their tech journey.',
        achievement: 'Mentored 50+ students',
        category: 'Leadership',
        image: '/api/placeholder/60/60'
    },
    {
        icon: TrendingUp,
        title: 'Creators Monetizing Art',
        name: 'Rahul Creative',
        story: 'Used Stasis Artis to build a thriving digital art business, earning ₹2L+ monthly from creative work.',
        achievement: '₹2L+ monthly revenue',
        category: 'Creative Business',
        image: '/api/placeholder/60/60'
    },
    {
        icon: Code,
        title: 'Open Source Contributors',
        name: 'Dev Community',
        story: 'EAtek fellows have contributed to 100+ open source projects, impacting millions of developers.',
        achievement: '100+ OSS contributions',
        category: 'Technology',
        image: '/api/placeholder/60/60'
    }
];
const communityStats = [
    {
        label: 'Active Fellows',
        value: '500+'
    },
    {
        label: 'Mentors & Experts',
        value: '50+'
    },
    {
        label: 'Open Source Projects',
        value: '25+'
    },
    {
        label: 'Success Stories',
        value: '100+'
    }
];
const openSourceProjects = [
    {
        name: 'EAtek UI Kit',
        description: 'React component library used by 1000+ developers',
        stars: '2.3k',
        language: 'TypeScript'
    },
    {
        name: 'BuildVerse CLI',
        description: 'Command-line tool for rapid project scaffolding',
        stars: '890',
        language: 'JavaScript'
    },
    {
        name: 'Learning Tracker',
        description: 'Open source LMS for educational institutions',
        stars: '1.5k',
        language: 'React'
    }
];
export default function Community() {
    return /*#__PURE__*/ _jsxs("div", {
        className: "min-h-screen",
        children: [
            /*#__PURE__*/ _jsx("section", {
                className: "relative overflow-hidden bg-gradient-to-br from-green-50 via-white to-blue-50 dark:from-green-950/20 dark:via-background dark:to-blue-950/20",
                children: /*#__PURE__*/ _jsx("div", {
                    className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
                    children: /*#__PURE__*/ _jsxs("div", {
                        className: "relative py-24 sm:py-32 text-center",
                        children: [
                            /*#__PURE__*/ _jsxs("div", {
                                className: "inline-flex items-center rounded-full bg-gradient-to-r from-green-100 to-blue-100 dark:from-green-900/20 dark:to-blue-900/20 px-6 py-2 text-sm font-medium text-green-700 dark:text-green-300 mb-8",
                                children: [
                                    /*#__PURE__*/ _jsx(Users, {
                                        className: "mr-2 h-4 w-4"
                                    }),
                                    "A Thriving Community of Builders"
                                ]
                            }),
                            /*#__PURE__*/ _jsxs("h1", {
                                className: "text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl",
                                children: [
                                    /*#__PURE__*/ _jsx("span", {
                                        className: "block",
                                        children: "Build, Learn,"
                                    }),
                                    /*#__PURE__*/ _jsx("span", {
                                        className: "block bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent",
                                        children: "Belong"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ _jsx("p", {
                                className: "mx-auto mt-6 max-w-3xl text-lg leading-8 text-muted-foreground",
                                children: "Join a vibrant ecosystem of learners, creators, and innovators who support each other's growth. At EAtek, community isn't just a network — it's the foundation of transformation."
                            }),
                            /*#__PURE__*/ _jsxs("div", {
                                className: "mt-10 flex items-center justify-center gap-x-6",
                                children: [
                                    /*#__PURE__*/ _jsxs(Button, {
                                        size: "lg",
                                        className: "bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700",
                                        children: [
                                            "Join Our Community",
                                            /*#__PURE__*/ _jsx(UserPlus, {
                                                className: "ml-2 h-4 w-4"
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ _jsx(Button, {
                                        variant: "outline",
                                        size: "lg",
                                        children: "Explore Stories"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ _jsx("div", {
                                className: "mt-16 grid grid-cols-2 gap-8 lg:grid-cols-4",
                                children: communityStats.map((stat)=>/*#__PURE__*/ _jsxs("div", {
                                        className: "text-center",
                                        children: [
                                            /*#__PURE__*/ _jsx("div", {
                                                className: "text-3xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent",
                                                children: stat.value
                                            }),
                                            /*#__PURE__*/ _jsx("div", {
                                                className: "mt-2 text-sm text-muted-foreground",
                                                children: stat.label
                                            })
                                        ]
                                    }, stat.label))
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
                                    children: "Our Community Pillars"
                                }),
                                /*#__PURE__*/ _jsx("p", {
                                    className: "mt-6 text-lg leading-8 text-muted-foreground",
                                    children: "Three core elements that make our community a place where everyone thrives and grows together."
                                })
                            ]
                        }),
                        /*#__PURE__*/ _jsx("div", {
                            className: "grid grid-cols-1 lg:grid-cols-3 gap-8",
                            children: communityFeatures.map((feature)=>{
                                const Icon = feature.icon;
                                return /*#__PURE__*/ _jsxs(Card, {
                                    className: "border-0 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2",
                                    children: [
                                        /*#__PURE__*/ _jsx(CardHeader, {
                                            className: "pb-4",
                                            children: /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center space-x-3 mb-4",
                                                children: [
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: `flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br ${feature.color}`,
                                                        children: /*#__PURE__*/ _jsx(Icon, {
                                                            className: "h-6 w-6 text-white"
                                                        })
                                                    }),
                                                    /*#__PURE__*/ _jsx(CardTitle, {
                                                        className: "text-xl",
                                                        children: feature.title
                                                    })
                                                ]
                                            })
                                        }),
                                        /*#__PURE__*/ _jsxs(CardContent, {
                                            className: "space-y-6",
                                            children: [
                                                /*#__PURE__*/ _jsxs("div", {
                                                    children: [
                                                        /*#__PURE__*/ _jsx("h4", {
                                                            className: "font-medium text-sm text-muted-foreground mb-2",
                                                            children: "What We Offer"
                                                        }),
                                                        /*#__PURE__*/ _jsx("p", {
                                                            className: "text-muted-foreground leading-relaxed",
                                                            children: feature.intro
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ _jsxs("div", {
                                                    children: [
                                                        /*#__PURE__*/ _jsx("h4", {
                                                            className: "font-medium text-sm text-muted-foreground mb-2",
                                                            children: "Why It Matters"
                                                        }),
                                                        /*#__PURE__*/ _jsx("p", {
                                                            className: "text-muted-foreground leading-relaxed",
                                                            children: feature.why
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ _jsxs("div", {
                                                    className: "bg-muted/50 rounded-lg p-4",
                                                    children: [
                                                        /*#__PURE__*/ _jsx("h4", {
                                                            className: "font-medium text-sm mb-2",
                                                            children: "Our Vision"
                                                        }),
                                                        /*#__PURE__*/ _jsx("p", {
                                                            className: "text-sm font-medium",
                                                            children: feature.positioning
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ _jsxs("div", {
                                                    children: [
                                                        /*#__PURE__*/ _jsx("h4", {
                                                            className: "font-medium text-sm text-muted-foreground mb-3",
                                                            children: "Key Benefits"
                                                        }),
                                                        /*#__PURE__*/ _jsx("div", {
                                                            className: "space-y-2",
                                                            children: feature.features.map((item)=>/*#__PURE__*/ _jsxs("div", {
                                                                    className: "flex items-center text-sm",
                                                                    children: [
                                                                        /*#__PURE__*/ _jsx(Sparkles, {
                                                                            className: "h-3 w-3 text-yellow-500 mr-2 flex-shrink-0"
                                                                        }),
                                                                        item
                                                                    ]
                                                                }, item))
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ _jsxs(Button, {
                                                    variant: "outline",
                                                    className: "w-full group",
                                                    children: [
                                                        "Learn More",
                                                        /*#__PURE__*/ _jsx(ArrowRight, {
                                                            className: "ml-2 h-3 w-3 transition-transform group-hover:translate-x-1"
                                                        })
                                                    ]
                                                })
                                            ]
                                        })
                                    ]
                                }, feature.title);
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
                                    children: "Open Source Contributions"
                                }),
                                /*#__PURE__*/ _jsx("p", {
                                    className: "mt-6 text-lg leading-8 text-muted-foreground",
                                    children: "We believe in giving back to the community. Here are some of our popular open source projects."
                                })
                            ]
                        }),
                        /*#__PURE__*/ _jsx("div", {
                            className: "grid grid-cols-1 md:grid-cols-3 gap-6",
                            children: openSourceProjects.map((project)=>/*#__PURE__*/ _jsx(Card, {
                                    className: "border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1",
                                    children: /*#__PURE__*/ _jsxs(CardContent, {
                                        className: "pt-6",
                                        children: [
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center justify-between mb-4",
                                                children: [
                                                    /*#__PURE__*/ _jsxs("div", {
                                                        className: "flex items-center space-x-2",
                                                        children: [
                                                            /*#__PURE__*/ _jsx(Github, {
                                                                className: "h-5 w-5 text-muted-foreground"
                                                            }),
                                                            /*#__PURE__*/ _jsx("h3", {
                                                                className: "font-semibold",
                                                                children: project.name
                                                            })
                                                        ]
                                                    }),
                                                    /*#__PURE__*/ _jsxs("div", {
                                                        className: "flex items-center space-x-1 text-sm text-muted-foreground",
                                                        children: [
                                                            /*#__PURE__*/ _jsx(Star, {
                                                                className: "h-3 w-3"
                                                            }),
                                                            project.stars
                                                        ]
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsx("p", {
                                                className: "text-sm text-muted-foreground mb-4 leading-relaxed",
                                                children: project.description
                                            }),
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center justify-between",
                                                children: [
                                                    /*#__PURE__*/ _jsx(Badge, {
                                                        variant: "secondary",
                                                        children: project.language
                                                    }),
                                                    /*#__PURE__*/ _jsxs(Button, {
                                                        variant: "ghost",
                                                        size: "sm",
                                                        children: [
                                                            /*#__PURE__*/ _jsx(ExternalLink, {
                                                                className: "h-3 w-3 mr-1"
                                                            }),
                                                            "View"
                                                        ]
                                                    })
                                                ]
                                            })
                                        ]
                                    })
                                }, project.name))
                        }),
                        /*#__PURE__*/ _jsx("div", {
                            className: "text-center mt-12",
                            children: /*#__PURE__*/ _jsxs(Button, {
                                variant: "outline",
                                size: "lg",
                                children: [
                                    /*#__PURE__*/ _jsx(Github, {
                                        className: "mr-2 h-4 w-4"
                                    }),
                                    "View All Projects",
                                    /*#__PURE__*/ _jsx(ArrowRight, {
                                        className: "ml-2 h-4 w-4"
                                    })
                                ]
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
                                    children: "Impact Stories"
                                }),
                                /*#__PURE__*/ _jsx("p", {
                                    className: "mt-6 text-lg leading-8 text-muted-foreground",
                                    children: "Community is measured by transformation, not just participation. Here are real stories of growth, success, and impact from our fellows."
                                })
                            ]
                        }),
                        /*#__PURE__*/ _jsx("div", {
                            className: "grid grid-cols-1 lg:grid-cols-2 gap-8",
                            children: impactStories.map((story)=>{
                                const Icon = story.icon;
                                return /*#__PURE__*/ _jsxs(Card, {
                                    className: "border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1",
                                    children: [
                                        /*#__PURE__*/ _jsx(CardHeader, {
                                            children: /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center space-x-3 mb-4",
                                                children: [
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: "flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-green-600 to-blue-600",
                                                        children: /*#__PURE__*/ _jsx(Icon, {
                                                            className: "h-6 w-6 text-white"
                                                        })
                                                    }),
                                                    /*#__PURE__*/ _jsxs("div", {
                                                        children: [
                                                            /*#__PURE__*/ _jsx("h3", {
                                                                className: "font-semibold text-lg",
                                                                children: story.title
                                                            }),
                                                            /*#__PURE__*/ _jsx(Badge, {
                                                                variant: "outline",
                                                                children: story.category
                                                            })
                                                        ]
                                                    })
                                                ]
                                            })
                                        }),
                                        /*#__PURE__*/ _jsxs(CardContent, {
                                            className: "space-y-4",
                                            children: [
                                                /*#__PURE__*/ _jsxs("blockquote", {
                                                    className: "text-muted-foreground italic leading-relaxed",
                                                    children: [
                                                        '"',
                                                        story.story,
                                                        '"'
                                                    ]
                                                }),
                                                /*#__PURE__*/ _jsxs("div", {
                                                    className: "flex items-center justify-between pt-4 border-t",
                                                    children: [
                                                        /*#__PURE__*/ _jsxs("div", {
                                                            className: "flex items-center space-x-3",
                                                            children: [
                                                                /*#__PURE__*/ _jsx("div", {
                                                                    className: "h-10 w-10 rounded-full bg-gradient-to-br from-green-600 to-blue-600 flex items-center justify-center",
                                                                    children: /*#__PURE__*/ _jsx("span", {
                                                                        className: "text-white font-semibold text-sm",
                                                                        children: story.name.split(' ')[0][0]
                                                                    })
                                                                }),
                                                                /*#__PURE__*/ _jsxs("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ _jsx("div", {
                                                                            className: "font-semibold text-sm",
                                                                            children: story.name
                                                                        }),
                                                                        /*#__PURE__*/ _jsx("div", {
                                                                            className: "text-xs text-muted-foreground",
                                                                            children: "EAtek Fellow"
                                                                        })
                                                                    ]
                                                                })
                                                            ]
                                                        }),
                                                        /*#__PURE__*/ _jsxs("div", {
                                                            className: "text-right",
                                                            children: [
                                                                /*#__PURE__*/ _jsx("div", {
                                                                    className: "text-sm font-semibold text-green-600",
                                                                    children: story.achievement
                                                                }),
                                                                /*#__PURE__*/ _jsx("div", {
                                                                    className: "text-xs text-muted-foreground",
                                                                    children: "Key Achievement"
                                                                })
                                                            ]
                                                        })
                                                    ]
                                                })
                                            ]
                                        })
                                    ]
                                }, story.title);
                            })
                        }),
                        /*#__PURE__*/ _jsx("div", {
                            className: "text-center mt-12",
                            children: /*#__PURE__*/ _jsx("div", {
                                className: "inline-flex items-center rounded-full bg-gradient-to-r from-green-100 to-blue-100 dark:from-green-900/20 dark:to-blue-900/20 px-6 py-3",
                                children: /*#__PURE__*/ _jsx("span", {
                                    className: "text-sm font-medium text-green-700 dark:text-green-300",
                                    children: "Community is our foundation, and impact is our proof."
                                })
                            })
                        })
                    ]
                })
            }),
            /*#__PURE__*/ _jsx("section", {
                className: "py-24 sm:py-32 bg-muted/30",
                children: /*#__PURE__*/ _jsx("div", {
                    className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
                    children: /*#__PURE__*/ _jsx("div", {
                        className: "mx-auto max-w-4xl",
                        children: /*#__PURE__*/ _jsx(Card, {
                            className: "border-0 shadow-xl bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-950/20 dark:to-blue-950/20",
                            children: /*#__PURE__*/ _jsxs(CardContent, {
                                className: "pt-12 pb-12",
                                children: [
                                    /*#__PURE__*/ _jsxs("div", {
                                        className: "text-center mb-8",
                                        children: [
                                            /*#__PURE__*/ _jsx("h2", {
                                                className: "text-3xl font-bold tracking-tight sm:text-4xl mb-6",
                                                children: "What Makes Our Community Special"
                                            }),
                                            /*#__PURE__*/ _jsx("p", {
                                                className: "text-lg text-muted-foreground leading-relaxed",
                                                children: "We're more than just a network — we're a family of builders who believe in lifting each other up."
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ _jsxs("div", {
                                        className: "grid grid-cols-1 md:grid-cols-3 gap-8",
                                        children: [
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "text-center",
                                                children: [
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: "mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-green-600 to-emerald-600 mb-4",
                                                        children: /*#__PURE__*/ _jsx(Handshake, {
                                                            className: "h-6 w-6 text-white"
                                                        })
                                                    }),
                                                    /*#__PURE__*/ _jsx("h3", {
                                                        className: "font-semibold mb-2",
                                                        children: "Collaborative"
                                                    }),
                                                    /*#__PURE__*/ _jsx("p", {
                                                        className: "text-sm text-muted-foreground",
                                                        children: "We believe in the power of working together and sharing knowledge."
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "text-center",
                                                children: [
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: "mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-cyan-600 mb-4",
                                                        children: /*#__PURE__*/ _jsx(Lightbulb, {
                                                            className: "h-6 w-6 text-white"
                                                        })
                                                    }),
                                                    /*#__PURE__*/ _jsx("h3", {
                                                        className: "font-semibold mb-2",
                                                        children: "Innovative"
                                                    }),
                                                    /*#__PURE__*/ _jsx("p", {
                                                        className: "text-sm text-muted-foreground",
                                                        children: "We encourage experimentation and pushing the boundaries of what's possible."
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "text-center",
                                                children: [
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: "mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-purple-600 to-pink-600 mb-4",
                                                        children: /*#__PURE__*/ _jsx(Award, {
                                                            className: "h-6 w-6 text-white"
                                                        })
                                                    }),
                                                    /*#__PURE__*/ _jsx("h3", {
                                                        className: "font-semibold mb-2",
                                                        children: "Supportive"
                                                    }),
                                                    /*#__PURE__*/ _jsx("p", {
                                                        className: "text-sm text-muted-foreground",
                                                        children: "Every member's success is celebrated and supported by the entire community."
                                                    })
                                                ]
                                            })
                                        ]
                                    })
                                ]
                            })
                        })
                    })
                })
            }),
            /*#__PURE__*/ _jsxs("section", {
                className: "relative overflow-hidden bg-gradient-to-br from-green-600 via-blue-600 to-green-800",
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
                                    /*#__PURE__*/ _jsx("div", {
                                        className: "flex justify-center mb-6",
                                        children: /*#__PURE__*/ _jsxs("div", {
                                            className: "inline-flex items-center rounded-full bg-white/20 px-4 py-2 text-sm text-white",
                                            children: [
                                                /*#__PURE__*/ _jsx(Users, {
                                                    className: "mr-2 h-4 w-4"
                                                }),
                                                "Join 500+ Active Fellows"
                                            ]
                                        })
                                    }),
                                    /*#__PURE__*/ _jsx("h2", {
                                        className: "text-4xl font-bold tracking-tight text-white sm:text-5xl",
                                        children: "Ready to Join Our Community?"
                                    }),
                                    /*#__PURE__*/ _jsx("p", {
                                        className: "mx-auto mt-6 max-w-2xl text-lg leading-8 text-green-100",
                                        children: "Become part of a thriving ecosystem where learners become leaders, ideas become reality, and individual growth contributes to collective impact."
                                    }),
                                    /*#__PURE__*/ _jsxs("div", {
                                        className: "mt-10 flex flex-col sm:flex-row items-center justify-center gap-4",
                                        children: [
                                            /*#__PURE__*/ _jsxs(Button, {
                                                size: "lg",
                                                className: "bg-white text-green-600 hover:bg-green-50 font-semibold px-8 py-3 text-lg",
                                                children: [
                                                    /*#__PURE__*/ _jsx(UserPlus, {
                                                        className: "mr-2 h-5 w-5"
                                                    }),
                                                    "Join the Community"
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsxs(Button, {
                                                variant: "outline",
                                                size: "lg",
                                                className: "border-white/30 text-white hover:bg-white/10 px-8 py-3 text-lg",
                                                children: [
                                                    /*#__PURE__*/ _jsx(MessageCircle, {
                                                        className: "mr-2 h-5 w-5"
                                                    }),
                                                    "Connect with Fellows"
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ _jsxs("div", {
                                        className: "mt-8 flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-green-100",
                                        children: [
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center",
                                                children: [
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: "h-2 w-2 rounded-full bg-yellow-400 mr-2"
                                                    }),
                                                    "Free to join"
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center",
                                                children: [
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: "h-2 w-2 rounded-full bg-blue-400 mr-2"
                                                    }),
                                                    "Lifetime access"
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center",
                                                children: [
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: "h-2 w-2 rounded-full bg-purple-400 mr-2"
                                                    }),
                                                    "Global network"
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

//# sourceMappingURL=Community.js.map