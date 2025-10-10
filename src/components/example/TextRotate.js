import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
const TextRotate = /*#__PURE__*/ forwardRef(({ texts, transition = {
    type: "spring",
    damping: 25,
    stiffness: 300
}, initial = {
    y: "100%",
    opacity: 0
}, animate = {
    y: 0,
    opacity: 1
}, exit = {
    y: "-120%",
    opacity: 0
}, animatePresenceMode = "wait", animatePresenceInitial = false, rotationInterval = 2000, staggerDuration = 0, staggerFrom = "first", loop = true, auto = true, splitBy = "characters", onNext, mainClassName, splitLevelClassName, elementLevelClassName, ...props }, ref)=>{
    const [currentTextIndex, setCurrentTextIndex] = useState(0);
    // handy function to split text into characters with support for unicode and emojis
    const splitIntoCharacters = (text)=>{
        if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
            const segmenter = new Intl.Segmenter("en", {
                granularity: "grapheme"
            });
            return Array.from(segmenter.segment(text), ({ segment })=>segment);
        }
        // Fallback for browsers that don't support Intl.Segmenter
        return Array.from(text);
    };
    const elements = useMemo(()=>{
        const currentText = texts[currentTextIndex];
        if (splitBy === "characters") {
            const text = currentText.split(" ");
            return text.map((word, i)=>({
                    characters: splitIntoCharacters(word),
                    needsSpace: i !== text.length - 1
                }));
        }
        return splitBy === "words" ? currentText.split(" ") : splitBy === "lines" ? currentText.split("") : currentText.split(splitBy);
    }, [
        texts,
        currentTextIndex,
        splitBy
    ]);
    const getStaggerDelay = useCallback((index, totalChars)=>{
        const total = totalChars;
        if (staggerFrom === "first") return index * staggerDuration;
        if (staggerFrom === "last") return (total - 1 - index) * staggerDuration;
        if (staggerFrom === "center") {
            const center = Math.floor(total / 2);
            return Math.abs(center - index) * staggerDuration;
        }
        if (staggerFrom === "random") {
            const randomIndex = Math.floor(Math.random() * total);
            return Math.abs(randomIndex - index) * staggerDuration;
        }
        return Math.abs(staggerFrom - index) * staggerDuration;
    }, [
        staggerFrom,
        staggerDuration
    ]);
    // Helper function to handle index changes and trigger callback
    const handleIndexChange = useCallback((newIndex)=>{
        setCurrentTextIndex(newIndex);
        onNext?.(newIndex);
    }, [
        onNext
    ]);
    const next = useCallback(()=>{
        const nextIndex = currentTextIndex === texts.length - 1 ? loop ? 0 : currentTextIndex : currentTextIndex + 1;
        if (nextIndex !== currentTextIndex) {
            handleIndexChange(nextIndex);
        }
    }, [
        currentTextIndex,
        texts.length,
        loop,
        handleIndexChange
    ]);
    const previous = useCallback(()=>{
        const prevIndex = currentTextIndex === 0 ? loop ? texts.length - 1 : currentTextIndex : currentTextIndex - 1;
        if (prevIndex !== currentTextIndex) {
            handleIndexChange(prevIndex);
        }
    }, [
        currentTextIndex,
        texts.length,
        loop,
        handleIndexChange
    ]);
    const jumpTo = useCallback((index)=>{
        const validIndex = Math.max(0, Math.min(index, texts.length - 1));
        if (validIndex !== currentTextIndex) {
            handleIndexChange(validIndex);
        }
    }, [
        texts.length,
        currentTextIndex,
        handleIndexChange
    ]);
    const reset = useCallback(()=>{
        if (currentTextIndex !== 0) {
            handleIndexChange(0);
        }
    }, [
        currentTextIndex,
        handleIndexChange
    ]);
    // Expose all navigation functions via ref
    useImperativeHandle(ref, ()=>({
            next,
            previous,
            jumpTo,
            reset
        }), [
        next,
        previous,
        jumpTo,
        reset
    ]);
    useEffect(()=>{
        if (!auto) return;
        const intervalId = setInterval(next, rotationInterval);
        return ()=>clearInterval(intervalId);
    }, [
        next,
        rotationInterval,
        auto
    ]);
    return /*#__PURE__*/ _jsxs(motion.span, {
        className: cn("flex flex-wrap whitespace-pre-wrap justify-center w-full", mainClassName),
        ...props,
        layout: true,
        transition: transition,
        children: [
            /*#__PURE__*/ _jsx("span", {
                className: "sr-only",
                children: texts[currentTextIndex]
            }),
            /*#__PURE__*/ _jsx(AnimatePresence, {
                mode: animatePresenceMode,
                initial: animatePresenceInitial,
                children: /*#__PURE__*/ _jsx(motion.div, {
                    className: cn("flex flex-wrap justify-center w-full", splitBy === "lines" && "flex-col w-full"),
                    layout: true,
                    "aria-hidden": "true",
                    children: (splitBy === "characters" ? elements : elements.map((el, i)=>({
                            characters: [
                                el
                            ],
                            needsSpace: i !== elements.length - 1
                        }))).map((wordObj, wordIndex, array)=>{
                        const previousCharsCount = array.slice(0, wordIndex).reduce((sum, word)=>sum + word.characters.length, 0);
                        return /*#__PURE__*/ _jsxs("span", {
                            className: cn("inline-flex justify-center", splitLevelClassName),
                            children: [
                                wordObj.characters.map((char, charIndex)=>/*#__PURE__*/ _jsx(motion.span, {
                                        initial: initial,
                                        animate: animate,
                                        exit: exit,
                                        transition: {
                                            ...transition,
                                            delay: getStaggerDelay(previousCharsCount + charIndex, array.reduce((sum, word)=>sum + word.characters.length, 0))
                                        },
                                        className: cn("inline-block text-center", elementLevelClassName),
                                        children: char
                                    }, charIndex)),
                                wordObj.needsSpace && /*#__PURE__*/ _jsx("span", {
                                    className: "whitespace-pre",
                                    children: " "
                                })
                            ]
                        }, wordIndex);
                    })
                }, currentTextIndex)
            })
        ]
    });
});
TextRotate.displayName = "TextRotate";
export { TextRotate };

//# sourceMappingURL=TextRotate.js.map