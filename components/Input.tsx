import {
    ChangeEventHandler,
    FocusEventHandler,
    KeyboardEventHandler,
    forwardRef,
} from "react";

type Variant = "signin" | "signup" | "main" | "filter" | "code";

type Props = {
    name: string;
    type: string;
    value: string;
    onChange: ChangeEventHandler<HTMLInputElement>;
    onKeyDown?: KeyboardEventHandler<HTMLInputElement>;
    onBlur?: FocusEventHandler<HTMLInputElement>;
    placeholder?: string;
    readonly?: boolean;
    variant: Variant;
    maxLength?: number;
};

const baseStyles = `
    w-full min-w-0
    bg-white
    text-sm text-[#3b2f4a]
    placeholder:text-[#a49aa8]
    outline-none
    transition-colors duration-150

    read-only:cursor-default
    read-only:bg-[#f8f3f8]
    read-only:text-gray-400

    [appearance:textfield]
    [&::-webkit-outer-spin-button]:appearance-none
    [&::-webkit-inner-spin-button]:appearance-none
`;

const borderStyles = `
    border border-[#dfd5e0]
    focus:border-[#9875a5]
    focus:ring-2 focus:ring-[#9875a5]/15
`;

const styles: Record<Variant, string> = {
    signin: `
        h-12 px-4 rounded-lg
        ${borderStyles}
    `,
    signup: `
        h-11 px-3 rounded-lg
        ${borderStyles}
    `,
    main: `
        h-10 px-3 rounded-lg
        ${borderStyles}
    `,
    filter: `
        h-10 px-5 rounded-full
        border border-pink-200
        focus:border-pink-400
        focus:ring-2 focus:ring-pink-200
    `,
    code: `
        h-11 px-2 rounded-lg text-center
        ${borderStyles}
    `,
};

const Input = forwardRef<HTMLInputElement, Props>(
    (
        {
            name,
            type,
            value,
            onChange,
            onKeyDown,
            onBlur,
            placeholder,
            readonly,
            variant,
            maxLength,
        },
        ref
    ) => {
        const isDateField = ["date", "month", "year"].includes(name);

        return (
            <input
                ref={ref}
                name={name}
                type={type}
                value={value}
                onChange={onChange}
                onKeyDown={onKeyDown}
                onBlur={onBlur}
                placeholder={placeholder}
                readOnly={readonly}
                autoComplete="off"
                maxLength={maxLength}
                className={`
                    ${baseStyles}
                    ${styles[variant]}
                    ${isDateField ? "text-center" : ""}
                `}
            />
        );
    }
);

Input.displayName = "Input";

export default Input;