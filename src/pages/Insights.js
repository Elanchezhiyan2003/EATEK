import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BookOpen, TrendingUp, FileText, Newspaper, ArrowRight, Calendar, User, Eye, Download, ExternalLink, Clock, Tag, BarChart3, Sparkles, Mail } from 'lucide-react';
const blogPosts = [
    {
        title: 'Beyond the Binary: Redefining Education in the Digital Age',
        excerpt: 'How we\'re bridging the gap between traditional learning and modern skill development through community-driven education.',
        author: 'Elanchezhiyan Mahendiran',
        date: '2024-12-15',
        readTime: '8 min read',
        views: '2.3k',
        tags: [
            'Education',
            'Innovation',
            'Community'
        ],
        category: 'Thought Leadership',
        image: '/api/placeholder/400/240'
    },
    {
        title: 'The Art of SaaS: Building Products with Soul',
        excerpt: 'Why successful SaaS products need more than just features — they need emotional connection and meaningful user experiences.',
        author: 'Asmiya Bincy',
        date: '2024-12-10',
        readTime: '6 min read',
        views: '1.8k',
        tags: [
            'SaaS',
            'Design',
            'Product'
        ],
        category: 'Product',
        image: '/api/placeholder/400/240'
    },
    {
        title: 'Open Source as a Learning Philosophy',
        excerpt: 'How contributing to open source projects accelerates learning and builds stronger developer communities.',
        author: 'Dev Team',
        date: '2024-12-05',
        readTime: '5 min read',
        views: '1.5k',
        tags: [
            'Open Source',
            'Learning',
            'Community'
        ],
        category: 'Technology',
        image: '/api/placeholder/400/240'
    },
    {
        title: 'AI in Education: Human-Centric Automation',
        excerpt: 'Exploring how AI can enhance learning experiences without replacing the human element in education.',
        author: 'Research Team',
        date: '2024-11-28',
        readTime: '10 min read',
        views: '3.1k',
        tags: [
            'AI',
            'Education',
            'Automation'
        ],
        category: 'Research',
        image: '/api/placeholder/400/240'
    }
];
const caseStudies = [
    {
        title: 'Transforming Rural Education with Custom LMS',
        client: 'Vidya Foundation',
        challenge: 'Reaching 10,000+ students across remote villages with limited internet connectivity',
        solution: 'Custom offline-first LMS with mobile-responsive design and local language support',
        results: [
            '95% student engagement rate',
            '40% improvement in learning outcomes',
            '60% reduction in dropout rates'
        ],
        timeline: '6 months',
        category: 'Education',
        image: '/api/placeholder/300/200'
    },
    {
        title: 'Scaling Creative Commerce Platform',
        client: 'ArtisanHub',
        challenge: 'Building a marketplace for 5,000+ artists to sell digital and physical artwork',
        solution: 'Full-stack marketplace with payment integration, NFT support, and community features',
        results: [
            '₹50L+ in artist earnings',
            '25,000+ active buyers',
            '99.9% platform uptime'
        ],
        timeline: '8 months',
        category: 'Commerce',
        image: '/api/placeholder/300/200'
    },
    {
        title: 'Enterprise Automation Success',
        client: 'TechCorp Industries',
        challenge: 'Automating complex workflows across 15 departments with 500+ employees',
        solution: 'Custom automation platform with AI-powered decision making and real-time analytics',
        results: [
            '70% reduction in manual tasks',
            '₹2Cr+ annual cost savings',
            '85% employee satisfaction'
        ],
        timeline: '12 months',
        category: 'Enterprise',
        image: '/api/placeholder/300/200'
    }
];
const whitepapers = [
    {
        title: 'The Future of Creative Commerce: NFTs and Digital Ownership',
        description: 'A comprehensive analysis of how blockchain technology is reshaping creative industries and empowering artists.',
        pages: '32 pages',
        downloads: '1.2k',
        category: 'Research',
        publishDate: '2024-11-15'
    },
    {
        title: 'Community-Driven Learning: A New Educational Paradigm',
        description: 'Research on peer-to-peer learning models and their effectiveness in skill development and knowledge retention.',
        pages: '28 pages',
        downloads: '890',
        category: 'Education',
        publishDate: '2024-10-20'
    },
    {
        title: 'Human-Centric AI: Building Technology That Serves People',
        description: 'Guidelines and frameworks for developing AI systems that enhance rather than replace human capabilities.',
        pages: '24 pages',
        downloads: '756',
        category: 'Technology',
        publishDate: '2024-09-30'
    }
];
const newsUpdates = [
    {
        title: 'EAtek Launches ELAN 20\' BuildVerse Fellowship',
        summary: 'New 20-week program designed to bridge the gap between learning and real-world building for students.',
        date: '2024-12-01',
        type: 'Program Launch'
    },
    {
        title: 'Portli Reaches 10,000+ Active Users',
        summary: 'Our portfolio SaaS platform celebrates a major milestone with growing creator community.',
        date: '2024-11-25',
        type: 'Product Milestone'
    },
    {
        title: 'FlowBox Beta Opens to Public',
        summary: 'Automation platform now available for beta testing with enhanced workflow builder and integrations.',
        date: '2024-11-20',
        type: 'Product Update'
    },
    {
        title: 'EAtek Contributes to React Open Source',
        summary: 'Our team contributes significant improvements to React ecosystem, benefiting millions of developers.',
        date: '2024-11-15',
        type: 'Community'
    }
];
export default function Insights() {
    return /*#__PURE__*/ _jsxs("div", {
        className: "min-h-screen",
        children: [
            /*#__PURE__*/ _jsx("section", {
                className: "relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-indigo-950/20 dark:via-background dark:to-purple-950/20",
                children: /*#__PURE__*/ _jsx("div", {
                    className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
                    children: /*#__PURE__*/ _jsxs("div", {
                        className: "relative py-24 sm:py-32 text-center",
                        children: [
                            /*#__PURE__*/ _jsxs("div", {
                                className: "inline-flex items-center rounded-full bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/20 dark:to-purple-900/20 px-6 py-2 text-sm font-medium text-indigo-700 dark:text-indigo-300 mb-8",
                                children: [
                                    /*#__PURE__*/ _jsx(BookOpen, {
                                        className: "mr-2 h-4 w-4"
                                    }),
                                    "Knowledge That Transforms"
                                ]
                            }),
                            /*#__PURE__*/ _jsxs("h1", {
                                className: "text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl",
                                children: [
                                    /*#__PURE__*/ _jsx("span", {
                                        className: "block",
                                        children: "Ideas That Shape"
                                    }),
                                    /*#__PURE__*/ _jsx("span", {
                                        className: "block bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent",
                                        children: "Tomorrow"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ _jsx("p", {
                                className: "mx-auto mt-6 max-w-3xl text-lg leading-8 text-muted-foreground",
                                children: "Articles, essays, and stories that go beyond trends — exploring the intersection of Education, Art, Technology, and Emotion. Knowledge grows when shared, and every insight becomes a stepping stone for innovation."
                            }),
                            /*#__PURE__*/ _jsxs("div", {
                                className: "mt-10 flex items-center justify-center gap-x-6",
                                children: [
                                    /*#__PURE__*/ _jsxs(Button, {
                                        size: "lg",
                                        className: "bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700",
                                        children: [
                                            "Explore Articles",
                                            /*#__PURE__*/ _jsx(ArrowRight, {
                                                className: "ml-2 h-4 w-4"
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ _jsxs(Button, {
                                        variant: "outline",
                                        size: "lg",
                                        children: [
                                            /*#__PURE__*/ _jsx(Mail, {
                                                className: "mr-2 h-4 w-4"
                                            }),
                                            "Subscribe"
                                        ]
                                    })
                                ]
                            }),
                            /*#__PURE__*/ _jsx("div", {
                                className: "mt-8 text-center",
                                children: /*#__PURE__*/ _jsx("p", {
                                    className: "text-sm font-medium text-muted-foreground",
                                    children: "👉 Insights isn't just content — it's the evolving voice of EAtek."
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
                                    children: "Blog & Thought Leadership"
                                }),
                                /*#__PURE__*/ _jsx("p", {
                                    className: "mt-6 text-lg leading-8 text-muted-foreground",
                                    children: "Not just tech updates — but soulful narratives that inspire learners, creators, and innovators."
                                })
                            ]
                        }),
                        /*#__PURE__*/ _jsx("div", {
                            className: "grid grid-cols-1 lg:grid-cols-2 gap-8",
                            children: blogPosts.map((post)=>/*#__PURE__*/ _jsxs(Card, {
                                    className: "border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden",
                                    children: [
                                        /*#__PURE__*/ _jsx("div", {
                                            className: "aspect-video bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-900/20 dark:to-purple-900/20 flex items-center justify-center",
                                            children: /*#__PURE__*/ _jsx(BookOpen, {
                                                className: "h-12 w-12 text-indigo-600"
                                            })
                                        }),
                                        /*#__PURE__*/ _jsxs(CardHeader, {
                                            children: [
                                                /*#__PURE__*/ _jsxs("div", {
                                                    className: "flex items-center justify-between mb-2",
                                                    children: [
                                                        /*#__PURE__*/ _jsx(Badge, {
                                                            variant: "secondary",
                                                            children: post.category
                                                        }),
                                                        /*#__PURE__*/ _jsxs("div", {
                                                            className: "flex items-center text-sm text-muted-foreground",
                                                            children: [
                                                                /*#__PURE__*/ _jsx(Eye, {
                                                                    className: "h-3 w-3 mr-1"
                                                                }),
                                                                post.views
                                                            ]
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ _jsx(CardTitle, {
                                                    className: "text-xl leading-tight hover:text-indigo-600 transition-colors",
                                                    children: post.title
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsxs(CardContent, {
                                            className: "space-y-4",
                                            children: [
                                                /*#__PURE__*/ _jsx("p", {
                                                    className: "text-muted-foreground leading-relaxed",
                                                    children: post.excerpt
                                                }),
                                                /*#__PURE__*/ _jsx("div", {
                                                    className: "flex flex-wrap gap-2",
                                                    children: post.tags.map((tag)=>/*#__PURE__*/ _jsxs(Badge, {
                                                            variant: "outline",
                                                            className: "text-xs",
                                                            children: [
                                                                /*#__PURE__*/ _jsx(Tag, {
                                                                    className: "h-2 w-2 mr-1"
                                                                }),
                                                                tag
                                                            ]
                                                        }, tag))
                                                }),
                                                /*#__PURE__*/ _jsxs("div", {
                                                    className: "flex items-center justify-between pt-4 border-t",
                                                    children: [
                                                        /*#__PURE__*/ _jsxs("div", {
                                                            className: "flex items-center space-x-2",
                                                            children: [
                                                                /*#__PURE__*/ _jsx("div", {
                                                                    className: "h-8 w-8 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center",
                                                                    children: /*#__PURE__*/ _jsx(User, {
                                                                        className: "h-4 w-4 text-white"
                                                                    })
                                                                }),
                                                                /*#__PURE__*/ _jsxs("div", {
                                                                    children: [
                                                                        /*#__PURE__*/ _jsx("div", {
                                                                            className: "text-sm font-medium",
                                                                            children: post.author
                                                                        }),
                                                                        /*#__PURE__*/ _jsxs("div", {
                                                                            className: "text-xs text-muted-foreground flex items-center",
                                                                            children: [
                                                                                /*#__PURE__*/ _jsx(Calendar, {
                                                                                    className: "h-3 w-3 mr-1"
                                                                                }),
                                                                                new Date(post.date).toLocaleDateString(),
                                                                                /*#__PURE__*/ _jsx(Clock, {
                                                                                    className: "h-3 w-3 ml-2 mr-1"
                                                                                }),
                                                                                post.readTime
                                                                            ]
                                                                        })
                                                                    ]
                                                                })
                                                            ]
                                                        }),
                                                        /*#__PURE__*/ _jsxs(Button, {
                                                            variant: "ghost",
                                                            size: "sm",
                                                            children: [
                                                                "Read More",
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
                                }, post.title))
                        }),
                        /*#__PURE__*/ _jsx("div", {
                            className: "text-center mt-12",
                            children: /*#__PURE__*/ _jsxs(Button, {
                                variant: "outline",
                                size: "lg",
                                children: [
                                    "View All Articles",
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
                className: "py-24 sm:py-32 bg-muted/30",
                children: /*#__PURE__*/ _jsxs("div", {
                    className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
                    children: [
                        /*#__PURE__*/ _jsxs("div", {
                            className: "mx-auto max-w-2xl text-center mb-16",
                            children: [
                                /*#__PURE__*/ _jsx("h2", {
                                    className: "text-3xl font-bold tracking-tight sm:text-4xl",
                                    children: "Case Studies"
                                }),
                                /*#__PURE__*/ _jsx("p", {
                                    className: "mt-6 text-lg leading-8 text-muted-foreground",
                                    children: "Real-world stories of how EAtek solutions empower education, commerce, and communities. From fellowship projects to SaaS deployments — every success becomes a shared blueprint."
                                })
                            ]
                        }),
                        /*#__PURE__*/ _jsx("div", {
                            className: "grid grid-cols-1 lg:grid-cols-3 gap-8",
                            children: caseStudies.map((study)=>/*#__PURE__*/ _jsxs(Card, {
                                    className: "border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1",
                                    children: [
                                        /*#__PURE__*/ _jsx("div", {
                                            className: "aspect-video bg-gradient-to-br from-gray-100 to-blue-100 dark:from-gray-900/20 dark:to-blue-900/20 flex items-center justify-center",
                                            children: /*#__PURE__*/ _jsx(BarChart3, {
                                                className: "h-12 w-12 text-blue-600"
                                            })
                                        }),
                                        /*#__PURE__*/ _jsxs(CardHeader, {
                                            children: [
                                                /*#__PURE__*/ _jsxs("div", {
                                                    className: "flex items-center justify-between mb-2",
                                                    children: [
                                                        /*#__PURE__*/ _jsx(Badge, {
                                                            variant: "secondary",
                                                            children: study.category
                                                        }),
                                                        /*#__PURE__*/ _jsx("div", {
                                                            className: "text-xs text-muted-foreground",
                                                            children: study.timeline
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ _jsx(CardTitle, {
                                                    className: "text-lg leading-tight",
                                                    children: study.title
                                                }),
                                                /*#__PURE__*/ _jsx("p", {
                                                    className: "text-sm font-medium text-blue-600",
                                                    children: study.client
                                                })
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsxs(CardContent, {
                                            className: "space-y-4",
                                            children: [
                                                /*#__PURE__*/ _jsxs("div", {
                                                    children: [
                                                        /*#__PURE__*/ _jsx("h4", {
                                                            className: "font-medium text-sm text-muted-foreground mb-1",
                                                            children: "Challenge"
                                                        }),
                                                        /*#__PURE__*/ _jsx("p", {
                                                            className: "text-sm",
                                                            children: study.challenge
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ _jsxs("div", {
                                                    children: [
                                                        /*#__PURE__*/ _jsx("h4", {
                                                            className: "font-medium text-sm text-muted-foreground mb-1",
                                                            children: "Solution"
                                                        }),
                                                        /*#__PURE__*/ _jsx("p", {
                                                            className: "text-sm",
                                                            children: study.solution
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ _jsxs("div", {
                                                    children: [
                                                        /*#__PURE__*/ _jsx("h4", {
                                                            className: "font-medium text-sm text-muted-foreground mb-2",
                                                            children: "Key Results"
                                                        }),
                                                        /*#__PURE__*/ _jsx("div", {
                                                            className: "space-y-1",
                                                            children: study.results.map((result)=>/*#__PURE__*/ _jsxs("div", {
                                                                    className: "flex items-center text-sm",
                                                                    children: [
                                                                        /*#__PURE__*/ _jsx(TrendingUp, {
                                                                            className: "h-3 w-3 text-green-500 mr-2 flex-shrink-0"
                                                                        }),
                                                                        result
                                                                    ]
                                                                }, result))
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ _jsxs(Button, {
                                                    variant: "outline",
                                                    className: "w-full",
                                                    children: [
                                                        /*#__PURE__*/ _jsx(ExternalLink, {
                                                            className: "mr-2 h-3 w-3"
                                                        }),
                                                        "Read Full Case Study"
                                                    ]
                                                })
                                            ]
                                        })
                                    ]
                                }, study.title))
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
                                    children: "Research & Whitepapers"
                                }),
                                /*#__PURE__*/ _jsx("p", {
                                    className: "mt-6 text-lg leading-8 text-muted-foreground",
                                    children: "In-depth explorations of emerging technologies, creative commerce, and educational innovation. EAtek research is where academic depth meets practical application."
                                })
                            ]
                        }),
                        /*#__PURE__*/ _jsx("div", {
                            className: "grid grid-cols-1 md:grid-cols-3 gap-6",
                            children: whitepapers.map((paper)=>/*#__PURE__*/ _jsx(Card, {
                                    className: "border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1",
                                    children: /*#__PURE__*/ _jsxs(CardContent, {
                                        className: "pt-6",
                                        children: [
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center justify-between mb-4",
                                                children: [
                                                    /*#__PURE__*/ _jsx(Badge, {
                                                        variant: "outline",
                                                        children: paper.category
                                                    }),
                                                    /*#__PURE__*/ _jsxs("div", {
                                                        className: "flex items-center text-sm text-muted-foreground",
                                                        children: [
                                                            /*#__PURE__*/ _jsx(Download, {
                                                                className: "h-3 w-3 mr-1"
                                                            }),
                                                            paper.downloads
                                                        ]
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsx("div", {
                                                className: "flex items-center justify-center h-16 w-16 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 mb-4",
                                                children: /*#__PURE__*/ _jsx(FileText, {
                                                    className: "h-8 w-8 text-white"
                                                })
                                            }),
                                            /*#__PURE__*/ _jsx("h3", {
                                                className: "font-semibold text-lg mb-3 leading-tight",
                                                children: paper.title
                                            }),
                                            /*#__PURE__*/ _jsx("p", {
                                                className: "text-sm text-muted-foreground mb-4 leading-relaxed",
                                                children: paper.description
                                            }),
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center justify-between text-xs text-muted-foreground mb-4",
                                                children: [
                                                    /*#__PURE__*/ _jsx("span", {
                                                        children: paper.pages
                                                    }),
                                                    /*#__PURE__*/ _jsx("span", {
                                                        children: new Date(paper.publishDate).toLocaleDateString()
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsxs(Button, {
                                                variant: "outline",
                                                className: "w-full",
                                                children: [
                                                    /*#__PURE__*/ _jsx(Download, {
                                                        className: "mr-2 h-3 w-3"
                                                    }),
                                                    "Download PDF"
                                                ]
                                            })
                                        ]
                                    })
                                }, paper.title))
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
                                    children: "News & Updates"
                                }),
                                /*#__PURE__*/ _jsx("p", {
                                    className: "mt-6 text-lg leading-8 text-muted-foreground",
                                    children: "The latest from our ecosystem — product launches, fellowship highlights, and community milestones. Every update is an invitation to grow with us."
                                })
                            ]
                        }),
                        /*#__PURE__*/ _jsx("div", {
                            className: "grid grid-cols-1 md:grid-cols-2 gap-6",
                            children: newsUpdates.map((news)=>/*#__PURE__*/ _jsx(Card, {
                                    className: "border-0 shadow-md hover:shadow-lg transition-shadow",
                                    children: /*#__PURE__*/ _jsxs(CardContent, {
                                        className: "pt-6",
                                        children: [
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center justify-between mb-3",
                                                children: [
                                                    /*#__PURE__*/ _jsx(Badge, {
                                                        variant: "secondary",
                                                        children: news.type
                                                    }),
                                                    /*#__PURE__*/ _jsxs("div", {
                                                        className: "text-xs text-muted-foreground flex items-center",
                                                        children: [
                                                            /*#__PURE__*/ _jsx(Calendar, {
                                                                className: "h-3 w-3 mr-1"
                                                            }),
                                                            new Date(news.date).toLocaleDateString()
                                                        ]
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsx("h3", {
                                                className: "font-semibold text-lg mb-2",
                                                children: news.title
                                            }),
                                            /*#__PURE__*/ _jsx("p", {
                                                className: "text-sm text-muted-foreground leading-relaxed",
                                                children: news.summary
                                            })
                                        ]
                                    })
                                }, news.title))
                        }),
                        /*#__PURE__*/ _jsx("div", {
                            className: "text-center mt-12",
                            children: /*#__PURE__*/ _jsxs(Button, {
                                variant: "outline",
                                size: "lg",
                                children: [
                                    /*#__PURE__*/ _jsx(Newspaper, {
                                        className: "mr-2 h-4 w-4"
                                    }),
                                    "View All Updates"
                                ]
                            })
                        })
                    ]
                })
            }),
            /*#__PURE__*/ _jsxs("section", {
                className: "relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-800",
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
                                                /*#__PURE__*/ _jsx(Sparkles, {
                                                    className: "mr-2 h-4 w-4"
                                                }),
                                                "Stay Updated"
                                            ]
                                        })
                                    }),
                                    /*#__PURE__*/ _jsx("h2", {
                                        className: "text-4xl font-bold tracking-tight text-white sm:text-5xl",
                                        children: "Never Miss an Insight"
                                    }),
                                    /*#__PURE__*/ _jsx("p", {
                                        className: "mx-auto mt-6 max-w-2xl text-lg leading-8 text-indigo-100",
                                        children: "Subscribe to our newsletter and get the latest articles, case studies, and research delivered directly to your inbox. Join thousands of learners and innovators."
                                    }),
                                    /*#__PURE__*/ _jsxs("div", {
                                        className: "mt-10 flex flex-col sm:flex-row items-center justify-center gap-4",
                                        children: [
                                            /*#__PURE__*/ _jsxs(Button, {
                                                size: "lg",
                                                className: "bg-white text-indigo-600 hover:bg-indigo-50 font-semibold px-8 py-3 text-lg",
                                                children: [
                                                    /*#__PURE__*/ _jsx(Mail, {
                                                        className: "mr-2 h-5 w-5"
                                                    }),
                                                    "Subscribe to Newsletter"
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsxs(Button, {
                                                variant: "outline",
                                                size: "lg",
                                                className: "border-white/30 text-white hover:bg-white/10 px-8 py-3 text-lg",
                                                children: [
                                                    /*#__PURE__*/ _jsx(BookOpen, {
                                                        className: "mr-2 h-5 w-5"
                                                    }),
                                                    "Browse Archive"
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ _jsxs("div", {
                                        className: "mt-8 flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-indigo-100",
                                        children: [
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center",
                                                children: [
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: "h-2 w-2 rounded-full bg-green-400 mr-2"
                                                    }),
                                                    "Weekly insights"
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center",
                                                children: [
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: "h-2 w-2 rounded-full bg-yellow-400 mr-2"
                                                    }),
                                                    "No spam, ever"
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center",
                                                children: [
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: "h-2 w-2 rounded-full bg-purple-400 mr-2"
                                                    }),
                                                    "Unsubscribe anytime"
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

//# sourceMappingURL=Insights.js.map