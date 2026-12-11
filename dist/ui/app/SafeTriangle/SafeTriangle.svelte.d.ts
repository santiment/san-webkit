/**
 * Safe triangle: apex at cursor, base = parent's right edge.
 * While shown, it covers the items under it, so moving the cursor diagonally
 * towards the right side doesn't trigger their hover handlers.
 * Attach `use:safeTriangle.parent` to a `relative` container and render `<SafeTriangle>` inside it.
 * Container may be scrollable: triangle is offset by `scrollTop` and hidden on scroll.
 */
export declare function useSafeTriangleFlow({ restDelay }?: {
    restDelay?: number | undefined;
}): {
    safeTriangle: {
        readonly data: {
            x: number;
            y: number;
            top: number;
            height: number;
        } | null;
        parent: (node: HTMLElement) => {
            destroy(): void;
        };
        onclick: (e: MouseEvent) => void;
    };
};
type TProps = {
    safeTriangle: ReturnType<typeof useSafeTriangleFlow>['safeTriangle'];
    /** Paints the triangle so it can be tested */
    debug?: boolean;
};
declare const SafeTriangle: import("svelte").Component<TProps, {}, "">;
type SafeTriangle = ReturnType<typeof SafeTriangle>;
export default SafeTriangle;
