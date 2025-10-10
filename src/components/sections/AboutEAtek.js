import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Lightbulb, Users, Target } from 'lucide-react';
const values = [
    {
        icon: Heart,
        title: 'Emotion',
        description: 'We believe technology should connect hearts, not just devices.'
    },
    {
        icon: Lightbulb,
        title: 'Innovation',
        description: 'Pushing boundaries through creative problem-solving and cutting-edge solutions.'
    },
    {
        icon: Users,
        title: 'Education',
        description: 'Empowering the next generation through mentorship and hands-on learning.'
    },
    {
        icon: Target,
        title: 'Purpose',
        description: 'Every project we build serves a greater mission of positive impact.'
    }
];
export function AboutEAtek() {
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
                            children: "About EAtek"
                        }),
                        /*#__PURE__*/ _jsx("p", {
                            className: "mt-6 text-lg leading-8 text-muted-foreground",
                            children: "Born from the intersection of Education, Art, Technology, and Emotion, EAtek represents a new paradigm in digital innovation."
                        })
                    ]
                }),
                /*#__PURE__*/ _jsx("div", {
                    className: "mx-auto mt-16 max-w-5xl",
                    children: /*#__PURE__*/ _jsx("div", {
                        className: "grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4",
                        children: values.map((value)=>{
                            const Icon = value.icon;
                            return /*#__PURE__*/ _jsx(Card, {
                                className: "text-center border-0 shadow-lg hover:shadow-xl transition-shadow",
                                children: /*#__PURE__*/ _jsxs(CardContent, {
                                    className: "pt-6",
                                    children: [
                                        /*#__PURE__*/ _jsx("div", {
                                            className: "mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-purple-600",
                                            children: /*#__PURE__*/ _jsx(Icon, {
                                                className: "h-6 w-6 text-white"
                                            })
                                        }),
                                        /*#__PURE__*/ _jsx("h3", {
                                            className: "mt-4 text-lg font-semibold",
                                            children: value.title
                                        }),
                                        /*#__PURE__*/ _jsx("p", {
                                            className: "mt-2 text-sm text-muted-foreground",
                                            children: value.description
                                        })
                                    ]
                                })
                            }, value.title);
                        })
                    })
                }),
                /*#__PURE__*/ _jsx("div", {
                    className: "mx-auto mt-16 max-w-4xl",
                    children: /*#__PURE__*/ _jsxs("div", {
                        className: "rounded-2xl bg-muted/50 p-8 lg:p-12",
                        children: [
                            /*#__PURE__*/ _jsx("h3", {
                                className: "text-2xl font-bold mb-6",
                                children: "Our Mission"
                            }),
                            /*#__PURE__*/ _jsx("p", {
                                className: "text-lg text-muted-foreground leading-relaxed",
                                children: "To bridge the gap between traditional education and modern technology by creating innovative solutions that inspire, educate, and empower. We believe in building beyond the binary - where logic meets creativity, where code meets art, and where technology serves humanity's deepest aspirations."
                            })
                        ]
                    })
                })
            ]
        })
    });
}

//# sourceMappingURL=AboutEAtek.js.map