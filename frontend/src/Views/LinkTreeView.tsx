import { useState } from 'react'
import { Social } from '../data/social'
import DevTreeInput from '../components/DevTreeInput'
import { isValidUrl } from '../utils'
import { toast } from 'sonner'

export default function LinkTreeView() {

    const [devTreeLinks, setDevTreeLinks] = useState(Social)

    const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
        // Al hacer un bloque, requerimos retornar el valor, si es en una linea, no.
        const updatedLinks = devTreeLinks.map((link) => {
            return link.name === e.target.name ? {...link, url: e.target.value} : link
        })
        setDevTreeLinks(updatedLinks)
    }

    const handleEnableLinks = (socialNetwork: string) => {
        const updateLinks = devTreeLinks.map(link => {
            if(link.name === socialNetwork) {
                if(isValidUrl(link.url)){
                    return {...link, enabled: !link.enabled}
                } else {
                    toast.error('URL no valida')
                }
            } 
            return link
        })
        console.log(updateLinks)
        setDevTreeLinks(updateLinks)
    }

    return (
        <>
        <div className='space-y-5'>
            {devTreeLinks.map((item) => (
                <DevTreeInput
                    key={item.name}
                    item={item}
                    handleUrlChange={handleUrlChange}
                    handleEnableLinks={handleEnableLinks}
                />
            ))}
        </div>
        </>
    )
}
