import React from 'react'
import Image from "next/image";
import { getTechLogos, cn } from "@/lib/utils";

const DisplayTechIcons = async ({ techStack }: TechIconProps) => {
    const techIcons = await getTechLogos(techStack);

    return (
        <div className="flex flex-row">
            {techIcons.slice(0, 3).map(({ tech, url }, index) => (
                <div key={tech} className={cn("relative group bg-[#EFE7E0] border border-[#E2D6CC] rounded-full p-2 flex-center", index >= 1 && '-ml-3')}>
                    <span className="tech-tooltip !bg-[#3B302B] !text-[#F5EFEB]">{tech}</span>
                    <Image
                        src={url}
                        alt={tech}
                        width={100}
                        height={100}
                        className="size-5 object-contain"
                    />
                </div>
            ))}
        </div>
    )
}

export default DisplayTechIcons