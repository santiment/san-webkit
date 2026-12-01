import { type Snippet } from 'svelte';
type TProps = {
    class?: string;
    version?: string;
    children?: Snippet;
    onLogout?: () => void;
};
declare const AccountDropdown: import("svelte").Component<TProps, {}, "">;
type AccountDropdown = ReturnType<typeof AccountDropdown>;
export default AccountDropdown;
