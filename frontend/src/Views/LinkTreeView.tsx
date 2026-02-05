import { useState } from 'react'
import { Social } from '../data/social'
import DevTreeInput from '../components/DevTreeInput'

export default function LinkTreeView() {

    const [devTreeLinks, setDevTreeLinks] = useState(Social)

    const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
        // Al hacer un bloque, requerimos retornar el valor, si es en una linea, no.
        const updatedLinks = devTreeLinks.map((link) => {
            return link.name === e.target.name ? {...link, url: e.target.value} : link
        })
        console.log(updatedLinks)
        setDevTreeLinks(updatedLinks)
    }

    return (
        <>
        <div className='space-y-5'>
            {devTreeLinks.map((item) => (
                <DevTreeInput
                    key={item.name}
                    item={item}
                    handleUrlChange={handleUrlChange}
                />
            ))}
        </div>
        </>
    )
}
