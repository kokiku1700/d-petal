type Variant =
    | "submit"
    | "duplication"
    | "category"
    | "emotion"
    | "preview"
    | "cancel";

type Props = {
    type: "submit" | "button" | "reset";
    object: string;
    variant: Variant;
    color?: string;
    onClick?: () => void;
    style?: React.CSSProperties;
    disabled?: boolean;
};

type ButtonStyle = React.CSSProperties & {
    "--category-color"?: string;
};

const baseStyles = `
    inline-flex items-center justify-center
    rounded-lg
    text-sm font-medium
    cursor-pointer whitespace-nowrap
    transition-colors duration-150

    focus-visible:outline-2
    focus-visible:outline-offset-2
    focus-visible:outline-[#9875a5]

    disabled:opacity-50
    disabled:cursor-not-allowed
`;

const styles: Record<Variant, string> = {
    submit: `
        w-full h-12 px-4
        bg-[#9875a5] text-white
        enabled:hover:bg-[#84628f]
    `,
    duplication: `
        w-full h-11 px-3
        bg-[#f0e3ef] text-[#69516c]
        enabled:hover:bg-[#e6d3e5]
    `,
    category: `
        px-3 py-2
        bg-white text-[#3b2f4a]
        enabled:hover:bg-[var(--category-color)]
    `,
    emotion: `
        px-3 py-2
        bg-white text-[#3b2f4a]
        enabled:hover:bg-gray-100
    `,
    preview: `
        w-full h-11 px-4
        bg-[#e5dff5] text-[#635580]
        enabled:hover:bg-[#d9d0ef]
    `,
    cancel: `
        w-full h-11 px-4
        bg-[#f3f0f3] text-red-500
        enabled:hover:bg-[#e9e5e9]
    `,
};

export default function Button({
    type,
    object,
    variant,
    onClick,
    color,
    style,
    disabled,
}: Props) {
    const buttonStyle: ButtonStyle = {
        ...style,
        ...(color && {
            "--category-color": `${color}40`,
        }),
    };

    return (
        <button
            type={type}
            onClick={onClick}
            style={buttonStyle}
            disabled={disabled}
            className={`
                ${baseStyles}
                ${styles[variant]}
            `}
        >
            {object}
        </button>
    );
}