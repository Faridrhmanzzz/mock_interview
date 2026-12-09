import React from 'react'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { getCurrentUser } from "@/lib/actions/auth.action"
import { getAllFeedbackByInterviewId, getInterviewsById } from "@/lib/actions/general.action"
import FeedbackSlider from "@/components/FeedbackSlider"
import { Button } from "@/components/ui/button"

const Page = async ({ params }: RouteParams) => {
    const { id } = await params;
    const user = await getCurrentUser();

    const interview = await getInterviewsById(id);
    if (!interview) redirect('/');

    const feedbackList = await getAllFeedbackByInterviewId({
        interviewId: id,
        userId: user?.userId!
    });

    if (!feedbackList || feedbackList.length === 0) {
        return (
            <section className="flex flex-col items-center gap-6 max-w-3xl w-full mx-auto">
                <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#2F4156]">
                    Feedback on the Interview –{' '}
                    <span className="capitalize">{interview.role}</span> Interview
                </h1>

                <div className="w-full rounded-3xl border border-[#E2D6CC] bg-[#FAF6F3] p-8 text-center shadow-[0_12px_36px_rgba(59,48,43,0.06)] flex flex-col items-center gap-5">
                    <p className="text-base sm:text-lg text-[#6E625B]">
                        No feedback is available for this interview yet. Complete a session first to view your evaluation.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                        <Button
                            asChild
                            className="rounded-full border border-[#E2D6CC] bg-[#F5EFEB] text-[#2F4156] [a]:hover:bg-[#EFE7E0] [a]:hover:text-[#2F4156] font-bold px-6 min-h-10 transition-colors"
                        >
                            <Link href="/">Back to Dashboard</Link>
                        </Button>
                        <Button
                            asChild
                            className="rounded-full border border-[#567C8D] bg-[#567C8D] text-white [a]:hover:bg-[#C8D9E6] [a]:hover:text-[#2F4156] font-bold px-6 min-h-10 transition-colors"
                        >
                            <Link href={`/interview/${id}`}>Start Interview</Link>
                        </Button>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <FeedbackSlider
            feedbackList={feedbackList}
            interview={interview}
            interviewId={id}
        />
    );
};
export default Page