import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, Users, Code, Briefcase, Zap, GitBranch, Palette, ArrowRight, Calendar, Clock, Target, Heart, Rocket, Star, CheckCircle } from 'lucide-react';
const fellowshipPhases = [
    {
        icon: Zap,
        name: 'Ignition',
        duration: '2 weeks',
        description: 'Spark curiosity with workshops & live sessions',
        details: 'Interactive workshops, tech talks, and hands-on sessions to ignite your passion for technology and creativity.',
        color: 'from-yellow-500 to-orange-500'
    },
    {
        icon: Users,
        name: 'Cohort Circle',
        duration: '4 weeks',
        description: 'Build a peer-learning community',
        details: 'Form lasting connections with fellow learners, collaborate on projects, and create your support network.',
        color: 'from-blue-500 to-cyan-500'
    },
    {
        icon: Code,
        name: 'BuildVerse',
        duration: '60 days',
        description: 'Intensive hands-on projects',
        details: 'Dive deep into real-world projects, build your portfolio, and develop skills that matter in the industry.',
        color: 'from-purple-500 to-pink-500'
    },
    {
        icon: Briefcase,
        name: 'Internship Curve',
        duration: '3-6 months',
        description: 'Guided, real-world work experience',
        details: 'Apply your skills in professional settings with mentorship and guidance from industry experts.',
        color: 'from-green-500 to-emerald-500'
    }
];
const bootcamps = [
    {
        icon: GitBranch,
        title: 'DevTools + GitHub Flow Mastery',
        description: 'From CLI to GitHub Actions, master developer tools & workflows',
        duration: '3 days',
        level: 'Beginner to Intermediate',
        topics: [
            'Command Line Interface',
            'Git & GitHub',
            'GitHub Actions',
            'CI/CD Pipelines',
            'Code Review Process'
        ],
        color: 'from-gray-600 to-gray-800'
    },
    {
        icon: Code,
        title: 'React + Firebase Crash Course',
        description: 'Build scalable apps with modern stacks',
        duration: '5 days',
        level: 'Intermediate',
        topics: [
            'React Fundamentals',
            'Firebase Setup',
            'Authentication',
            'Real-time Database',
            'Deployment'
        ],
        color: 'from-blue-500 to-cyan-500'
    },
    {
        icon: Palette,
        title: 'Creative Tech Sessions',
        description: 'Where imagination meets execution - Design, SaaS, AI',
        duration: '4 days',
        level: 'All Levels',
        topics: [
            'Design Thinking',
            'SaaS Architecture',
            'AI Integration',
            'Creative Coding',
            'Product Design'
        ],
        color: 'from-purple-500 to-pink-500'
    }
];
const mentorshipTracks = [
    {
        icon: Code,
        title: 'Tech Mentorship',
        description: 'Hands-on coding & project guidance',
        features: [
            '1-on-1 code reviews',
            'Project architecture guidance',
            'Technical skill development',
            'Industry best practices'
        ],
        color: 'from-blue-500 to-cyan-500'
    },
    {
        icon: Target,
        title: 'Career Mentorship',
        description: 'Resume, portfolio, and industry prep',
        features: [
            'Resume optimization',
            'Portfolio development',
            'Interview preparation',
            'Career path planning'
        ],
        color: 'from-green-500 to-emerald-500'
    },
    {
        icon: Palette,
        title: 'Creative Mentorship',
        description: 'Art, storytelling, and design-driven learning',
        features: [
            'Design critique sessions',
            'Creative project guidance',
            'Storytelling workshops',
            'Brand development'
        ],
        color: 'from-purple-500 to-pink-500'
    }
];
const testimonials = [
    {
        name: 'Arjun Patel',
        role: 'ELAN 20 Alumni',
        company: 'Software Engineer at TechCorp',
        quote: 'The fellowship transformed my understanding of technology. The mentorship and real-world projects prepared me for my career in ways I never expected.',
        image: '/api/placeholder/60/60'
    },
    {
        name: 'Priya Sharma',
        role: 'BuildVerse Graduate',
        company: 'Frontend Developer at StartupXYZ',
        quote: 'Beyond the Binary isn\'t just a tagline - it\'s a mindset that changed how I approach problems and build solutions.',
        image: '/api/placeholder/60/60'
    }
];
export default function Programs() {
    return /*#__PURE__*/ _jsxs("div", {
        className: "min-h-screen",
        children: [
            /*#__PURE__*/ _jsx("section", {
                className: "relative overflow-hidden bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-purple-950/20 dark:via-background dark:to-blue-950/20",
                children: /*#__PURE__*/ _jsx("div", {
                    className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
                    children: /*#__PURE__*/ _jsxs("div", {
                        className: "relative py-24 sm:py-32 text-center",
                        children: [
                            /*#__PURE__*/ _jsxs("div", {
                                className: "inline-flex items-center rounded-full bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900/20 dark:to-blue-900/20 px-6 py-2 text-sm font-medium text-purple-700 dark:text-purple-300 mb-8",
                                children: [
                                    /*#__PURE__*/ _jsx(GraduationCap, {
                                        className: "mr-2 h-4 w-4"
                                    }),
                                    "Empowering the Next Generation"
                                ]
                            }),
                            /*#__PURE__*/ _jsxs("h1", {
                                className: "text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl",
                                children: [
                                    /*#__PURE__*/ _jsx("span", {
                                        className: "block",
                                        children: "Beyond the Binary"
                                    }),
                                    /*#__PURE__*/ _jsx("span", {
                                        className: "block bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent",
                                        children: "Fellowship"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ _jsx("p", {
                                className: "mx-auto mt-6 max-w-3xl text-lg leading-8 text-muted-foreground",
                                children: "A transformative journey for 9th–12th grade students, freshers, and passionate learners. Bridge the gap between learning and real-world building through mentorship, community, and hands-on experience."
                            }),
                            /*#__PURE__*/ _jsxs("div", {
                                className: "mt-10 flex items-center justify-center gap-x-6",
                                children: [
                                    /*#__PURE__*/ _jsxs(Button, {
                                        size: "lg",
                                        className: "bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700",
                                        children: [
                                            "Apply for Fellowship",
                                            /*#__PURE__*/ _jsx(ArrowRight, {
                                                className: "ml-2 h-4 w-4"
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ _jsx(Button, {
                                        variant: "outline",
                                        size: "lg",
                                        children: "Learn More"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ _jsx("div", {
                                className: "mt-8 text-center",
                                children: /*#__PURE__*/ _jsx("p", {
                                    className: "text-sm font-medium text-muted-foreground",
                                    children: "💡 Beyond the Binary isn't just a tagline — it's a journey you live."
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
                                    children: "ELAN 20' BuildVerse Fellowship"
                                }),
                                /*#__PURE__*/ _jsx("p", {
                                    className: "mt-6 text-lg leading-8 text-muted-foreground",
                                    children: "A comprehensive program designed to bridge the gap between learning and real-world building"
                                })
                            ]
                        }),
                        /*#__PURE__*/ _jsx("div", {
                            className: "mx-auto max-w-4xl mb-16",
                            children: /*#__PURE__*/ _jsx(Card, {
                                className: "border-0 shadow-xl bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-950/20 dark:to-blue-950/20",
                                children: /*#__PURE__*/ _jsxs(CardContent, {
                                    className: "pt-8",
                                    children: [
                                        /*#__PURE__*/ _jsx("div", {
                                            className: "text-center mb-8",
                                            children: /*#__PURE__*/ _jsxs("div", {
                                                className: "inline-flex items-center rounded-full bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 text-white font-semibold",
                                                children: [
                                                    /*#__PURE__*/ _jsx(Calendar, {
                                                        className: "mr-2 h-5 w-5"
                                                    }),
                                                    "20-Week Transformative Journey"
                                                ]
                                            })
                                        }),
                                        /*#__PURE__*/ _jsx("p", {
                                            className: "text-lg text-muted-foreground leading-relaxed text-center",
                                            children: "A program for 9th–12th grade students, freshers, and passionate learners, designed to bridge the gap between learning and real-world building through four carefully crafted phases."
                                        })
                                    ]
                                })
                            })
                        }),
                        /*#__PURE__*/ _jsxs("div", {
                            className: "relative",
                            children: [
                                /*#__PURE__*/ _jsx("div", {
                                    className: "absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-purple-600 to-blue-600 hidden lg:block"
                                }),
                                /*#__PURE__*/ _jsx("div", {
                                    className: "space-y-12",
                                    children: fellowshipPhases.map((phase, index)=>/*#__PURE__*/ _jsxs("div", {
                                            className: `flex items-center ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`,
                                            children: [
                                                /*#__PURE__*/ _jsx("div", {
                                                    className: "flex-1 lg:pr-8",
                                                    children: /*#__PURE__*/ _jsxs(Card, {
                                                        className: `border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${index % 2 === 0 ? 'lg:ml-auto lg:mr-8' : 'lg:mr-auto lg:ml-8'} max-w-md`,
                                                        children: [
                                                            /*#__PURE__*/ _jsx(CardHeader, {
                                                                children: /*#__PURE__*/ _jsxs("div", {
                                                                    className: "flex items-center space-x-3 mb-4",
                                                                    children: [
                                                                        /*#__PURE__*/ _jsx("div", {
                                                                            className: `flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${phase.color}`,
                                                                            children: /*#__PURE__*/ _jsx(phase.icon, {
                                                                                className: "h-6 w-6 text-white"
                                                                            })
                                                                        }),
                                                                        /*#__PURE__*/ _jsxs("div", {
                                                                            children: [
                                                                                /*#__PURE__*/ _jsx(CardTitle, {
                                                                                    className: "text-xl",
                                                                                    children: phase.name
                                                                                }),
                                                                                /*#__PURE__*/ _jsxs(Badge, {
                                                                                    variant: "outline",
                                                                                    children: [
                                                                                        /*#__PURE__*/ _jsx(Clock, {
                                                                                            className: "mr-1 h-3 w-3"
                                                                                        }),
                                                                                        phase.duration
                                                                                    ]
                                                                                })
                                                                            ]
                                                                        })
                                                                    ]
                                                                })
                                                            }),
                                                            /*#__PURE__*/ _jsxs(CardContent, {
                                                                children: [
                                                                    /*#__PURE__*/ _jsx("h3", {
                                                                        className: "font-semibold mb-2",
                                                                        children: phase.description
                                                                    }),
                                                                    /*#__PURE__*/ _jsx("p", {
                                                                        className: "text-muted-foreground text-sm leading-relaxed",
                                                                        children: phase.details
                                                                    })
                                                                ]
                                                            })
                                                        ]
                                                    })
                                                }),
                                                /*#__PURE__*/ _jsx("div", {
                                                    className: "hidden lg:flex items-center justify-center w-6 h-6 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full border-4 border-background shadow-lg z-10",
                                                    children: /*#__PURE__*/ _jsx("span", {
                                                        className: "text-white text-xs font-bold",
                                                        children: index + 1
                                                    })
                                                }),
                                                /*#__PURE__*/ _jsx("div", {
                                                    className: "flex-1 lg:pl-8"
                                                })
                                            ]
                                        }, phase.name))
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
                                    children: "Bootcamps & Workshops"
                                }),
                                /*#__PURE__*/ _jsx("p", {
                                    className: "mt-6 text-lg leading-8 text-muted-foreground",
                                    children: "Each bootcamp is practical, short, and impact-driven"
                                })
                            ]
                        }),
                        /*#__PURE__*/ _jsx("div", {
                            className: "grid grid-cols-1 lg:grid-cols-3 gap-8",
                            children: bootcamps.map((bootcamp)=>{
                                const Icon = bootcamp.icon;
                                return /*#__PURE__*/ _jsxs(Card, {
                                    className: "border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1",
                                    children: [
                                        /*#__PURE__*/ _jsxs(CardHeader, {
                                            children: [
                                                /*#__PURE__*/ _jsx("div", {
                                                    className: `flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br ${bootcamp.color} mb-4`,
                                                    children: /*#__PURE__*/ _jsx(Icon, {
                                                        className: "h-6 w-6 text-white"
                                                    })
                                                }),
                                                /*#__PURE__*/ _jsx(CardTitle, {
                                                    className: "text-lg leading-tight",
                                                    children: bootcamp.title
                                                }),
                                                /*#__PURE__*/ _jsx("p", {
                                                    className: "text-muted-foreground text-sm",
                                                    children: bootcamp.description
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsxs(CardContent, {
                                            className: "space-y-4",
                                            children: [
                                                /*#__PURE__*/ _jsxs("div", {
                                                    className: "flex items-center justify-between",
                                                    children: [
                                                        /*#__PURE__*/ _jsxs(Badge, {
                                                            variant: "secondary",
                                                            children: [
                                                                /*#__PURE__*/ _jsx(Clock, {
                                                                    className: "mr-1 h-3 w-3"
                                                                }),
                                                                bootcamp.duration
                                                            ]
                                                        }),
                                                        /*#__PURE__*/ _jsx(Badge, {
                                                            variant: "outline",
                                                            children: bootcamp.level
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ _jsxs("div", {
                                                    children: [
                                                        /*#__PURE__*/ _jsx("h4", {
                                                            className: "font-medium mb-2",
                                                            children: "What You'll Learn:"
                                                        }),
                                                        /*#__PURE__*/ _jsx("div", {
                                                            className: "space-y-1",
                                                            children: bootcamp.topics.map((topic)=>/*#__PURE__*/ _jsxs("div", {
                                                                    className: "flex items-center text-sm",
                                                                    children: [
                                                                        /*#__PURE__*/ _jsx(CheckCircle, {
                                                                            className: "h-3 w-3 text-green-500 mr-2 flex-shrink-0"
                                                                        }),
                                                                        topic
                                                                    ]
                                                                }, topic))
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ _jsxs(Button, {
                                                    variant: "outline",
                                                    className: "w-full",
                                                    children: [
                                                        "Register Now",
                                                        /*#__PURE__*/ _jsx(ArrowRight, {
                                                            className: "ml-2 h-3 w-3"
                                                        })
                                                    ]
                                                })
                                            ]
                                        })
                                    ]
                                }, bootcamp.title);
                            })
                        }),
                        /*#__PURE__*/ _jsxs("div", {
                            className: "text-center mt-12",
                            children: [
                                /*#__PURE__*/ _jsx("p", {
                                    className: "text-sm font-medium text-muted-foreground mb-4",
                                    children: "👉 Each bootcamp is practical, short, and impact-driven."
                                }),
                                /*#__PURE__*/ _jsxs(Button, {
                                    variant: "outline",
                                    size: "lg",
                                    children: [
                                        "View All Workshops",
                                        /*#__PURE__*/ _jsx(ArrowRight, {
                                            className: "ml-2 h-4 w-4"
                                        })
                                    ]
                                })
                            ]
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
                                    children: "Mentorship & Cohort Learning"
                                }),
                                /*#__PURE__*/ _jsx("p", {
                                    className: "mt-6 text-lg leading-8 text-muted-foreground",
                                    children: "We believe mentorship is the backbone of growth. Every learner at EAtek is paired with mentors, peers, and guides who create an ecosystem of support."
                                })
                            ]
                        }),
                        /*#__PURE__*/ _jsx("div", {
                            className: "grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16",
                            children: mentorshipTracks.map((track)=>{
                                const Icon = track.icon;
                                return /*#__PURE__*/ _jsxs(Card, {
                                    className: "border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1",
                                    children: [
                                        /*#__PURE__*/ _jsxs(CardHeader, {
                                            children: [
                                                /*#__PURE__*/ _jsx("div", {
                                                    className: `flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br ${track.color} mb-4`,
                                                    children: /*#__PURE__*/ _jsx(Icon, {
                                                        className: "h-6 w-6 text-white"
                                                    })
                                                }),
                                                /*#__PURE__*/ _jsx(CardTitle, {
                                                    className: "text-xl",
                                                    children: track.title
                                                }),
                                                /*#__PURE__*/ _jsx("p", {
                                                    className: "text-muted-foreground",
                                                    children: track.description
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsx(CardContent, {
                                            children: /*#__PURE__*/ _jsx("div", {
                                                className: "space-y-2",
                                                children: track.features.map((feature)=>/*#__PURE__*/ _jsxs("div", {
                                                        className: "flex items-center text-sm",
                                                        children: [
                                                            /*#__PURE__*/ _jsx(Heart, {
                                                                className: "h-3 w-3 text-red-500 mr-2 flex-shrink-0"
                                                            }),
                                                            feature
                                                        ]
                                                    }, feature))
                                            })
                                        })
                                    ]
                                }, track.title);
                            })
                        }),
                        /*#__PURE__*/ _jsx("div", {
                            className: "text-center",
                            children: /*#__PURE__*/ _jsx("div", {
                                className: "inline-flex items-center rounded-full bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-900/20 dark:to-blue-900/20 px-6 py-3",
                                children: /*#__PURE__*/ _jsx("span", {
                                    className: "text-sm font-medium text-purple-700 dark:text-purple-300",
                                    children: "👉 Learn together, grow together, thrive together."
                                })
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
                                    children: "Alumni Stories"
                                }),
                                /*#__PURE__*/ _jsx("p", {
                                    className: "mt-6 text-lg leading-8 text-muted-foreground",
                                    children: "Hear from our graduates who are now building the future"
                                })
                            ]
                        }),
                        /*#__PURE__*/ _jsx("div", {
                            className: "grid grid-cols-1 lg:grid-cols-2 gap-8",
                            children: testimonials.map((testimonial)=>/*#__PURE__*/ _jsx(Card, {
                                    className: "border-0 shadow-lg",
                                    children: /*#__PURE__*/ _jsxs(CardContent, {
                                        className: "pt-6",
                                        children: [
                                            /*#__PURE__*/ _jsx("div", {
                                                className: "flex items-center space-x-1 mb-4",
                                                children: [
                                                    ...Array(5)
                                                ].map((_, i)=>/*#__PURE__*/ _jsx(Star, {
                                                        className: "h-4 w-4 fill-yellow-400 text-yellow-400"
                                                    }, i))
                                            }),
                                            /*#__PURE__*/ _jsxs("blockquote", {
                                                className: "text-muted-foreground italic mb-6",
                                                children: [
                                                    '"',
                                                    testimonial.quote,
                                                    '"'
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center space-x-3",
                                                children: [
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: "h-12 w-12 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center",
                                                        children: /*#__PURE__*/ _jsx("span", {
                                                            className: "text-white font-semibold text-sm",
                                                            children: testimonial.name.split(' ').map((n)=>n[0]).join('')
                                                        })
                                                    }),
                                                    /*#__PURE__*/ _jsxs("div", {
                                                        children: [
                                                            /*#__PURE__*/ _jsx("div", {
                                                                className: "font-semibold",
                                                                children: testimonial.name
                                                            }),
                                                            /*#__PURE__*/ _jsx("div", {
                                                                className: "text-sm text-muted-foreground",
                                                                children: testimonial.role
                                                            }),
                                                            /*#__PURE__*/ _jsx("div", {
                                                                className: "text-xs text-muted-foreground",
                                                                children: testimonial.company
                                                            })
                                                        ]
                                                    })
                                                ]
                                            })
                                        ]
                                    })
                                }, testimonial.name))
                        })
                    ]
                })
            }),
            /*#__PURE__*/ _jsxs("section", {
                className: "relative overflow-hidden bg-gradient-to-br from-purple-600 via-blue-600 to-purple-800",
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
                                                "Applications Open Now"
                                            ]
                                        })
                                    }),
                                    /*#__PURE__*/ _jsx("h2", {
                                        className: "text-4xl font-bold tracking-tight text-white sm:text-5xl",
                                        children: "Ready to Go Beyond the Binary?"
                                    }),
                                    /*#__PURE__*/ _jsx("p", {
                                        className: "mx-auto mt-6 max-w-2xl text-lg leading-8 text-purple-100",
                                        children: "Join hundreds of passionate learners who are building the future through our fellowship programs, bootcamps, and mentorship opportunities."
                                    }),
                                    /*#__PURE__*/ _jsxs("div", {
                                        className: "mt-10 flex flex-col sm:flex-row items-center justify-center gap-4",
                                        children: [
                                            /*#__PURE__*/ _jsxs(Button, {
                                                size: "lg",
                                                className: "bg-white text-purple-600 hover:bg-purple-50 font-semibold px-8 py-3 text-lg",
                                                children: [
                                                    /*#__PURE__*/ _jsx(GraduationCap, {
                                                        className: "mr-2 h-5 w-5"
                                                    }),
                                                    "Apply for Fellowship"
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsxs(Button, {
                                                variant: "outline",
                                                size: "lg",
                                                className: "border-white/30 text-white hover:bg-white/10 px-8 py-3 text-lg",
                                                children: [
                                                    "Join a Bootcamp",
                                                    /*#__PURE__*/ _jsx(ArrowRight, {
                                                        className: "ml-2 h-5 w-5"
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ _jsxs("div", {
                                        className: "mt-8 flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-purple-100",
                                        children: [
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center",
                                                children: [
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: "h-2 w-2 rounded-full bg-green-400 mr-2"
                                                    }),
                                                    "Rolling Admissions"
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center",
                                                children: [
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: "h-2 w-2 rounded-full bg-yellow-400 mr-2"
                                                    }),
                                                    "Scholarship Available"
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center",
                                                children: [
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: "h-2 w-2 rounded-full bg-blue-400 mr-2"
                                                    }),
                                                    "Mentorship Included"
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

//# sourceMappingURL=Programs.js.map