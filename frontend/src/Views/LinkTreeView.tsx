    import { useMutation, useQueryClient } from '@tanstack/react-query'
    import { useEffect, useState } from 'react'
    import { toast } from 'sonner'
    import { updateProfile } from '../Api/DevTreeAPI'
    import Button from '../components/Button'
    import DevTreeInput from '../components/DevTreeInput'
    import { Social } from '../data/social'
    import { isValidUrl } from '../utils'
    import type { SocialNetworks, User } from './types/ElementsRegister'

    export default function LinkTreeView() {
        const [devTreeLinks, setDevTreeLinks] = useState(Social)

        const queryClient = useQueryClient()
        const user: User = queryClient.getQueryData(['user'])!

        const { mutate } = useMutation({
            mutationFn: updateProfile,
            onError: (error) => {
                toast.error(error.message)
            },
            onSuccess: () => {
                toast.success('Actualizado correctamente')
            }
        })

        useEffect(() => {
            const updateData = devTreeLinks.map((item) => {
                const userLink = JSON.parse(user.links).find((link: SocialNetworks) => link.name === item.name)
                if (userLink) {
                    return { ...item, url: userLink.url, enabled: userLink.enabled }
                }
                return item
            })
            setDevTreeLinks(updateData)
        }, [])

        const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            // Al hacer un bloque, requerimos retornar el valor, si es en una linea, no.
            const updatedLinks = devTreeLinks.map((link) => {
                return link.name === e.target.name ? { ...link, url: e.target.value } : link
            })
            setDevTreeLinks(updatedLinks)
        }

        const links: SocialNetworks[] = JSON.parse(user.links)

        const handleEnableLinks = (socialNetwork: string) => {
            const updatedLinks = devTreeLinks.map(link => {
                if (link.name === socialNetwork) {
                    if (isValidUrl(link.url)) {
                        return { ...link, enabled: !link.enabled }
                    } else {
                        toast.error('URL no valida')
                    }
                }
                return link
            })
            setDevTreeLinks(updatedLinks)

            let updatedItems: SocialNetworks[] = []
            const selectSocialNetwork = updatedLinks.find(link => link.name === socialNetwork)
            if (selectSocialNetwork?.enabled) {
                const id = links.filter(link => link.id).length + 1
                if (links.some(link => link.name === socialNetwork)) {
                    updatedItems = links.map((link) => {
                        if(link.name === socialNetwork) {
                            return {
                                ...link,
                                enabled: true,
                                id
                            }
                        } else {
                            return link
                        }
                    })
                } else {
                    const newItem = {
                        ...selectSocialNetwork,
                        id
                    }
                    updatedItems = [...links, newItem]
                }
            } else {
                const indexToUpdate = links.findIndex(link => link.name === socialNetwork)
                updatedItems = links.map((link) => {
                    if (link.name === socialNetwork) {
                        return {
                            ...link,
                            id: 0,
                            enabled: false
                        }
                    } else if (link.id > indexToUpdate ) {
                        return {
                            ...link,
                            id: link.id - 1
                        }
                    } else {
                        return link
                    }
                })
            }

            // almacenar en la base de datos
            queryClient.setQueryData(['user'], (prevData: User) => {
                return {
                    ...prevData,
                    links: JSON.stringify(updatedItems)
                }
            })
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
                    <Button
                        onClick={() => mutate(user)}
                    >Guardar cambios</Button>
                </div>
            </>
        )
    }
