import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import InterviewCard from "@/components/InterviewCard";
import InterviewSection from "@/components/InterviewSection";
import { getCurrentUser } from "@/lib/actions/auth.action";
import { getInterviewsByUserId, getAllFeedbackByInterviewId } from "@/lib/actions/general.action";

const StepLabel = ({ children }: { children: React.ReactNode }) => (
    <span className="font-semibold text-[#2C2522] px-0.5">{children}</span>
);

const HOW_TO_USE_STEPS = [
    <>
        Click the{" "}<StepLabel>Start an Interview</StepLabel>{" "}button on the left to create your interview simulation template.
    </>,
    <>
        On the next page, click{" "}<StepLabel>Start Interview</StepLabel>{" "}and complete the Q&amp;A session. Click{" "}<StepLabel>End Call</StepLabel>{" "}when you&apos;re finished.
    </>,
    <>
        Scroll down to the{" "}<StepLabel>Take an Interview</StepLabel>{" "}section to find the interview template you created.
    </>,
    <>
        Click{" "}<StepLabel>View Interview</StepLabel>{" "}on your selected interview simulation template.
    </>,
    <>
        On the next page, click{" "}<StepLabel>Start Interview</StepLabel>{" "}to begin the simulation. Click{" "}<StepLabel>End Call</StepLabel>{" "}once you&apos;re done.
    </>,
    <>
        Your results and evaluation will appear automatically, or you can go to{" "}<StepLabel>Your Completed Interview Simulation</StepLabel>{" "} section and click{" "}<StepLabel>Check Feedback</StepLabel>{" "}to view them anytime.
    </>,
];

const Page = async () => {
    const user = await getCurrentUser();

    const userInterviews = await getInterviewsByUserId(user?.userId!);

    const interviewsWithFeedback = await Promise.all(
        (userInterviews || []).map(async (interview) => {
            const feedbackList = await getAllFeedbackByInterviewId({
                interviewId: interview.interviewId,
                userId: user?.userId!
            });
            return { ...interview, hasFeedback: !!feedbackList?.length };
        })
    );

    const completedInterviews = interviewsWithFeedback.filter((i) => i.hasFeedback);
    const pendingInterviews = interviewsWithFeedback.filter((i) => !i.hasFeedback);

    return (
        <div>
            <section className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-8 rounded-3xl border border-[#E2D6CC] bg-[#FAF6F3] px-10 py-8 max-sm:px-6 shadow-[0_12px_36px_rgba(59,48,43,0.06)]">
                <div className="flex flex-col gap-6 lg:max-w-md">
                    <h2 className="text-[#2C2522]">Let&apos;s Practice Your Interview With AI and Get Your Feedback</h2>
                    <p className="text-lg text-[#6E625B]">
                        Click Button Below to make Your Own Template
                    </p>
                    <Button asChild className="w-fit rounded-full border border-[#567C8D] bg-[#567C8D] text-white [a]:hover:bg-[#C8D9E6] [a]:hover:text-[#2F4156] font-bold px-5 min-h-10 max-sm:w-full transition-colors">
                        <Link href="/interview">Start an Interview</Link>
                    </Button>
                </div>

                <div className="flex-1 rounded-2xl border border-[#E2D6CC] bg-[#F5EFEB]/80 p-5">
                    <div className="flex items-center justify-between gap-2 mb-3">
                        <h3 className="text-lg font-semibold text-[#2F4156]">How to Use</h3>
                        <span className="text-xs font-medium text-[#567C8D]">Scroll for steps</span>
                    </div>

                    <ol className="vertical-scrollbar max-h-[195px] overflow-y-auto pr-2 space-y-3">
                        {HOW_TO_USE_STEPS.map((step, index) => (
                            <li key={index} className="flex items-start gap-3 text-sm leading-relaxed text-[#6E625B]">
                                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#567C8D] text-xs font-bold text-white mt-0.5">
                                    {index + 1}
                                </span>
                                <span>{step}</span>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <InterviewSection
                title="Your Completed Interview Simulation"
                count={completedInterviews.length}
                emptyMessage="You haven't taken any interviews yet"
            >
                {completedInterviews.map((interview) => (
                    <InterviewCard
                        {...interview}
                        userId={user?.userId}
                        key={interview.interviewId}
                    />
                ))}
            </InterviewSection>

            <InterviewSection
                title="Take an Interview"
                count={pendingInterviews.length}
                emptyMessage="There are no new interviews available"
            >
                {pendingInterviews.map((interview) => (
                    <InterviewCard
                        {...interview}
                        userId={user?.userId}
                        key={interview.interviewId}
                    />
                ))}
            </InterviewSection>
        </div>
    );
};

export default Page;