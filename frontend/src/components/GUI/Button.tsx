import React from 'react'
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { }

export default function Button({ children, ...props }: ButtonProps) {
    return (
        <>
            <button
                className='bg-cyan-400 p-3 text-lg w-full uppercase text-slate-600 rounded-lg font-bold cursor-pointer'
                {...props}
            >
                {children}
            </button>
        </>
    )
}
