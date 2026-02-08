import type { SocialNetworks, UserHandle } from "../Views/types/ElementsRegister"

type HandleDataProps = {
    data: UserHandle
}


export default function HandleData({ data }: HandleDataProps) {

    const links: SocialNetworks[] = JSON.parse(data.links).filter((link: SocialNetworks) => link.enabled)

    return (
        <div className="space-y-6 text-white">
            <p className="text-xl text-center font-black">{data.handle}</p>
            {
                data.image &&
                <img src={data.image} className="max-w-62.5 mx-auto" />
            }
            <p className="text-lg text-center font-bold">{data.description}</p>
            <div className="mt-20 flex flex-col gap-6">
                { links.length ? 
                    links.map((link) => (
                        <a
                            key={link.name}
                            className="bg-white px-5 py-2 flex items-center gap-5 rounded-lg"
                            href={link.url}
                            target="_blank"
                            rel="noreferrer noopener"
                        >
                            <img src={`/social/icon_${link.name}.svg`} alt="imagenes de red social" className="w-12"/>
                            <p className="text-black capitalize font-bold text-lg">Visita mi: {link.name}</p>
                        </a>
                    )) :
                    <p className="text-center ">No hay enlaces en este perfil</p>
                }
            </div>
        </div>
    )
}
