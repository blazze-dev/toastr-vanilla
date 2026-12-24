export = toastr;
export as namespace toastr;

declare const toastr: toastr.Toastr;

declare namespace toastr {
    type ToastType = 'error' | 'info' | 'success' | 'warning';
    type Method = 'fadeIn' | 'fadeOut' | 'slideDown' | 'slideUp' | 'show' | 'hide';
    type Duration = number | 'slow' | 'fast';
    /** Text, or a DOM node. Strings are escaped unless `escapeHtml` is false. */
    type Content = string | number | Node;
    type Notify = (message?: Content, title?: Content, options?: Options) => HTMLElement | undefined;

    interface Toastr {
        /** Return the toast element, or undefined when `preventDuplicates` skipped it. */
        error: Notify;
        info: Notify;
        success: Notify;
        warning: Notify;
        /** Hide one toast, or all toasts, with animation. */
        clear(toast?: HTMLElement, options?: { force?: boolean }): void;
        /** Remove one toast, or all toasts, immediately. */
        remove(toast?: HTMLElement): void;
        getContainer(options?: Options, create?: boolean): HTMLElement | null;
        subscribe(callback: ((response: Response) => void) | undefined): void;
        options: Options;
        version: string;
    }

    interface Response {
        toastId: number;
        state: 'visible' | 'hidden';
        startTime: Date;
        endTime?: Date;
        options: Options;
        map: { type: ToastType; iconClass: string; message?: Content; title?: Content; optionsOverride?: Options };
    }

    interface Options {
        tapToDismiss?: boolean;
        toastClass?: string;
        containerId?: string;
        debug?: boolean;
        showMethod?: Method;
        showDuration?: Duration;
        /** `swing`, `linear` or any CSS easing. */
        showEasing?: string;
        hideMethod?: Method;
        hideDuration?: Duration;
        hideEasing?: string;
        closeMethod?: Method | false;
        closeDuration?: Duration | false;
        closeEasing?: string | false;
        closeOnHover?: boolean;
        /** Milliseconds. Set this and `extendedTimeOut` to 0 for a sticky toast. */
        timeOut?: number;
        extendedTimeOut?: number;
        iconClasses?: Record<ToastType, string>;
        iconClass?: string;
        positionClass?: string;
        titleClass?: string;
        messageClass?: string;
        /** Default true. Set to false only for HTML you wrote yourself. */
        escapeHtml?: boolean;
        target?: string | Element;
        closeButton?: boolean;
        /** Always rendered as HTML. Never put untrusted text here. */
        closeHtml?: string | HTMLElement;
        closeClass?: string;
        newestOnTop?: boolean;
        preventDuplicates?: boolean;
        progressBar?: boolean;
        progressClass?: string;
        rtl?: boolean;
        onShown?: () => void;
        onHidden?: () => void;
        onclick?: (event: MouseEvent) => void;
        onCloseClick?: (event: MouseEvent) => void;
    }
}
