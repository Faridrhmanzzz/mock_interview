import { getInterviewsById } from "@/lib/actions/general.action";
import { redirect } from "next/navigation";
import { getRandomInterviewCover } from "@/lib/utils";
import Image from "next/image";
import DisplayTechIcons from "@/components/DisplayTechIcons";
import Agent from "@/components/Agent";
import { getCurrentUser } from "@/lib/actions/auth.action";

const Page = async ({ params }: RouteParams) => {
    const { id } = await params;
    const user = await getCurrentUser();
    const interview = await getInterviewsById(id);

    if (!interview) redirect('/');

    return (
        <div className="flex flex-col gap-8"> {/* Gunakan div sebagai pembungkus utama */}
            <div className="flex flex-row gap-4 justify-between">
                <div className="flex flex-row gap-4 items-center max-sm:flex-col">
                    <div className="flex flex-row gap-4 items-center">
                        <div className="size-[40px] rounded-full border border-[#E2D6CC] bg-white p-1.5 flex items-center justify-center overflow-hidden shrink-0">
                            <Image
                                src={interview.coverImage || getRandomInterviewCover()}
                                alt="cover-image"
                                width={40}
                                height={40}
                                className="size-full object-contain"
                            />
                        </div>
                        <h3 className="capitalize font-bold text-xl text-[#2F4156]">{interview.role} Interview</h3>
                    </div>

                    <DisplayTechIcons techStack={interview.techstack} />
                </div>

                <p className="bg-dark-200 px-4 py-2 rounded-lg h-fit capitalize">{interview.type}</p>
            </div>

            <Agent
                userName={user?.name || ''}
                userId={user?.userId!}
                interviewId={id}
                type="interview"
                questions={interview.questions}
            />
        </div> // Tutup pembungkus utama
    );
};

export default Page;