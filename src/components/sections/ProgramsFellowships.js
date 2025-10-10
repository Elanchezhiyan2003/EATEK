import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, Users, Rocket, Award, ArrowRight, Calendar } from 'lucide-react';
const phases = [
    {
        name: 'Ignition',
        description: 'Foundation building and skill development',
        duration: '2 weeks'
    },
    {
        name: 'Cohort',
        description: 'Collaborative learning and project work',
        duration: '4 weeks'
    },
    {
        name: 'BuildVerse',
        description: 'Real-world project development',
        duration: '6 weeks'
    },
    {
        name: 'Internship',
        description: 'Professional experience and mentorship',
        duration: '8 weeks'
    }
];
const benefits = [
    'Industry-standard project experience',
    'One-on-one mentorship',
    'Certificate of completion',
    'Internship opportunities',
    'Alumni network access',
    'Portfolio development'
];
export function ProgramsFellowships() {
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
                            children: "Programs & Fellowships"
                        }),
                        /*#__PURE__*/ _jsx("p", {
                            className: "mt-6 text-lg leading-8 text-muted-foreground",
                            children: "Empowering the next generation through structured learning, mentorship, and real-world project experience."
                        })
                    ]
                }),
                /*#__PURE__*/ _jsx("div", {
                    className: "mx-auto mt-16 max-w-6xl",
                    children: /*#__PURE__*/ _jsxs(Card, {
                        className: "border-0 shadow-xl bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20",
                        children: [
                            /*#__PURE__*/ _jsxs(CardHeader, {
                                className: "text-center pb-8",
                                children: [
                                    /*#__PURE__*/ _jsx("div", {
                                        className: "mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-purple-600",
                                        children: /*#__PURE__*/ _jsx(GraduationCap, {
                                            className: "h-8 w-8 text-white"
                                        })
                                    }),
                                    /*#__PURE__*/ _jsx(CardTitle, {
                                        className: "text-2xl",
                                        children: "ELAN 20' BuildVerse Fellowship"
                                    }),
                                    /*#__PURE__*/ _jsx("p", {
                                        className: "text-muted-foreground",
                                        children: "A comprehensive 20-week program designed for students in grades 9-12 and college freshers"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ _jsxs(CardContent, {
                                className: "space-y-8",
                                children: [
                                    /*#__PURE__*/ _jsxs("div", {
                                        children: [
                                            /*#__PURE__*/ _jsxs("h3", {
                                                className: "text-lg font-semibold mb-4 flex items-center",
                                                children: [
                                                    /*#__PURE__*/ _jsx(Rocket, {
                                                        className: "mr-2 h-5 w-5"
                                                    }),
                                                    "Program Phases"
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsx("div", {
                                                className: "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4",
                                                children: phases.map((phase, index)=>/*#__PURE__*/ _jsxs("div", {
                                                        className: "relative",
                                                        children: [
                                                            /*#__PURE__*/ _jsxs("div", {
                                                                className: "rounded-lg border bg-background p-4 text-center",
                                                                children: [
                                                                    /*#__PURE__*/ _jsxs("div", {
                                                                        className: "mb-2 text-sm font-medium text-blue-600",
                                                                        children: [
                                                                            "Phase ",
                                                                            index + 1
                                                                        ]
                                                                    }),
                                                                    /*#__PURE__*/ _jsx("h4", {
                                                                        className: "font-semibold",
                                                                        children: phase.name
                                                                    }),
                                                                    /*#__PURE__*/ _jsx("p", {
                                                                        className: "mt-1 text-sm text-muted-foreground",
                                                                        children: phase.description
                                                                    }),
                                                                    /*#__PURE__*/ _jsxs(Badge, {
                                                                        variant: "outline",
                                                                        className: "mt-2",
                                                                        children: [
                                                                            /*#__PURE__*/ _jsx(Calendar, {
                                                                                className: "mr-1 h-3 w-3"
                                                                            }),
                                                                            phase.duration
                                                                        ]
                                                                    })
                                                                ]
                                                            }),
                                                            index < phases.length - 1 && /*#__PURE__*/ _jsx("div", {
                                                                className: "absolute top-1/2 -right-2 hidden lg:block",
                                                                children: /*#__PURE__*/ _jsx(ArrowRight, {
                                                                    className: "h-4 w-4 text-muted-foreground"
                                                                })
                                                            })
                                                        ]
                                                    }, phase.name))
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ _jsxs("div", {
                                        className: "grid grid-cols-1 lg:grid-cols-2 gap-8",
                                        children: [
                                            /*#__PURE__*/ _jsxs("div", {
                                                children: [
                                                    /*#__PURE__*/ _jsxs("h3", {
                                                        className: "text-lg font-semibold mb-4 flex items-center",
                                                        children: [
                                                            /*#__PURE__*/ _jsx(Award, {
                                                                className: "mr-2 h-5 w-5"
                                                            }),
                                                            "What You'll Gain"
                                                        ]
                                                    }),
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: "space-y-2",
                                                        children: benefits.map((benefit)=>/*#__PURE__*/ _jsxs("div", {
                                                                className: "flex items-center",
                                                                children: [
                                                                    /*#__PURE__*/ _jsx("div", {
                                                                        className: "h-2 w-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 mr-3"
                                                                    }),
                                                                    /*#__PURE__*/ _jsx("span", {
                                                                        className: "text-sm",
                                                                        children: benefit
                                                                    })
                                                                ]
                                                            }, benefit))
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsxs("div", {
                                                children: [
                                                    /*#__PURE__*/ _jsxs("h3", {
                                                        className: "text-lg font-semibold mb-4 flex items-center",
                                                        children: [
                                                            /*#__PURE__*/ _jsx(Users, {
                                                                className: "mr-2 h-5 w-5"
                                                            }),
                                                            "Eligibility"
                                                        ]
                                                    }),
                                                    /*#__PURE__*/ _jsxs("div", {
                                                        className: "space-y-3",
                                                        children: [
                                                            /*#__PURE__*/ _jsx(Badge, {
                                                                variant: "secondary",
                                                                className: "mr-2",
                                                                children: "Grades 9-12 Students"
                                                            }),
                                                            /*#__PURE__*/ _jsx(Badge, {
                                                                variant: "secondary",
                                                                className: "mr-2",
                                                                children: "College Freshers"
                                                            }),
                                                            /*#__PURE__*/ _jsx("p", {
                                                                className: "text-sm text-muted-foreground mt-3",
                                                                children: "Open to passionate learners ready to dive into the world of technology, design, and innovation."
                                                            })
                                                        ]
                                                    })
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ _jsxs("div", {
                                        className: "text-center pt-4",
                                        children: [
                                            /*#__PURE__*/ _jsxs(Button, {
                                                size: "lg",
                                                className: "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700",
                                                children: [
                                                    "Apply for ELAN 20'",
                                                    /*#__PURE__*/ _jsx(ArrowRight, {
                                                        className: "ml-2 h-4 w-4"
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsx("p", {
                                                className: "mt-2 text-sm text-muted-foreground",
                                                children: "Applications open for the next cohort"
                                            })
                                        ]
                                    })
                                ]
                            })
                        ]
                    })
                })
            ]
        })
    });
}

//# sourceMappingURL=ProgramsFellowships.js.map