import React from 'react'
import dayjs from 'dayjs';
import Image from "next/image";
import { getRandomInterviewCover } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import DisplayTechIcons from "@/components/DisplayTechIcons";
import { getAllFeedbackByInterviewId } from "@/lib/actions/general.action";
import { Calendar, CheckCircle2, Clock, Star } from "lucide-react";

export const InterviewCard = async ({
                                  interviewId,
                                  userId,
                                  role,
                                  type,
                                  techstack,
                                  createdAt
                              }: InterviewCardProps) => {

    const feedbackList = userId && interviewId
        ? await getAllFeedbackByInterviewId({ interviewId, userId })
        : null;
    const feedback = feedbackList?.[feedbackList.length - 1] ?? null;

    // ✅ Normalize type
    const normalizedType = /mix/gi.test(type) ? 'Mixed' : type;

    // ✅ Dynamic badge color
    const badgeColor =
        normalizedType === "Technical"
            ? "bg-[#2F4156]"
            : normalizedType === "Mixed"
                ? "bg-[#8B5E4B]"
                : "bg-[#6E625B]";

    const formattedDate = dayjs(
        feedback?.createdAt || createdAt || Date.now()
    ).format('MMM D, YYYY');

    return (
        <div className="w-full h-full flex flex-col overflow-hidden rounded-2xl border border-[#E2D6CC] bg-[#FAF6F3] shadow-[0_12px_36px_rgba(59,48,43,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#567C8D]/60 hover:shadow-[0_16px_40px_rgba(47,65,86,0.10)]">
            {/* ✅ SPLIT HEADER: TYPE BADGE & STATUS */}
            <div className="flex items-center justify-between gap-2 border-b border-[#E2D6CC] bg-[#F5EFEB] px-5 py-3">
                <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize text-[#F5EFEB] ${badgeColor}`}>
                    {normalizedType}
                </span>

                {feedback ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C8D9E6] bg-[#E7F0F5] px-3 py-1 text-xs font-semibold text-[#2F4156]">
                        <CheckCircle2 className="size-3.5 text-[#567C8D]" />
                        Completed
                    </span>
                ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2D6CC] bg-[#FAF6F3] px-3 py-1 text-xs font-semibold text-[#6E625B]">
                        <Clock className="size-3.5 text-[#8B5E4B]" />
                        Not Taken
                    </span>
                )}
            </div>

            {/* ✅ BODY: COVER + SCORE HIGHLIGHT + INFO */}
            <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                <div className="flex flex-col gap-4">
                    <div className="flex items-start justify-between gap-4">
                        <div className="size-16 shrink-0 rounded-full border border-[#E2D6CC] bg-white p-2.5 flex items-center justify-center overflow-hidden">
                            <Image
                                src={getRandomInterviewCover()}
                                alt="cover image"
                                width={64}
                                height={64}
                                className="size-full object-contain"
                            />
                        </div>

                        {feedback ? (
                            <div className="flex items-center gap-1.5 rounded-xl border border-[#E2D6CC] bg-[#F5EFEB] px-3 py-1.5">
                                <Star className="size-4 text-[#C58B3B] fill-[#C58B3B]" />
                                <p className="text-base font-bold text-[#2C2522]">
                                    {feedback.totalScore}
                                    <span className="text-xs font-medium text-[#6E625B]">/100</span>
                                </p>
                            </div>
                        ) : (
                            <div className="flex items-center gap-1.5 rounded-xl border border-dashed border-[#E2D6CC] bg-[#F5EFEB]/50 px-3 py-1.5">
                                <Star className="size-4 text-[#6E625B]/60" />
                                <p className="text-xs font-semibold text-[#6E625B]">---/100</p>
                            </div>
                        )}
                    </div>

                    <div>
                        <h3 className="text-xl font-semibold capitalize leading-snug text-[#2C2522]">
                            {role} Interview
                        </h3>

                        <div className="mt-2 flex items-center gap-2">
                            <Calendar className="size-4 text-[#6E625B]" />
                            <p className="text-sm text-[#6E625B]">{formattedDate}</p>
                        </div>
                    </div>

                    <p className="line-clamp-3 text-sm leading-relaxed text-[#6E625B]">
                        {feedback?.finalAssessment ||
                            "You haven't taken the interview yet. Take it now to improve your skills."}
                    </p>
                </div>
            </div>

            {/* ✅ FOOTER: TECH STACK & ACTION */}
            <div className="flex items-center justify-between gap-3 border-t border-[#E2D6CC] px-6 py-4">
                <DisplayTechIcons techStack={techstack} />

                <Button asChild className="w-fit rounded-full border border-[#567C8D] bg-[#567C8D] text-white [a]:hover:bg-[#C8D9E6] [a]:hover:text-[#2F4156] font-bold px-5 min-h-10 transition-colors">
                    <Link
                        href={
                            feedback
                                ? `/interview/${interviewId}/feedback`
                                : `/interview/${interviewId}`
                        }
                    >
                        {feedback ? 'Check Feedback' : 'View Interview'}
                    </Link>
                </Button>
            </div>
        </div>
    )
}

export default InterviewCard