import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Heart, Code, Palette, GraduationCap, TrendingUp, ArrowRight, Users, Globe, Lightbulb, Target, MessageCircle, FileText, Coffee, Zap, Award, Rocket, Mail, MapPin, Clock, Sparkles } from 'lucide-react';
const openRoles = [
    {
        icon: Code,
        title: 'Developers',
        subtitle: 'React, Next.js, SaaS Engineering',
        description: 'Build scalable applications and contribute to our open-source ecosystem.',
        skills: [
            'React/Next.js',
            'TypeScript',
            'Node.js',
            'Cloud Platforms'
        ],
        type: 'Full-time',
        location: 'Remote/Hybrid',
        color: 'from-blue-500 to-cyan-500'
    },
    {
        icon: Palette,
        title: 'Designers',
        subtitle: 'UI/UX, Creative Systems',
        description: 'Craft beautiful, intuitive experiences that bridge technology and emotion.',
        skills: [
            'UI/UX Design',
            'Design Systems',
            'Figma',
            'Creative Direction'
        ],
        type: 'Full-time',
        location: 'Remote/Hybrid',
        color: 'from-purple-500 to-pink-500'
    },
    {
        icon: GraduationCap,
        title: 'Educators & Mentors',
        subtitle: 'Learning Experience Design',
        description: 'Shape the future of education through innovative learning programs.',
        skills: [
            'Curriculum Design',
            'Mentorship',
            'Educational Technology',
            'Community Building'
        ],
        type: 'Full-time',
        location: 'Hybrid',
        color: 'from-green-500 to-emerald-500'
    },
    {
        icon: TrendingUp,
        title: 'Community & Growth Managers',
        subtitle: 'Building Ecosystems',
        description: 'Grow our community and drive engagement across all platforms.',
        skills: [
            'Community Management',
            'Content Strategy',
            'Growth Marketing',
            'Analytics'
        ],
        type: 'Full-time',
        location: 'Remote/Hybrid',
        color: 'from-orange-500 to-red-500'
    }
];
const cultureHighlights = [
    {
        icon: Globe,
        title: 'Flexible & Remote-Friendly',
        description: 'Work from anywhere with flexible hours that respect your life balance.',
        color: 'from-blue-500 to-cyan-500'
    },
    {
        icon: Users,
        title: 'Cross-Functional Squads',
        description: 'Real ownership in small, autonomous teams that ship meaningful products.',
        color: 'from-purple-500 to-pink-500'
    },
    {
        icon: Lightbulb,
        title: 'Learning-First Environment',
        description: 'Continuous growth through mentorship, workshops, and real-world projects.',
        color: 'from-green-500 to-emerald-500'
    },
    {
        icon: Sparkles,
        title: 'Innovation + Artistry',
        description: 'Where technical excellence meets creative expression in everything we build.',
        color: 'from-orange-500 to-red-500'
    }
];
const growthOpportunities = [
    {
        icon: Heart,
        title: 'Internal Mentorship & Peer-Learning',
        description: 'Learn from experienced team members and grow alongside passionate peers.',
        benefits: [
            '1-on-1 mentoring',
            'Peer learning circles',
            'Knowledge sharing sessions',
            'Cross-team collaboration'
        ]
    },
    {
        icon: Target,
        title: 'Real-World Products & Services',
        description: 'Work on live products used by thousands and services that impact real businesses.',
        benefits: [
            'Product ownership',
            'Customer interaction',
            'Market feedback',
            'Scalable impact'
        ]
    },
    {
        icon: Rocket,
        title: 'Leadership & Entrepreneurship Pathways',
        description: 'Develop leadership skills and explore entrepreneurial opportunities within EAtek.',
        benefits: [
            'Leadership training',
            'Project ownership',
            'Startup exposure',
            'Innovation labs'
        ]
    }
];
const applicationSteps = [
    {
        icon: FileText,
        title: 'Share Your Story',
        description: 'Send us your resume + portfolio/ideas that showcase your passion and creativity.',
        tip: 'We value curiosity and creativity over perfect credentials.'
    },
    {
        icon: MessageCircle,
        title: 'Have a Conversation',
        description: 'Join us for a friendly chat about your goals, our mission, and potential collaboration.',
        tip: 'It\'s a conversation, not an interrogation.'
    },
    {
        icon: Coffee,
        title: 'Join the Team',
        description: 'Start your journey with us where your skills find purpose and your growth is our priority.',
        tip: 'Welcome to the EAtek family!'
    }
];
const benefits = [
    'Competitive salary & equity',
    'Health & wellness support',
    'Learning & development budget',
    'Flexible working arrangements',
    'Annual team retreats',
    'Open source contribution time'
];
export default function Careers() {
    return /*#__PURE__*/ _jsxs("div", {
        className: "min-h-screen",
        children: [
            /*#__PURE__*/ _jsx("section", {
                className: "relative overflow-hidden bg-gradient-to-br from-orange-50 via-white to-purple-50 dark:from-orange-950/20 dark:via-background dark:to-purple-950/20",
                children: /*#__PURE__*/ _jsx("div", {
                    className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
                    children: /*#__PURE__*/ _jsxs("div", {
                        className: "relative py-24 sm:py-32 text-center",
                        children: [
                            /*#__PURE__*/ _jsxs("div", {
                                className: "inline-flex items-center rounded-full bg-gradient-to-r from-orange-100 to-purple-100 dark:from-orange-900/20 dark:to-purple-900/20 px-6 py-2 text-sm font-medium text-orange-700 dark:text-orange-300 mb-8",
                                children: [
                                    /*#__PURE__*/ _jsx(Heart, {
                                        className: "mr-2 h-4 w-4"
                                    }),
                                    "Mission-Driven Careers"
                                ]
                            }),
                            /*#__PURE__*/ _jsxs("h1", {
                                className: "text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl",
                                children: [
                                    /*#__PURE__*/ _jsx("span", {
                                        className: "block",
                                        children: "Work With"
                                    }),
                                    /*#__PURE__*/ _jsx("span", {
                                        className: "block bg-gradient-to-r from-orange-600 to-purple-600 bg-clip-text text-transparent",
                                        children: "Purpose"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ _jsx("p", {
                                className: "mx-auto mt-6 max-w-3xl text-lg leading-8 text-muted-foreground",
                                children: "At EAtek, careers aren't just jobs — they're journeys where education, art, technology, and emotion converge. Join a mission-driven company building soulful technology \"Beyond the Binary.\""
                            }),
                            /*#__PURE__*/ _jsxs("div", {
                                className: "mt-10 flex items-center justify-center gap-x-6",
                                children: [
                                    /*#__PURE__*/ _jsxs(Button, {
                                        size: "lg",
                                        className: "bg-gradient-to-r from-orange-600 to-purple-600 hover:from-orange-700 hover:to-purple-700",
                                        children: [
                                            "View Open Roles",
                                            /*#__PURE__*/ _jsx(ArrowRight, {
                                                className: "ml-2 h-4 w-4"
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ _jsx(Button, {
                                        variant: "outline",
                                        size: "lg",
                                        children: "Learn About Culture"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ _jsx("div", {
                                className: "mt-8 text-center",
                                children: /*#__PURE__*/ _jsx("p", {
                                    className: "text-sm font-medium text-muted-foreground",
                                    children: "💡 People thrive when they align work with meaning."
                                })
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
                                    children: "Open Roles"
                                }),
                                /*#__PURE__*/ _jsx("p", {
                                    className: "mt-6 text-lg leading-8 text-muted-foreground",
                                    children: "We're a growing team looking for passionate learners, creators, and builders. Roles that shape both your career and the future of tech-education ecosystems."
                                })
                            ]
                        }),
                        /*#__PURE__*/ _jsx("div", {
                            className: "grid grid-cols-1 lg:grid-cols-2 gap-8",
                            children: openRoles.map((role)=>{
                                const Icon = role.icon;
                                return /*#__PURE__*/ _jsxs(Card, {
                                    className: "border-0 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2",
                                    children: [
                                        /*#__PURE__*/ _jsx(CardHeader, {
                                            className: "pb-4",
                                            children: /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center space-x-3 mb-4",
                                                children: [
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: `flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br ${role.color}`,
                                                        children: /*#__PURE__*/ _jsx(Icon, {
                                                            className: "h-6 w-6 text-white"
                                                        })
                                                    }),
                                                    /*#__PURE__*/ _jsxs("div", {
                                                        children: [
                                                            /*#__PURE__*/ _jsx(CardTitle, {
                                                                className: "text-xl",
                                                                children: role.title
                                                            }),
                                                            /*#__PURE__*/ _jsx("p", {
                                                                className: "text-sm text-muted-foreground",
                                                                children: role.subtitle
                                                            })
                                                        ]
                                                    })
                                                ]
                                            })
                                        }),
                                        /*#__PURE__*/ _jsxs(CardContent, {
                                            className: "space-y-6",
                                            children: [
                                                /*#__PURE__*/ _jsx("p", {
                                                    className: "text-muted-foreground leading-relaxed",
                                                    children: role.description
                                                }),
                                                /*#__PURE__*/ _jsxs("div", {
                                                    children: [
                                                        /*#__PURE__*/ _jsx("h4", {
                                                            className: "font-medium text-sm text-muted-foreground mb-3",
                                                            children: "Key Skills"
                                                        }),
                                                        /*#__PURE__*/ _jsx("div", {
                                                            className: "flex flex-wrap gap-2",
                                                            children: role.skills.map((skill)=>/*#__PURE__*/ _jsx(Badge, {
                                                                    variant: "secondary",
                                                                    className: "text-xs",
                                                                    children: skill
                                                                }, skill))
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ _jsxs("div", {
                                                    className: "flex items-center justify-between pt-4 border-t",
                                                    children: [
                                                        /*#__PURE__*/ _jsxs("div", {
                                                            className: "flex items-center space-x-4 text-sm text-muted-foreground",
                                                            children: [
                                                                /*#__PURE__*/ _jsxs("div", {
                                                                    className: "flex items-center",
                                                                    children: [
                                                                        /*#__PURE__*/ _jsx(Clock, {
                                                                            className: "h-3 w-3 mr-1"
                                                                        }),
                                                                        role.type
                                                                    ]
                                                                }),
                                                                /*#__PURE__*/ _jsxs("div", {
                                                                    className: "flex items-center",
                                                                    children: [
                                                                        /*#__PURE__*/ _jsx(MapPin, {
                                                                            className: "h-3 w-3 mr-1"
                                                                        }),
                                                                        role.location
                                                                    ]
                                                                })
                                                            ]
                                                        }),
                                                        /*#__PURE__*/ _jsxs(Button, {
                                                            variant: "outline",
                                                            size: "sm",
                                                            children: [
                                                                "Apply Now",
                                                                /*#__PURE__*/ _jsx(ArrowRight, {
                                                                    className: "ml-1 h-3 w-3"
                                                                })
                                                            ]
                                                        })
                                                    ]
                                                })
                                            ]
                                        })
                                    ]
                                }, role.title);
                            })
                        }),
                        /*#__PURE__*/ _jsxs("div", {
                            className: "text-center mt-12",
                            children: [
                                /*#__PURE__*/ _jsx("p", {
                                    className: "text-muted-foreground mb-4",
                                    children: "Don't see a perfect match? We're always open to exceptional talent."
                                }),
                                /*#__PURE__*/ _jsxs(Button, {
                                    variant: "outline",
                                    size: "lg",
                                    children: [
                                        /*#__PURE__*/ _jsx(Mail, {
                                            className: "mr-2 h-4 w-4"
                                        }),
                                        "Send Us Your Story"
                                    ]
                                })
                            ]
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
                                    children: "Life at EAtek"
                                }),
                                /*#__PURE__*/ _jsx("p", {
                                    className: "mt-6 text-lg leading-8 text-muted-foreground",
                                    children: "We're not a hierarchy — we're a creative circle where every voice matters. A culture built on innovation, creativity, and shared growth."
                                })
                            ]
                        }),
                        /*#__PURE__*/ _jsx("div", {
                            className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6",
                            children: cultureHighlights.map((highlight)=>{
                                const Icon = highlight.icon;
                                return /*#__PURE__*/ _jsx(Card, {
                                    className: "border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-center",
                                    children: /*#__PURE__*/ _jsxs(CardContent, {
                                        className: "pt-8",
                                        children: [
                                            /*#__PURE__*/ _jsx("div", {
                                                className: `mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br ${highlight.color} mb-4`,
                                                children: /*#__PURE__*/ _jsx(Icon, {
                                                    className: "h-8 w-8 text-white"
                                                })
                                            }),
                                            /*#__PURE__*/ _jsx("h3", {
                                                className: "font-semibold text-lg mb-3",
                                                children: highlight.title
                                            }),
                                            /*#__PURE__*/ _jsx("p", {
                                                className: "text-sm text-muted-foreground leading-relaxed",
                                                children: highlight.description
                                            })
                                        ]
                                    })
                                }, highlight.title);
                            })
                        }),
                        /*#__PURE__*/ _jsx("div", {
                            className: "mt-16",
                            children: /*#__PURE__*/ _jsx(Card, {
                                className: "border-0 shadow-xl bg-gradient-to-br from-orange-50 to-purple-50 dark:from-orange-950/20 dark:to-purple-950/20",
                                children: /*#__PURE__*/ _jsxs(CardContent, {
                                    className: "pt-8",
                                    children: [
                                        /*#__PURE__*/ _jsxs("div", {
                                            className: "text-center mb-8",
                                            children: [
                                                /*#__PURE__*/ _jsx("h3", {
                                                    className: "text-2xl font-bold mb-4",
                                                    children: "What We Offer"
                                                }),
                                                /*#__PURE__*/ _jsx("p", {
                                                    className: "text-muted-foreground",
                                                    children: "Comprehensive benefits that support your growth and well-being."
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsx("div", {
                                            className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",
                                            children: benefits.map((benefit)=>/*#__PURE__*/ _jsxs("div", {
                                                    className: "flex items-center text-sm",
                                                    children: [
                                                        /*#__PURE__*/ _jsx(Award, {
                                                            className: "h-4 w-4 text-orange-500 mr-3 flex-shrink-0"
                                                        }),
                                                        benefit
                                                    ]
                                                }, benefit))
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
                                    children: "Growth & Learning"
                                }),
                                /*#__PURE__*/ _jsx("p", {
                                    className: "mt-6 text-lg leading-8 text-muted-foreground",
                                    children: "Your career at EAtek is a fellowship in itself. We grow together — personally, professionally, and purposefully."
                                })
                            ]
                        }),
                        /*#__PURE__*/ _jsx("div", {
                            className: "grid grid-cols-1 lg:grid-cols-3 gap-8",
                            children: growthOpportunities.map((opportunity)=>{
                                const Icon = opportunity.icon;
                                return /*#__PURE__*/ _jsxs(Card, {
                                    className: "border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1",
                                    children: [
                                        /*#__PURE__*/ _jsx(CardHeader, {
                                            children: /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center space-x-3 mb-4",
                                                children: [
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: "flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-orange-600 to-purple-600",
                                                        children: /*#__PURE__*/ _jsx(Icon, {
                                                            className: "h-6 w-6 text-white"
                                                        })
                                                    }),
                                                    /*#__PURE__*/ _jsx(CardTitle, {
                                                        className: "text-lg",
                                                        children: opportunity.title
                                                    })
                                                ]
                                            })
                                        }),
                                        /*#__PURE__*/ _jsxs(CardContent, {
                                            className: "space-y-4",
                                            children: [
                                                /*#__PURE__*/ _jsx("p", {
                                                    className: "text-muted-foreground leading-relaxed",
                                                    children: opportunity.description
                                                }),
                                                /*#__PURE__*/ _jsxs("div", {
                                                    children: [
                                                        /*#__PURE__*/ _jsx("h4", {
                                                            className: "font-medium text-sm text-muted-foreground mb-3",
                                                            children: "Opportunities Include"
                                                        }),
                                                        /*#__PURE__*/ _jsx("div", {
                                                            className: "space-y-2",
                                                            children: opportunity.benefits.map((benefit)=>/*#__PURE__*/ _jsxs("div", {
                                                                    className: "flex items-center text-sm",
                                                                    children: [
                                                                        /*#__PURE__*/ _jsx(Zap, {
                                                                            className: "h-3 w-3 text-yellow-500 mr-2 flex-shrink-0"
                                                                        }),
                                                                        benefit
                                                                    ]
                                                                }, benefit))
                                                        })
                                                    ]
                                                })
                                            ]
                                        })
                                    ]
                                }, opportunity.title);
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
                                    children: "How to Apply"
                                }),
                                /*#__PURE__*/ _jsx("p", {
                                    className: "mt-6 text-lg leading-8 text-muted-foreground",
                                    children: "We look for curiosity, creativity, and commitment — not just resumes. Simple, human, and transparent."
                                })
                            ]
                        }),
                        /*#__PURE__*/ _jsx("div", {
                            className: "grid grid-cols-1 md:grid-cols-3 gap-8",
                            children: applicationSteps.map((step, index)=>{
                                const Icon = step.icon;
                                return /*#__PURE__*/ _jsxs("div", {
                                    className: "relative",
                                    children: [
                                        /*#__PURE__*/ _jsx(Card, {
                                            className: "border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-center",
                                            children: /*#__PURE__*/ _jsxs(CardContent, {
                                                className: "pt-8",
                                                children: [
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: "mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-orange-600 to-purple-600 mb-4",
                                                        children: /*#__PURE__*/ _jsx(Icon, {
                                                            className: "h-8 w-8 text-white"
                                                        })
                                                    }),
                                                    /*#__PURE__*/ _jsxs("div", {
                                                        className: "mb-2 text-sm font-medium text-orange-600",
                                                        children: [
                                                            "Step ",
                                                            index + 1
                                                        ]
                                                    }),
                                                    /*#__PURE__*/ _jsx("h3", {
                                                        className: "font-semibold text-lg mb-3",
                                                        children: step.title
                                                    }),
                                                    /*#__PURE__*/ _jsx("p", {
                                                        className: "text-sm text-muted-foreground leading-relaxed mb-4",
                                                        children: step.description
                                                    }),
                                                    /*#__PURE__*/ _jsxs("div", {
                                                        className: "inline-flex items-center rounded-full bg-orange-100 dark:bg-orange-900/20 px-3 py-1 text-xs text-orange-700 dark:text-orange-300",
                                                        children: [
                                                            "💡 ",
                                                            step.tip
                                                        ]
                                                    })
                                                ]
                                            })
                                        }),
                                        index < applicationSteps.length - 1 && /*#__PURE__*/ _jsx("div", {
                                            className: "absolute top-1/2 -right-4 hidden md:block",
                                            children: /*#__PURE__*/ _jsx(ArrowRight, {
                                                className: "h-5 w-5 text-muted-foreground"
                                            })
                                        })
                                    ]
                                }, step.title);
                            })
                        })
                    ]
                })
            }),
            /*#__PURE__*/ _jsxs("section", {
                className: "relative overflow-hidden bg-gradient-to-br from-orange-600 via-purple-600 to-orange-800",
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
                                                /*#__PURE__*/ _jsx(Rocket, {
                                                    className: "mr-2 h-4 w-4"
                                                }),
                                                "Join Our Mission"
                                            ]
                                        })
                                    }),
                                    /*#__PURE__*/ _jsx("h2", {
                                        className: "text-4xl font-bold tracking-tight text-white sm:text-5xl",
                                        children: "Ready to Build With Us?"
                                    }),
                                    /*#__PURE__*/ _jsx("p", {
                                        className: "mx-auto mt-6 max-w-2xl text-lg leading-8 text-orange-100",
                                        children: "Join a team where your skills find purpose, your growth is our priority, and together we're building technology that goes beyond the binary to create meaningful impact."
                                    }),
                                    /*#__PURE__*/ _jsxs("div", {
                                        className: "mt-10 flex flex-col sm:flex-row items-center justify-center gap-4",
                                        children: [
                                            /*#__PURE__*/ _jsxs(Button, {
                                                size: "lg",
                                                className: "bg-white text-orange-600 hover:bg-orange-50 font-semibold px-8 py-3 text-lg",
                                                children: [
                                                    /*#__PURE__*/ _jsx(Mail, {
                                                        className: "mr-2 h-5 w-5"
                                                    }),
                                                    "Apply Now"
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
                                                    "Ask Questions"
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ _jsxs("div", {
                                        className: "mt-8 flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-orange-100",
                                        children: [
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center",
                                                children: [
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: "h-2 w-2 rounded-full bg-green-400 mr-2"
                                                    }),
                                                    "Equal opportunity employer"
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center",
                                                children: [
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: "h-2 w-2 rounded-full bg-yellow-400 mr-2"
                                                    }),
                                                    "Remote-friendly culture"
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center",
                                                children: [
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: "h-2 w-2 rounded-full bg-purple-400 mr-2"
                                                    }),
                                                    "Growth-focused environment"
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

//# sourceMappingURL=Careers.js.map