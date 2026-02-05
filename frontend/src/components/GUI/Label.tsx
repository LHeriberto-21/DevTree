
interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> { }


export default function Label({ children, ...props }: LabelProps) {

    return (
        <>
            <label
                {...props}
                className="text-2xl text-slate-500"
            >
                {children}
            </label>
        </>
    )
}
