import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Mail, Phone, MapPin, MessageCircle, GraduationCap, Briefcase, Palette, ArrowRight, Instagram, Linkedin, Github, Twitter, Send, Heart, Sparkles, Users, Handshake } from 'lucide-react';
const contactMethods = [
    {
        icon: Mail,
        title: 'Email',
        value: 'connect@eatek.in',
        description: 'Drop us a line anytime',
        action: 'mailto:connect@eatek.in',
        color: 'from-blue-500 to-cyan-500'
    },
    {
        icon: Phone,
        title: 'Phone/WhatsApp',
        value: '+91-XXXXXXXXXX',
        description: 'Call or message us directly',
        action: 'tel:+91XXXXXXXXXX',
        color: 'from-green-500 to-emerald-500'
    },
    {
        icon: MapPin,
        title: 'Office',
        value: 'Chennai, India',
        description: 'Hybrid + Remote-friendly',
        action: '#',
        color: 'from-purple-500 to-pink-500'
    }
];
const collaborationChannels = [
    {
        icon: GraduationCap,
        title: 'For Learners',
        description: 'Fellowship, workshops, and mentorship opportunities.',
        opportunities: [
            'ELAN 20\' BuildVerse Fellowship',
            'Bootcamps & Workshops',
            'Mentorship Programs',
            'Community Access'
        ],
        color: 'from-blue-500 to-cyan-500'
    },
    {
        icon: Briefcase,
        title: 'For Businesses',
        description: 'Web, SaaS, branding, and AI-powered solutions.',
        opportunities: [
            'Custom Web Development',
            'SaaS Product Development',
            'Brand Identity Design',
            'AI Integration Services'
        ],
        color: 'from-green-500 to-emerald-500'
    },
    {
        icon: Palette,
        title: 'For Creators',
        description: 'Partnerships in design, art, and storytelling.',
        opportunities: [
            'Creative Collaborations',
            'Art & Design Projects',
            'Storytelling Partnerships',
            'Portfolio Development'
        ],
        color: 'from-purple-500 to-pink-500'
    }
];
const socialLinks = [
    {
        icon: Instagram,
        name: 'Instagram',
        handle: '@eatek.in',
        url: 'https://instagram.com/eatek.in',
        color: 'from-pink-500 to-rose-500'
    },
    {
        icon: Linkedin,
        name: 'LinkedIn',
        handle: 'EAtek',
        url: 'https://linkedin.com/company/eatek',
        color: 'from-blue-600 to-blue-700'
    },
    {
        icon: Github,
        name: 'GitHub',
        handle: 'eatek-org',
        url: 'https://github.com/eatek-org',
        color: 'from-gray-700 to-gray-900'
    },
    {
        icon: Twitter,
        name: 'X (Twitter)',
        handle: '@eatek_in',
        url: 'https://twitter.com/eatek_in',
        color: 'from-gray-800 to-black'
    }
];
export default function Contact() {
    return /*#__PURE__*/ _jsxs("div", {
        className: "min-h-screen",
        children: [
            /*#__PURE__*/ _jsx("section", {
                className: "relative overflow-hidden bg-gradient-to-br from-teal-50 via-white to-blue-50 dark:from-teal-950/20 dark:via-background dark:to-blue-950/20",
                children: /*#__PURE__*/ _jsx("div", {
                    className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
                    children: /*#__PURE__*/ _jsxs("div", {
                        className: "relative py-24 sm:py-32 text-center",
                        children: [
                            /*#__PURE__*/ _jsxs("div", {
                                className: "inline-flex items-center rounded-full bg-gradient-to-r from-teal-100 to-blue-100 dark:from-teal-900/20 dark:to-blue-900/20 px-6 py-2 text-sm font-medium text-teal-700 dark:text-teal-300 mb-8",
                                children: [
                                    /*#__PURE__*/ _jsx(Handshake, {
                                        className: "mr-2 h-4 w-4"
                                    }),
                                    "Open for Collaboration"
                                ]
                            }),
                            /*#__PURE__*/ _jsxs("h1", {
                                className: "text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl",
                                children: [
                                    /*#__PURE__*/ _jsx("span", {
                                        className: "block",
                                        children: "Let's Build"
                                    }),
                                    /*#__PURE__*/ _jsx("span", {
                                        className: "block bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent",
                                        children: "Together"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ _jsx("p", {
                                className: "mx-auto mt-6 max-w-3xl text-lg leading-8 text-muted-foreground",
                                children: "Whether you're a learner, creator, or business — EAtek is always open for collaboration. Great ideas grow faster when shared. This isn't just a contact page — it's an open door to meaningful conversations."
                            }),
                            /*#__PURE__*/ _jsxs("div", {
                                className: "mt-10 flex items-center justify-center gap-x-6",
                                children: [
                                    /*#__PURE__*/ _jsxs(Button, {
                                        size: "lg",
                                        className: "bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700",
                                        children: [
                                            "Start a Conversation",
                                            /*#__PURE__*/ _jsx(MessageCircle, {
                                                className: "ml-2 h-4 w-4"
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ _jsx(Button, {
                                        variant: "outline",
                                        size: "lg",
                                        children: "View Opportunities"
                                    })
                                ]
                            }),
                            /*#__PURE__*/ _jsx("div", {
                                className: "mt-8 text-center",
                                children: /*#__PURE__*/ _jsx("p", {
                                    className: "text-sm font-medium text-muted-foreground",
                                    children: "👉 Contact isn't the end — it's the beginning of collaboration."
                                })
                            })
                        ]
                    })
                })
            }),
            /*#__PURE__*/ _jsx("section", {
                className: "py-24 sm:py-32",
                children: /*#__PURE__*/ _jsx("div", {
                    className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",
                    children: /*#__PURE__*/ _jsxs("div", {
                        className: "grid grid-cols-1 lg:grid-cols-2 gap-16",
                        children: [
                            /*#__PURE__*/ _jsxs("div", {
                                children: [
                                    /*#__PURE__*/ _jsxs("div", {
                                        className: "mb-8",
                                        children: [
                                            /*#__PURE__*/ _jsx("h2", {
                                                className: "text-3xl font-bold tracking-tight mb-4",
                                                children: "Send Us a Message"
                                            }),
                                            /*#__PURE__*/ _jsx("p", {
                                                className: "text-lg text-muted-foreground",
                                                children: "Tell us about your project, idea, or how you'd like to collaborate. We'll get back to you within 24 hours."
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ _jsx(Card, {
                                        className: "border-0 shadow-xl",
                                        children: /*#__PURE__*/ _jsx(CardContent, {
                                            className: "pt-6",
                                            children: /*#__PURE__*/ _jsxs("form", {
                                                className: "space-y-6",
                                                children: [
                                                    /*#__PURE__*/ _jsxs("div", {
                                                        className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
                                                        children: [
                                                            /*#__PURE__*/ _jsxs("div", {
                                                                children: [
                                                                    /*#__PURE__*/ _jsx(Label, {
                                                                        htmlFor: "firstName",
                                                                        children: "First Name"
                                                                    }),
                                                                    /*#__PURE__*/ _jsx(Input, {
                                                                        id: "firstName",
                                                                        placeholder: "Your first name",
                                                                        className: "mt-1"
                                                                    })
                                                                ]
                                                            }),
                                                            /*#__PURE__*/ _jsxs("div", {
                                                                children: [
                                                                    /*#__PURE__*/ _jsx(Label, {
                                                                        htmlFor: "lastName",
                                                                        children: "Last Name"
                                                                    }),
                                                                    /*#__PURE__*/ _jsx(Input, {
                                                                        id: "lastName",
                                                                        placeholder: "Your last name",
                                                                        className: "mt-1"
                                                                    })
                                                                ]
                                                            })
                                                        ]
                                                    }),
                                                    /*#__PURE__*/ _jsxs("div", {
                                                        children: [
                                                            /*#__PURE__*/ _jsx(Label, {
                                                                htmlFor: "email",
                                                                children: "Email"
                                                            }),
                                                            /*#__PURE__*/ _jsx(Input, {
                                                                id: "email",
                                                                type: "email",
                                                                placeholder: "your.email@example.com",
                                                                className: "mt-1"
                                                            })
                                                        ]
                                                    }),
                                                    /*#__PURE__*/ _jsxs("div", {
                                                        children: [
                                                            /*#__PURE__*/ _jsx(Label, {
                                                                htmlFor: "subject",
                                                                children: "Subject"
                                                            }),
                                                            /*#__PURE__*/ _jsx(Input, {
                                                                id: "subject",
                                                                placeholder: "What's this about?",
                                                                className: "mt-1"
                                                            })
                                                        ]
                                                    }),
                                                    /*#__PURE__*/ _jsxs("div", {
                                                        children: [
                                                            /*#__PURE__*/ _jsx(Label, {
                                                                htmlFor: "message",
                                                                children: "Message"
                                                            }),
                                                            /*#__PURE__*/ _jsx(Textarea, {
                                                                id: "message",
                                                                placeholder: "Tell us about your project, idea, or how you'd like to collaborate...",
                                                                className: "mt-1 min-h-[120px]"
                                                            })
                                                        ]
                                                    }),
                                                    /*#__PURE__*/ _jsxs(Button, {
                                                        type: "submit",
                                                        size: "lg",
                                                        className: "w-full bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700",
                                                        children: [
                                                            /*#__PURE__*/ _jsx(Send, {
                                                                className: "mr-2 h-4 w-4"
                                                            }),
                                                            "Send Message"
                                                        ]
                                                    })
                                                ]
                                            })
                                        })
                                    })
                                ]
                            }),
                            /*#__PURE__*/ _jsxs("div", {
                                children: [
                                    /*#__PURE__*/ _jsxs("div", {
                                        className: "mb-8",
                                        children: [
                                            /*#__PURE__*/ _jsx("h2", {
                                                className: "text-3xl font-bold tracking-tight mb-4",
                                                children: "Ways to Reach Us"
                                            }),
                                            /*#__PURE__*/ _jsx("p", {
                                                className: "text-lg text-muted-foreground",
                                                children: "Simple, direct, and human. Choose the method that works best for you."
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ _jsx("div", {
                                        className: "space-y-6",
                                        children: contactMethods.map((method)=>{
                                            const Icon = method.icon;
                                            return /*#__PURE__*/ _jsx(Card, {
                                                className: "border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1",
                                                children: /*#__PURE__*/ _jsx(CardContent, {
                                                    className: "pt-6",
                                                    children: /*#__PURE__*/ _jsxs("div", {
                                                        className: "flex items-center space-x-4",
                                                        children: [
                                                            /*#__PURE__*/ _jsx("div", {
                                                                className: `flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br ${method.color}`,
                                                                children: /*#__PURE__*/ _jsx(Icon, {
                                                                    className: "h-6 w-6 text-white"
                                                                })
                                                            }),
                                                            /*#__PURE__*/ _jsxs("div", {
                                                                className: "flex-1",
                                                                children: [
                                                                    /*#__PURE__*/ _jsx("h3", {
                                                                        className: "font-semibold text-lg",
                                                                        children: method.title
                                                                    }),
                                                                    /*#__PURE__*/ _jsx("p", {
                                                                        className: "text-sm text-muted-foreground",
                                                                        children: method.description
                                                                    }),
                                                                    /*#__PURE__*/ _jsx("a", {
                                                                        href: method.action,
                                                                        className: "text-sm font-medium text-teal-600 hover:text-teal-700 transition-colors",
                                                                        children: method.value
                                                                    })
                                                                ]
                                                            }),
                                                            /*#__PURE__*/ _jsx(ArrowRight, {
                                                                className: "h-5 w-5 text-muted-foreground"
                                                            })
                                                        ]
                                                    })
                                                })
                                            }, method.title);
                                        })
                                    }),
                                    /*#__PURE__*/ _jsx(Card, {
                                        className: "mt-8 border-0 bg-gradient-to-br from-teal-50 to-blue-50 dark:from-teal-950/20 dark:to-blue-950/20",
                                        children: /*#__PURE__*/ _jsx(CardContent, {
                                            className: "pt-6",
                                            children: /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center space-x-3",
                                                children: [
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: "flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-teal-600 to-blue-600",
                                                        children: /*#__PURE__*/ _jsx(Heart, {
                                                            className: "h-5 w-5 text-white"
                                                        })
                                                    }),
                                                    /*#__PURE__*/ _jsxs("div", {
                                                        children: [
                                                            /*#__PURE__*/ _jsx("h4", {
                                                                className: "font-semibold",
                                                                children: "Quick Response Promise"
                                                            }),
                                                            /*#__PURE__*/ _jsx("p", {
                                                                className: "text-sm text-muted-foreground",
                                                                children: "We typically respond within 24 hours, often much sooner."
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
                    })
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
                                    children: "Collaboration Channels"
                                }),
                                /*#__PURE__*/ _jsx("p", {
                                    className: "mt-6 text-lg leading-8 text-muted-foreground",
                                    children: "Whatever your path, EAtek has a space for you. Here's how we can work together."
                                })
                            ]
                        }),
                        /*#__PURE__*/ _jsx("div", {
                            className: "grid grid-cols-1 lg:grid-cols-3 gap-8",
                            children: collaborationChannels.map((channel)=>{
                                const Icon = channel.icon;
                                return /*#__PURE__*/ _jsxs(Card, {
                                    className: "border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1",
                                    children: [
                                        /*#__PURE__*/ _jsx(CardHeader, {
                                            children: /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center space-x-3 mb-4",
                                                children: [
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: `flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br ${channel.color}`,
                                                        children: /*#__PURE__*/ _jsx(Icon, {
                                                            className: "h-6 w-6 text-white"
                                                        })
                                                    }),
                                                    /*#__PURE__*/ _jsx(CardTitle, {
                                                        className: "text-xl",
                                                        children: channel.title
                                                    })
                                                ]
                                            })
                                        }),
                                        /*#__PURE__*/ _jsxs(CardContent, {
                                            className: "space-y-4",
                                            children: [
                                                /*#__PURE__*/ _jsx("p", {
                                                    className: "text-muted-foreground leading-relaxed",
                                                    children: channel.description
                                                }),
                                                /*#__PURE__*/ _jsxs("div", {
                                                    children: [
                                                        /*#__PURE__*/ _jsx("h4", {
                                                            className: "font-medium text-sm text-muted-foreground mb-3",
                                                            children: "Opportunities"
                                                        }),
                                                        /*#__PURE__*/ _jsx("div", {
                                                            className: "space-y-2",
                                                            children: channel.opportunities.map((opportunity)=>/*#__PURE__*/ _jsxs("div", {
                                                                    className: "flex items-center text-sm",
                                                                    children: [
                                                                        /*#__PURE__*/ _jsx(Sparkles, {
                                                                            className: "h-3 w-3 text-yellow-500 mr-2 flex-shrink-0"
                                                                        }),
                                                                        opportunity
                                                                    ]
                                                                }, opportunity))
                                                        })
                                                    ]
                                                }),
                                                /*#__PURE__*/ _jsxs(Button, {
                                                    variant: "outline",
                                                    className: "w-full group",
                                                    children: [
                                                        "Get Started",
                                                        /*#__PURE__*/ _jsx(ArrowRight, {
                                                            className: "ml-2 h-3 w-3 transition-transform group-hover:translate-x-1"
                                                        })
                                                    ]
                                                })
                                            ]
                                        })
                                    ]
                                }, channel.title);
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
                                    children: "Stay Connected"
                                }),
                                /*#__PURE__*/ _jsx("p", {
                                    className: "mt-6 text-lg leading-8 text-muted-foreground",
                                    children: 'Be part of our journey "Beyond the Binary." Follow our updates, insights, and community stories.'
                                })
                            ]
                        }),
                        /*#__PURE__*/ _jsx("div", {
                            className: "grid grid-cols-2 md:grid-cols-4 gap-6 mb-12",
                            children: socialLinks.map((social)=>{
                                const Icon = social.icon;
                                return /*#__PURE__*/ _jsx(Card, {
                                    className: "border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1",
                                    children: /*#__PURE__*/ _jsxs(CardContent, {
                                        className: "pt-6 text-center",
                                        children: [
                                            /*#__PURE__*/ _jsx("div", {
                                                className: `mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br ${social.color} mb-3`,
                                                children: /*#__PURE__*/ _jsx(Icon, {
                                                    className: "h-6 w-6 text-white"
                                                })
                                            }),
                                            /*#__PURE__*/ _jsx("h3", {
                                                className: "font-semibold text-sm mb-1",
                                                children: social.name
                                            }),
                                            /*#__PURE__*/ _jsx("a", {
                                                href: social.url,
                                                target: "_blank",
                                                rel: "noopener noreferrer",
                                                className: "text-xs text-muted-foreground hover:text-teal-600 transition-colors",
                                                children: social.handle
                                            })
                                        ]
                                    })
                                }, social.name);
                            })
                        }),
                        /*#__PURE__*/ _jsx(Card, {
                            className: "border-0 shadow-xl bg-gradient-to-br from-teal-50 to-blue-50 dark:from-teal-950/20 dark:to-blue-950/20",
                            children: /*#__PURE__*/ _jsxs(CardContent, {
                                className: "pt-8 pb-8",
                                children: [
                                    /*#__PURE__*/ _jsxs("div", {
                                        className: "text-center mb-6",
                                        children: [
                                            /*#__PURE__*/ _jsx("h3", {
                                                className: "text-2xl font-bold mb-2",
                                                children: "Join Our Newsletter"
                                            }),
                                            /*#__PURE__*/ _jsx("p", {
                                                className: "text-muted-foreground",
                                                children: "Get updates, insights, and community stories delivered to your inbox."
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ _jsxs("div", {
                                        className: "max-w-md mx-auto",
                                        children: [
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "flex gap-2",
                                                children: [
                                                    /*#__PURE__*/ _jsx(Input, {
                                                        type: "email",
                                                        placeholder: "your.email@example.com",
                                                        className: "flex-1"
                                                    }),
                                                    /*#__PURE__*/ _jsx(Button, {
                                                        className: "bg-gradient-to-r from-teal-600 to-blue-600 hover:from-teal-700 hover:to-blue-700",
                                                        children: "Subscribe"
                                                    })
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsx("p", {
                                                className: "text-xs text-muted-foreground mt-2 text-center",
                                                children: "No spam, ever. Unsubscribe anytime."
                                            })
                                        ]
                                    })
                                ]
                            })
                        })
                    ]
                })
            }),
            /*#__PURE__*/ _jsxs("section", {
                className: "relative overflow-hidden bg-gradient-to-br from-teal-600 via-blue-600 to-teal-800",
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
                                                "Ready to Collaborate?"
                                            ]
                                        })
                                    }),
                                    /*#__PURE__*/ _jsx("h2", {
                                        className: "text-4xl font-bold tracking-tight text-white sm:text-5xl",
                                        children: "Start the Conversation"
                                    }),
                                    /*#__PURE__*/ _jsx("p", {
                                        className: "mx-auto mt-6 max-w-2xl text-lg leading-8 text-teal-100",
                                        children: "Whether you have a project in mind, want to join our community, or simply want to say hello — we're here and excited to hear from you."
                                    }),
                                    /*#__PURE__*/ _jsxs("div", {
                                        className: "mt-10 flex flex-col sm:flex-row items-center justify-center gap-4",
                                        children: [
                                            /*#__PURE__*/ _jsxs(Button, {
                                                size: "lg",
                                                className: "bg-white text-teal-600 hover:bg-teal-50 font-semibold px-8 py-3 text-lg",
                                                children: [
                                                    /*#__PURE__*/ _jsx(Mail, {
                                                        className: "mr-2 h-5 w-5"
                                                    }),
                                                    "Send a Message"
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsxs(Button, {
                                                variant: "outline",
                                                size: "lg",
                                                className: "border-white/30 text-white hover:bg-white/10 px-8 py-3 text-lg",
                                                children: [
                                                    /*#__PURE__*/ _jsx(Phone, {
                                                        className: "mr-2 h-5 w-5"
                                                    }),
                                                    "Schedule a Call"
                                                ]
                                            })
                                        ]
                                    }),
                                    /*#__PURE__*/ _jsxs("div", {
                                        className: "mt-8 flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-teal-100",
                                        children: [
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center",
                                                children: [
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: "h-2 w-2 rounded-full bg-green-400 mr-2"
                                                    }),
                                                    "Quick response guaranteed"
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center",
                                                children: [
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: "h-2 w-2 rounded-full bg-yellow-400 mr-2"
                                                    }),
                                                    "No commitment required"
                                                ]
                                            }),
                                            /*#__PURE__*/ _jsxs("div", {
                                                className: "flex items-center",
                                                children: [
                                                    /*#__PURE__*/ _jsx("div", {
                                                        className: "h-2 w-2 rounded-full bg-purple-400 mr-2"
                                                    }),
                                                    "Always human, never automated"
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

//# sourceMappingURL=Contact.js.map