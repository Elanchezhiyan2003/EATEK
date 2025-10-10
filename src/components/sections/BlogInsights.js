import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, ArrowRight, TrendingUp } from 'lucide-react';
const blogPosts = [
    {
        title: 'The Future of EdTech: Beyond Traditional Learning',
        excerpt: 'Exploring how technology is reshaping education and creating new opportunities for personalized learning experiences.',
        category: 'Education',
        readTime: '5 min read',
        date: '2024-01-15',
        image: '/api/placeholder/400/200',
        trending: true
    },
    {
        title: 'Building Scalable SaaS: Lessons from FlowBox',
        excerpt: 'Technical insights and architectural decisions that helped us build a robust automation platform.',
        category: 'Technology',
        readTime: '8 min read',
        date: '2024-01-10',
        image: '/api/placeholder/400/200',
        trending: false
    },
    {
        title: 'Design Thinking in Creative Commerce',
        excerpt: 'How we approach user experience design for creative platforms and the importance of emotional connection.',
        category: 'Design',
        readTime: '6 min read',
        date: '2024-01-05',
        image: '/api/placeholder/400/200',
        trending: true
    }
];
const categories = [
    'All',
    'Technology',
    'Education',
    'Design',
    'Innovation'
];
export function BlogInsights() {
    return /*#__PURE__*/ _jsx("section", {
        className: "py-24 sm:py-32 bg-muted/30",
        children: /*#__PURE__*/ _jsxs("div", {
            className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
            children: [
                /*#__PURE__*/ _jsxs("div", {
                    className: "mx-auto max-w-2xl text-center",
                    children: [
                        /*#__PURE__*/ _jsx("h2", {
                            className: "text-3xl font-bold tracking-tight sm:text-4xl",
                            children: "Insights & Blog"
                        }),
                        /*#__PURE__*/ _jsx("p", {
                            className: "mt-6 text-lg leading-8 text-muted-foreground",
                            children: "Thoughts, insights, and stories from our journey in technology, education, and innovation."
                        })
                    ]
                }),
                /*#__PURE__*/ _jsx("div", {
                    className: "flex justify-center mt-12",
                    children: /*#__PURE__*/ _jsx("div", {
                        className: "flex flex-wrap gap-2",
                        children: categories.map((category)=>/*#__PURE__*/ _jsx(Button, {
                                variant: category === 'All' ? 'default' : 'outline',
                                size: "sm",
                                className: category === 'All' ? 'bg-gradient-to-r from-blue-600 to-purple-600' : '',
                                children: category
                            }, category))
                    })
                }),
                /*#__PURE__*/ _jsx("div", {
                    className: "mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-3",
                    children: blogPosts.map((post)=>/*#__PURE__*/ _jsxs(Card, {
                            className: "border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden",
                            children: [
                                /*#__PURE__*/ _jsxs("div", {
                                    className: "relative",
                                    children: [
                                        /*#__PURE__*/ _jsx("div", {
                                            className: "aspect-video bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20"
                                        }),
                                        post.trending && /*#__PURE__*/ _jsxs(Badge, {
                                            className: "absolute top-3 left-3 bg-gradient-to-r from-orange-500 to-red-500",
                                            children: [
                                                /*#__PURE__*/ _jsx(TrendingUp, {
                                                    className: "mr-1 h-3 w-3"
                                                }),
                                                "Trending"
                                            ]
                                        }),
                                        /*#__PURE__*/ _jsx(Badge, {
                                            variant: "secondary",
                                            className: "absolute top-3 right-3",
                                            children: post.category
                                        })
                                    ]
                                }),
                                /*#__PURE__*/ _jsx(CardHeader, {
                                    className: "pb-3",
                                    children: /*#__PURE__*/ _jsx("h3", {
                                        className: "font-semibold text-lg leading-tight hover:text-blue-600 transition-colors cursor-pointer",
                                        children: post.title
                                    })
                                }),
                                /*#__PURE__*/ _jsxs(CardContent, {
                                    className: "space-y-4",
                                    children: [
                                        /*#__PURE__*/ _jsx("p", {
                                            className: "text-muted-foreground text-sm leading-relaxed",
                                            children: post.excerpt
                                        }),
                                        /*#__PURE__*/ _jsx("div", {
                                            className: "flex items-center justify-between text-xs text-muted-foreground",
                                            children: /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center space-x-3",
                                                children: [
                                                    /*#__PURE__*/ _jsxs("div", {
                                                        className: "flex items-center",
                                                        children: [
                                                            /*#__PURE__*/ _jsx(Calendar, {
                                                                className: "mr-1 h-3 w-3"
                                                            }),
                                                            new Date(post.date).toLocaleDateString('en-US', {
                                                                month: 'short',
                                                                day: 'numeric'
                                                            })
                                                        ]
                                                    }),
                                                    /*#__PURE__*/ _jsxs("div", {
                                                        className: "flex items-center",
                                                        children: [
                                                            /*#__PURE__*/ _jsx(Clock, {
                                                                className: "mr-1 h-3 w-3"
                                                            }),
                                                            post.readTime
                                                        ]
                                                    })
                                                ]
                                            })
                                        }),
                                        /*#__PURE__*/ _jsxs(Button, {
                                            variant: "ghost",
                                            size: "sm",
                                            className: "w-full justify-between group",
                                            children: [
                                                "Read More",
                                                /*#__PURE__*/ _jsx(ArrowRight, {
                                                    className: "h-3 w-3 transition-transform group-hover:translate-x-1"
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
    });
}

//# sourceMappingURL=BlogInsights.js.map