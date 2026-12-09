import React from 'react'

interface InterviewSectionProps {
    title: string
    count: number
    emptyMessage: string
    children: React.ReactNode
}

const InterviewSection = ({
    title,
    count,
    emptyMessage,
    children,
}: InterviewSectionProps) => {
    return (
        <section className="flex flex-col gap-6 mt-8">
            <div className="flex items-center gap-3">
                <h2 className="text-[#2F4156]">{title}</h2>
                {count > 0 && (
                    <span className="rounded-full border border-[#E2D6CC] bg-[#FAF6F3] px-3 py-0.5 text-sm font-semibold text-[#6E625B]">
                        {count}
                    </span>
                )}
            </div>

            {count > 0 ? (
                <div className="vertical-scrollbar max-h-[500px] w-full overflow-y-auto pr-2">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch pb-1">
                        {children}
                    </div>
                </div>
            ) : (
                <p className="text-[#3A526B]">{emptyMessage}</p>
            )}
        </section>
    )
}

export default InterviewSection
