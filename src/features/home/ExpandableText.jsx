import { useId, useLayoutEffect, useRef, useState } from 'react';

// Shows the first few lines of a long text ending in "…". Clicking the text
// (or the "Read more" button) expands it. Short text that already fits is
// shown as normal, with nothing to click.
const ExpandableText = ({ text, lines = 3 }) => {
    const [expanded, setExpanded] = useState(false);
    const [overflows, setOverflows] = useState(false);
    const textRef = useRef(null);
    const textId = useId();

    useLayoutEffect(() => {
        const el = textRef.current;
        if (!el || expanded) return undefined;
        const check = () => {
            if (el.isConnected) setOverflows(el.scrollHeight > el.clientHeight + 1);
        };
        check();
        if (typeof ResizeObserver === 'undefined') return undefined;
        const observer = new ResizeObserver(check);
        observer.observe(el);
        return () => observer.disconnect();
    }, [text, expanded]);

    const canToggle = overflows || expanded;
    const toggle = () => setExpanded((open) => !open);

    return (
        <div className={`expandable-text${canToggle ? ' is-toggle' : ''}`}>
            <p
                id={textId}
                ref={textRef}
                className={`expandable-text-body${expanded ? '' : ' is-clamped'}`}
                style={expanded ? undefined : { WebkitLineClamp: lines }}
                onClick={canToggle ? toggle : undefined}
            >
                {text}
            </p>
            {canToggle && (
                <button
                    type="button"
                    className="expandable-text-more"
                    aria-expanded={expanded}
                    aria-controls={textId}
                    onClick={toggle}
                >
                    {expanded ? 'Show less' : 'Read more'}
                </button>
            )}
        </div>
    );
};

export default ExpandableText;
