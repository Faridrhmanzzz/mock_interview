'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import dayjs from 'dayjs'
import { Button } from '@/components/ui/button'
import {
    ArrowLeft,
    Calendar,
    CheckCircle2,
    ChevronLeft,
    ChevronRight,
    RotateCcw,
    Star,
    TrendingUp,
} from 'lucide-react'

interface FeedbackSliderProps {
    feedbackList: Feedback[]
    interview: Interview
    interviewId: string
}

const getScoreMeta = (score: number) => {
    if (score >= 75) {
        return {
            label: 'Strong',
            barClass: 'bg-[#0F766E]',
            badgeClass: 'border-[#B7DFD8] bg-[#E6F4F1] text-[#0F766E]',
        }
    }
    if (score >= 50) {
        return {
            label: 'Good Progress',
            barClass: 'bg-[#C58B3B]',
            badgeClass: 'border-[#F3D89B] bg-[#FEF3C7] text-[#92400E]',
        }
    }
    return {
        label: 'Needs Improvement',
        barClass: 'bg-[#B45349]',
        badgeClass: 'border-[#F5B8B8] bg-[#FEE2E2] text-[#991B1B]',
    }
}

const FeedbackSlider = ({ feedbackList, interview, interviewId }: FeedbackSliderProps) => {
    // Default: tampilkan attempt paling baru (index terakhir)
    const [activeIndex, setActiveIndex] = useState(feedbackList.length - 1)
    const feedback = feedbackList[activeIndex]

    const hasPrev = activeIndex > 0
    const hasNext = activeIndex < feedbackList.length - 1

    const totalScore = Math.max(0, Math.min(100, feedback?.totalScore ?? 0))
    const totalMeta = getScoreMeta(totalScore)
    const attemptNumber = feedback?.attemptNumber ?? activeIndex + 1

    return (
        <section className="flex flex-col gap-6 max-w-5xl w-full mx-auto">
            {/* Header */}
            <div className="flex flex-col items-center text-center gap-2">
                <span className="rounded-full border border-[#E2D6CC] bg-[#FAF6F3] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#567C8D]">
                    {interview.level} • {interview.type}
                </span>
                <h1 className="text-3xl sm:text-4xl font-bold text-[#2F4156]">
                    Feedback on the Interview –{' '}
                    <span className="capitalize">{interview.role}</span> Interview
                </h1>
            </div>

            {/* Attempt Switcher */}
            {feedbackList.length > 1 && (
                <div className="flex flex-wrap items-center justify-center gap-2">
                    <button
                        type="button"
                        onClick={() => setActiveIndex((prev) => prev - 1)}
                        disabled={!hasPrev}
                        aria-label="Previous attempt"
                        className="inline-flex items-center gap-1 rounded-full border border-[#E2D6CC] bg-[#FAF6F3] px-3 py-2 text-sm font-semibold text-[#2F4156] transition-colors hover:bg-[#567C8D] hover:text-white cursor-pointer disabled:opacity-40 disabled:pointer-events-none"
                    >
                        <ChevronLeft className="size-4" />
                        <span className="max-sm:hidden">Previous</span>
                    </button>

                    <div className="flex flex-row gap-2 flex-wrap justify-center">
                        {feedbackList.map((fb, index) => (
                            <button
                                key={fb.feedbackId}
                                type="button"
                                onClick={() => setActiveIndex(index)}
                                className={`px-4 py-2 rounded-full border text-sm font-semibold cursor-pointer transition-colors duration-200 ${
                                    index === activeIndex
                                        ? 'border-[#2F4156] bg-[#2F4156] text-white'
                                        : 'border-[#E2D6CC] bg-[#FAF6F3] text-[#2F4156] hover:bg-[#EFE7E0]'
                                }`}
                            >
                                Take {fb.attemptNumber ?? index + 1}
                            </button>
                        ))}
                    </div>

                    <button
                        type="button"
                        onClick={() => setActiveIndex((prev) => prev + 1)}
                        disabled={!hasNext}
                        aria-label="Next attempt"
                        className="inline-flex items-center gap-1 rounded-full border border-[#E2D6CC] bg-[#FAF6F3] px-3 py-2 text-sm font-semibold text-[#2F4156] transition-colors hover:bg-[#567C8D] hover:text-white cursor-pointer disabled:opacity-40 disabled:pointer-events-none"
                    >
                        <span className="max-sm:hidden">Next</span>
                        <ChevronRight className="size-4" />
                    </button>
                </div>
            )}

            {/* Hero Summary Card */}
            <div className="rounded-3xl border border-[#E2D6CC] bg-[#FAF6F3] p-6 sm:p-8 shadow-[0_12px_36px_rgba(59,48,43,0.06)]">
                <div className="flex flex-col md:flex-row gap-6 md:items-center">
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-[#E2D6CC] bg-[#F5EFEB] px-6 py-5 md:min-w-[200px] text-center">
                        <div className="flex items-center gap-1.5 text-sm font-semibold text-[#6E625B]">
                            <Star className="size-4 text-[#C58B3B] fill-[#C58B3B]" />
                            <span>Overall Score</span>
                        </div>
                        <div className="mt-2 flex items-baseline gap-1">
                            <span className="text-4xl font-bold text-[#2C2522]">{totalScore}</span>
                            <span className="text-base font-medium text-[#6E625B]">/100</span>
                        </div>
                        <span
                            className={`mt-3 rounded-full border px-3 py-0.5 text-xs font-semibold ${totalMeta.badgeClass}`}
                        >
                            {totalMeta.label}
                        </span>
                    </div>

                    <div className="flex-1 flex flex-col gap-3">
                        <div className="flex flex-wrap items-center gap-3 text-sm text-[#6E625B]">
                            <span className="rounded-full border border-[#E2D6CC] bg-[#F5EFEB] px-3 py-0.5 font-semibold text-[#2F4156]">
                                Take {attemptNumber}
                            </span>
                            <div className="flex items-center gap-1.5">
                                <Calendar className="size-4 text-[#567C8D]" />
                                <span>
                                    {feedback?.createdAt
                                        ? dayjs(feedback.createdAt).format('MMM D, YYYY • h:mm A')
                                        : 'N/A'}
                                </span>
                            </div>
                        </div>

                        <h2 className="text-xl font-semibold text-[#2C2522]">Final Assessment</h2>
                        <p className="text-base leading-relaxed text-[#6E625B]">
                            {feedback?.finalAssessment || 'No overall summary available for this attempt.'}
                        </p>
                    </div>
                </div>
            </div>

            {/* Interview Breakdown */}
            <div className="flex flex-col gap-4">
                <h2 className="text-2xl font-semibold text-[#2F4156]">Breakdown of the Interview</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {feedback?.categoryScores?.map((category, index) => {
                        const score = Math.max(0, Math.min(100, category.score ?? 0))
                        const meta = getScoreMeta(score)

                        return (
                            <div
                                key={`${category.name}-${index}`}
                                className="flex flex-col gap-3 rounded-2xl border border-[#E2D6CC] bg-[#FAF6F3] p-5 shadow-[0_8px_24px_rgba(59,48,43,0.05)]"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <p className="text-base font-semibold text-[#2C2522]">
                                        {index + 1}. {category.name}
                                    </p>
                                    <span
                                        className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-bold ${meta.badgeClass}`}
                                    >
                                        {score}/100
                                    </span>
                                </div>

                                <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#E8DFD7]">
                                    <div
                                        className={`h-full rounded-full transition-all duration-300 ${meta.barClass}`}
                                        style={{ width: `${score}%` }}
                                    />
                                </div>

                                <p className="text-sm leading-relaxed text-[#6E625B]">{category.comment}</p>
                            </div>
                        )
                    })}
                </div>
            </div>

            {/* Strengths & Areas for Improvement */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-4 rounded-2xl border border-[#E2D6CC] bg-[#FAF6F3] p-6 shadow-[0_8px_24px_rgba(59,48,43,0.05)]">
                    <div className="flex items-center gap-3">
                        <span className="flex size-9 items-center justify-center rounded-full bg-[#E6F4F1] text-[#0F766E]">
                            <CheckCircle2 className="size-5" />
                        </span>
                        <h3 className="text-xl font-semibold text-[#2C2522]">Strengths</h3>
                    </div>

                    {feedback?.strengths?.length ? (
                        <ul className="flex flex-col gap-2.5 list-none">
                            {feedback.strengths.map((strength, index) => (
                                <li
                                    key={index}
                                    className="flex items-start gap-2.5 text-sm sm:text-base leading-relaxed text-[#6E625B]"
                                >
                                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#0F766E]" />
                                    <span>{strength}</span>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-sm text-[#6E625B]">No strengths highlighted for this attempt.</p>
                    )}
                </div>

                <div className="flex flex-col gap-4 rounded-2xl border border-[#E2D6CC] bg-[#FAF6F3] p-6 shadow-[0_8px_24px_rgba(59,48,43,0.05)]">
                    <div className="flex items-center gap-3">
                        <span className="flex size-9 items-center justify-center rounded-full bg-[#FEF3C7] text-[#B45309]">
                            <TrendingUp className="size-5" />
                        </span>
                        <h3 className="text-xl font-semibold text-[#2C2522]">Areas for Improvement</h3>
                    </div>

                    {feedback?.areasForImprovement?.length ? (
                        <ul className="flex flex-col gap-2.5 list-none">
                            {feedback.areasForImprovement.map((area, index) => (
                                <li
                                    key={index}
                                    className="flex items-start gap-2.5 text-sm sm:text-base leading-relaxed text-[#6E625B]"
                                >
                                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#C58B3B]" />
                                    <span>{area}</span>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p className="text-sm text-[#6E625B]">
                            No specific improvement areas recorded for this attempt.
                        </p>
                    )}
                </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <Button
                    asChild
                    className="flex-1 rounded-full border border-[#E2D6CC] bg-[#FAF6F3] text-[#2F4156] [a]:hover:bg-[#EFE7E0] [a]:hover:text-[#2F4156] font-bold min-h-11 transition-colors"
                >
                    <Link href="/" className="flex items-center justify-center gap-2">
                        <ArrowLeft className="size-4" />
                        <span>Back to Dashboard</span>
                    </Link>
                </Button>

                <Button
                    asChild
                    className="flex-1 rounded-full border border-[#567C8D] bg-[#567C8D] text-white [a]:hover:bg-[#C8D9E6] [a]:hover:text-[#2F4156] font-bold min-h-11 transition-colors"
                >
                    <Link href={`/interview/${interviewId}`} className="flex items-center justify-center gap-2">
                        <RotateCcw className="size-4" />
                        <span>Retake Interview</span>
                    </Link>
                </Button>
            </div>
        </section>
    )
}

export default FeedbackSlider
