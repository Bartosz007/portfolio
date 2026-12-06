import { useState, useCallback, memo } from 'react';
import { useInView } from 'react-intersection-observer';

interface LazyImageProps {
    src: string;
    alt: string;
    className?: string;
    placeholderClassName?: string;
    fallbackSrc?: string;
}

const LazyImage = memo(({
    src,
    alt,
    className = 'w-full h-full object-cover',
    placeholderClassName = 'w-full h-full flex items-center justify-center bg-gradient-to-br from-secondary to-muted',
    fallbackSrc
}: LazyImageProps) => {
    const { ref, inView } = useInView({
        threshold: 0,
        rootMargin: '100px'
    });

    const [state, setState] = useState({ error: false, isLoaded: false });

    const handleError = useCallback(() => {
        setState(prev => ({ ...prev, error: true }));
    }, []);

    const handleLoad = useCallback(() => {
        setState(prev => ({ ...prev, isLoaded: true }));
    }, []);

    const imageSrc = state.error && fallbackSrc ? fallbackSrc : src;
    const showPlaceholder = !state.isLoaded && !state.error;

    return (
        <div ref={ref}>
            {showPlaceholder && (
                <div className={placeholderClassName}>
                    <div className="animate-pulse text-primary">Ładowanie...</div>
                </div>
            )}
            <img
                src={inView ? imageSrc : undefined}
                alt={alt}
                className={className}
                style={{ display: state.isLoaded || state.error ? 'block' : 'none' }}
                onError={handleError}
                onLoad={handleLoad}
            />
        </div>
    );
}, (prevProps, nextProps) => {
    return prevProps.src === nextProps.src &&
        prevProps.fallbackSrc === nextProps.fallbackSrc &&
        prevProps.alt === nextProps.alt &&
        prevProps.className === nextProps.className &&
        prevProps.placeholderClassName === nextProps.placeholderClassName;
});

LazyImage.displayName = 'LazyImage';

export default LazyImage;

