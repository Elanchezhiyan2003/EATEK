import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Linkedin, Twitter, Github } from 'lucide-react';
const teamMembers = [
    {
        name: 'Alex Chen',
        role: 'Founder & CEO',
        bio: 'Visionary leader bridging education and technology with 8+ years in EdTech innovation.',
        image: '/api/placeholder/80/80',
        skills: [
            'Leadership',
            'EdTech',
            'Strategy'
        ],
        social: {
            linkedin: '#',
            twitter: '#',
            github: '#'
        }
    },
    {
        name: 'Priya Gupta',
        role: 'CTO & Co-founder',
        bio: 'Full-stack architect passionate about scalable solutions and mentoring young developers.',
        image: '/api/placeholder/80/80',
        skills: [
            'Full-Stack',
            'Architecture',
            'Mentoring'
        ],
        social: {
            linkedin: '#',
            twitter: '#',
            github: '#'
        }
    },
    {
        name: 'David Kim',
        role: 'Head of Design',
        bio: 'Creative director focused on human-centered design and emotional user experiences.',
        image: '/api/placeholder/80/80',
        skills: [
            'UI/UX',
            'Branding',
            'Creative Direction'
        ],
        social: {
            linkedin: '#',
            twitter: '#'
        }
    },
    {
        name: 'Sarah Johnson',
        role: 'Head of Programs',
        bio: 'Education specialist designing transformative learning experiences for the next generation.',
        image: '/api/placeholder/80/80',
        skills: [
            'Education',
            'Curriculum',
            'Mentorship'
        ],
        social: {
            linkedin: '#',
            twitter: '#'
        }
    }
];
export function TeamHighlight() {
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
                            children: "Meet Our Team"
                        }),
                        /*#__PURE__*/ _jsx("p", {
                            className: "mt-6 text-lg leading-8 text-muted-foreground",
                            children: "Passionate innovators, educators, and creators working together to build the future of technology and education."
                        })
                    ]
                }),
                /*#__PURE__*/ _jsx("div", {
                    className: "mx-auto mt-16 grid max-w-6xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4",
                    children: teamMembers.map((member)=>/*#__PURE__*/ _jsx(Card, {
                            className: "border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1",
                            children: /*#__PURE__*/ _jsxs(CardContent, {
                                className: "pt-6 text-center",
                                children: [
                                    /*#__PURE__*/ _jsxs(Avatar, {
                                        className: "mx-auto h-20 w-20 mb-4",
                                        children: [
                                            /*#__PURE__*/ _jsx(AvatarImage, {
                                                src: member.image,
                                                alt: member.name
                                            }),
                                            /*#__PURE__*/ _jsx(AvatarFallback, {
                                                className: "text-lg",
                                                children: member.name.split(' ').map((n)=>n[0]).join('')
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ _jsx("h3", {
                                        className: "font-semibold text-lg",
                                        children: member.name
                                    }),
                                    /*#__PURE__*/ _jsx("p", {
                                        className: "text-sm text-blue-600 font-medium mb-3",
                                        children: member.role
                                    }),
                                    /*#__PURE__*/ _jsx("p", {
                                        className: "text-sm text-muted-foreground mb-4 leading-relaxed",
                                        children: member.bio
                                    }),
                                    /*#__PURE__*/ _jsx("div", {
                                        className: "flex flex-wrap justify-center gap-1 mb-4",
                                        children: member.skills.map((skill)=>/*#__PURE__*/ _jsx(Badge, {
                                                variant: "secondary",
                                                className: "text-xs",
                                                children: skill
                                            }, skill))
                                    }),
                                    /*#__PURE__*/ _jsxs("div", {
                                        className: "flex justify-center space-x-3",
                                        children: [
                                            member.social.linkedin && /*#__PURE__*/ _jsx("a", {
                                                href: member.social.linkedin,
                                                className: "text-muted-foreground hover:text-blue-600 transition-colors",
                                                target: "_blank",
                                                rel: "noopener noreferrer",
                                                children: /*#__PURE__*/ _jsx(Linkedin, {
                                                    className: "h-4 w-4"
                                                })
                                            }),
                                            member.social.twitter && /*#__PURE__*/ _jsx("a", {
                                                href: member.social.twitter,
                                                className: "text-muted-foreground hover:text-blue-400 transition-colors",
                                                target: "_blank",
                                                rel: "noopener noreferrer",
                                                children: /*#__PURE__*/ _jsx(Twitter, {
                                                    className: "h-4 w-4"
                                                })
                                            }),
                                            member.social.github && /*#__PURE__*/ _jsx("a", {
                                                href: member.social.github,
                                                className: "text-muted-foreground hover:text-gray-900 dark:hover:text-white transition-colors",
                                                target: "_blank",
                                                rel: "noopener noreferrer",
                                                children: /*#__PURE__*/ _jsx(Github, {
                                                    className: "h-4 w-4"
                                                })
                                            })
                                        ]
                                    })
                                ]
                            })
                        }, member.name))
                }),
                /*#__PURE__*/ _jsx("div", {
                    className: "text-center mt-12",
                    children: /*#__PURE__*/ _jsx("div", {
                        className: "inline-flex items-center rounded-full bg-muted px-6 py-3",
                        children: /*#__PURE__*/ _jsxs("span", {
                            className: "text-sm font-medium",
                            children: [
                                "Want to join our team?",
                                /*#__PURE__*/ _jsx("a", {
                                    href: "/careers",
                                    className: "ml-2 text-blue-600 hover:text-blue-700 font-semibold",
                                    children: "View Open Positions →"
                                })
                            ]
                        })
                    })
                })
            ]
        })
    });
}

//# sourceMappingURL=TeamHighlight.js.map