export declare const TERMS_UPDATE_SEEN = "TERMS_UPDATE_2026_12_SEEN";
export declare const showTermsUpdateDialog$: () => (() => Promise<undefined>) & ((props: Omit<TDialogProps, "resolve" | "reject" | "Controller">) => Promise<undefined>);
import { type TDialogProps } from '../../core/Dialog/index.js';
declare const TermsUpdateDialog: import("svelte").Component<TDialogProps, {}, "">;
type TermsUpdateDialog = ReturnType<typeof TermsUpdateDialog>;
export default TermsUpdateDialog;
