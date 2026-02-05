

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> { }

export default function Input({ ...props }: InputProps) {
    return (
        <>
            <input
                className="bg-slate-100 border-none p-3 rounded-lg placeholder-slate-400"
                {...props}
            />
        </>
    )
}
