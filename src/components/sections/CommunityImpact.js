import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star, Quote } from 'lucide-react';
const testimonials = [
    {
        name: 'Arjun Patel',
        role: 'ELAN 20 Alumni',
        company: 'Software Engineer at TechCorp',
        image: '/api/placeholder/40/40',
        content: 'The ELAN fellowship transformed my understanding of technology. The mentorship and real-world projects prepared me for my career in ways I never expected.',
        rating: 5
    },
    {
        name: 'Priya Sharma',
        role: 'Startup Founder',
        company: 'CEO at InnovateLab',
        image: '/api/placeholder/40/40',
        content: 'EAtek\'s approach to bridging education and technology is revolutionary. Their programs don\'t just teach skills - they inspire innovation.',
        rating: 5
    },
    {
        name: 'Rahul Kumar',
        role: 'Design Student',
        company: 'BuildVerse Participant',
        image: '/api/placeholder/40/40',
        content: 'The hands-on experience and mentorship I received helped me land my dream internship. EAtek truly cares about student success.',
        rating: 5
    }
];
const impactStats = [
    {
        label: 'Students Mentored',
        value: '500+',
        description: 'Across various programs'
    },
    {
        label: 'Projects Completed',
        value: '150+',
        description: 'Real-world applications'
    },
    {
        label: 'Partner Institutions',
        value: '25+',
        description: 'Educational collaborations'
    },
    {
        label: 'Success Stories',
        value: '200+',
        description: 'Career transformations'
    }
];
export function CommunityImpact() {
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
                            children: "Community & Impact"
                        }),
                        /*#__PURE__*/ _jsx("p", {
                            className: "mt-6 text-lg leading-8 text-muted-foreground",
                            children: "Building a community of innovators, creators, and changemakers who are shaping the future of technology and education."
                        })
                    ]
                }),
                /*#__PURE__*/ _jsx("div", {
                    className: "mx-auto mt-16 max-w-5xl",
                    children: /*#__PURE__*/ _jsx("div", {
                        className: "grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4",
                        children: impactStats.map((stat)=>/*#__PURE__*/ _jsx(Card, {
                                className: "text-center border-0 shadow-md",
                                children: /*#__PURE__*/ _jsxs(CardContent, {
                                    className: "pt-6",
                                    children: [
                                        /*#__PURE__*/ _jsx("div", {
                                            className: "text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent",
                                            children: stat.value
                                        }),
                                        /*#__PURE__*/ _jsx("div", {
                                            className: "mt-2 font-medium",
                                            children: stat.label
                                        }),
                                        /*#__PURE__*/ _jsx("div", {
                                            className: "mt-1 text-sm text-muted-foreground",
                                            children: stat.description
                                        })
                                    ]
                                })
                            }, stat.label))
                    })
                }),
                /*#__PURE__*/ _jsxs("div", {
                    className: "mx-auto mt-20 max-w-6xl",
                    children: [
                        /*#__PURE__*/ _jsx("h3", {
                            className: "text-2xl font-bold text-center mb-12",
                            children: "What Our Community Says"
                        }),
                        /*#__PURE__*/ _jsx("div", {
                            className: "grid grid-cols-1 gap-8 lg:grid-cols-3",
                            children: testimonials.map((testimonial)=>/*#__PURE__*/ _jsx(Card, {
                                    className: "border-0 shadow-lg",
                                    children: /*#__PURE__*/ _jsxs(CardContent, {
                                        className: "pt-6",
                                        children: [
                                            /*#__PURE__*/ _jsx("div", {
                                                className: "flex items-center space-x-1 mb-4",
                                                children: [
                                                    ...Array(testimonial.rating)
                                                ].map((_, i)=>/*#__PURE__*/ _jsx(Star, {
                                                        className: "h-4 w-4 fill-yellow-400 text-yellow-400"
                                                    }, i))
                                            }),
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "relative",
                                                children: [
                                                    /*#__PURE__*/ _jsx(Quote, {
                                                        className: "absolute -top-2 -left-2 h-8 w-8 text-muted-foreground/20"
                                                    }),
                                                    /*#__PURE__*/ _jsxs("p", {
                                                        className: "text-muted-foreground italic pl-6",
                                                        children: [
                                                            '"',
                                                            testimonial.content,
                                                            '"'
                                                        ]
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center space-x-3 mt-6",
                                                children: [
                                                    /*#__PURE__*/ _jsxs(Avatar, {
                                                        children: [
                                                            /*#__PURE__*/ _jsx(AvatarImage, {
                                                                src: testimonial.image,
                                                                alt: testimonial.name
                                                            }),
                                                            /*#__PURE__*/ _jsx(AvatarFallback, {
                                                                children: testimonial.name.split(' ').map((n)=>n[0]).join('')
                                                            })
                                                        ]
                                                    }),
                                                    /*#__PURE__*/ _jsxs("div", {
                                                        children: [
                                                            /*#__PURE__*/ _jsx("div", {
                                                                className: "font-medium",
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
            ]
        })
    });
}

//# sourceMappingURL=CommunityImpact.js.map