"use client";

import {
  RiArrowRightSLine,
  RiChat3Line,
  RiRobot2Line,
  RiSendPlaneFill,
  RiShutDownLine,
} from "@remixicon/react";
import { socket } from "@/src/lib/socket";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useMemo, useState } from "react";
type InterviewMessage = {
  _id?: string;
  content: string;
  type: "question" | "answer";
  messageBy: "assistant" | "user";
};

type AnswerFeedback = {
  score?: number;
  strengths?: string[];
  weaknesses?: string[];
  suggestions?: string;
};

const mergeMessage = (list: InterviewMessage[], item?: InterviewMessage) => {
  if (!item) return list;
  if (item._id && list.some((existing) => existing._id === item._id)) {
    return list;
  }
  return [...list, item];
};

export default function InterviewPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [answer, setAnswer] = useState("");
  const [messages, setMessages] = useState<InterviewMessage[]>([]);
  const [isInterviewLoading, setIsInterviewLoading] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [isEnding, setIsEnding] = useState(false);
  const [sessionEnded, setSessionEnded] = useState(false);
  const [error, setError] = useState("");
  const [feedbackByMessageId, setFeedbackByMessageId] = useState<
    Record<string, AnswerFeedback>
  >({});

  const role = searchParams.get("role") || "Frontend";
  const difficulty = searchParams.get("difficulty") || "Hard";
  const groupId = searchParams.get("groupId");

  const badgeText = useMemo(() => {
    const shortRole = role.replace(" Developer", "");
    return `${shortRole} · ${difficulty}`;
  }, [difficulty, role]);

  const questionCount = useMemo(
    () => messages.filter((item) => item.type === "question").length,
    [messages],
  );

  useEffect(() => {
    if (!groupId) {
      setError("Interview room not found. Please create a new room from setup.");
      setIsInterviewLoading(false);
      return;
    }

    if (!socket.connected) {
      socket.connect();
    }

    socket.emit("join_chat", groupId);

    const handleMessageSent = (payload: {
      newQuestion?: InterviewMessage;
      prevAnswer?: InterviewMessage;
      feedback?: AnswerFeedback;
    }) => {
      setMessages((prev) => {
        let updated = mergeMessage(prev, payload.prevAnswer);
        updated = mergeMessage(updated, payload.newQuestion);
        return updated;
      });

      if (payload.prevAnswer?._id && payload.feedback) {
        setFeedbackByMessageId((prev) => ({
          ...prev,
          [payload.prevAnswer!._id!]: payload.feedback!,
        }));
      }
    };

    const handleInterviewInProcess = () => {
      setIsInterviewLoading(true);
    };

    const handleInterviewCompleted = () => {
      setIsInterviewLoading(false);
      setIsSending(false);
    };

    const handleGroupEnded = () => {
      setSessionEnded(true);
      setIsSending(false);
      setIsInterviewLoading(false);
    };

    socket.on("message_sent", handleMessageSent);
    socket.on("interview_in_process", handleInterviewInProcess);
    socket.on("interview_process_completed", handleInterviewCompleted);
    socket.on("group_ended", handleGroupEnded);

    socket.emit(
      "start_interview",
      groupId,
      (response: { success: boolean; message?: string; data?: InterviewMessage }) => {
        if (!response?.success) {
          setError(response?.message || "Failed to start interview");
          setIsInterviewLoading(false);
          return;
        }

        setMessages((prev) => mergeMessage(prev, response.data));
        setIsInterviewLoading(false);
      },
    );

    return () => {
      socket.off("message_sent", handleMessageSent);
      socket.off("interview_in_process", handleInterviewInProcess);
      socket.off("interview_process_completed", handleInterviewCompleted);
      socket.off("group_ended", handleGroupEnded);
    };
  }, [groupId]);

  const handleSendAnswer = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedAnswer = answer.trim();

    if (!trimmedAnswer || !groupId || sessionEnded || isSending || isInterviewLoading) {
      return;
    }

    setError("");
    setIsSending(true);
    setAnswer("");

    socket.emit(
      "send_message",
      { message: trimmedAnswer, groupId },
      (response: {
        success: boolean;
        message?: string;
        data?: {
          newQuestion?: InterviewMessage;
          prevAnswer?: InterviewMessage;
          feedback?: AnswerFeedback;
        };
      }) => {
        if (!response?.success) {
          setError(response?.message || "Failed to send answer");
          setIsSending(false);
          return;
        }

        const payload = response.data;
        setMessages((prev) => {
          let updated = mergeMessage(prev, payload?.prevAnswer);
          updated = mergeMessage(updated, payload?.newQuestion);
          return updated;
        });

        if (payload?.prevAnswer?._id && payload?.feedback) {
          setFeedbackByMessageId((prev) => ({
            ...prev,
            [payload.prevAnswer!._id!]: payload.feedback!,
          }));
        }
      },
    );
  };

  const handleEndInterview = () => {
    if (!groupId || isEnding || sessionEnded) return;

    setIsEnding(true);
    setError("");

    socket.emit(
      "end_message",
      { groupId },
      (response: { success: boolean; message?: string }) => {
        setIsEnding(false);

        if (!response?.success) {
          setError(response?.message || "Failed to end interview");
          return;
        }

        setSessionEnded(true);
        router.push("/dashboard");
      },
    );
  };

  return (
    <section className="flex min-h-screen flex-col bg-[#0b1020] text-white">
      <header className="border-b border-slate-800">
        <div className="flex h-14 items-center justify-between px-4 md:px-6">
          <div className="flex items-center gap-3">
            <p className="text-2xl font-bold">
              Echo<span className="text-blue-500">Prep</span>
            </p>
            <span className="rounded-full border border-slate-700 bg-slate-900/70 px-3 py-1 text-sm text-slate-300">
              {badgeText}
            </span>
          </div>

          <button
            type="button"
            onClick={handleEndInterview}
            disabled={isEnding || sessionEnded}
            className={`inline-flex items-center gap-2 text-sm transition ${
              isEnding || sessionEnded
                ? "cursor-not-allowed text-slate-500"
                : "text-slate-300 hover:text-white"
            }`}
          >
            <RiShutDownLine size={16} />
            {sessionEnded ? "Interview Ended" : isEnding ? "Ending..." : "End Interview"}
          </button>
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        <aside className="hidden w-64 border-r border-slate-800 px-6 py-8 lg:block">
          <div className="rounded-2xl border border-slate-700 bg-slate-900/60 p-6 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600/25 text-blue-400">
              <RiRobot2Line size={30} />
            </div>
            <p className="mt-4 text-xl font-semibold">AI Interviewer</p>
            <p className="mt-1 text-sm text-emerald-400">
              • {isInterviewLoading ? "Thinking" : "Listening"}
            </p>
          </div>

          <div className="mt-10 space-y-4 text-slate-300">
            <p className="inline-flex items-center gap-2">
              <span className="text-lg">#</span>
              Q{questionCount} of 10
            </p>
          </div>
        </aside>

        <main className="flex min-w-0 flex-1 flex-col">
          <div className="flex-1 overflow-y-auto p-4 md:p-6">
            {!messages.length && !isInterviewLoading ? (
              <div className="rounded-2xl border border-slate-700 bg-slate-900/60 p-4 text-sm text-slate-300">
                No questions yet. Start from setup again if this room is invalid.
              </div>
            ) : null}

            {messages.map((message, index) => {
              const isAssistant = message.messageBy === "assistant";
              const feedback = message._id ? feedbackByMessageId[message._id] : undefined;

              return (
                <div
                  key={message._id || `${message.type}-${index}`}
                  className={`mb-4 flex items-start gap-3 ${
                    isAssistant ? "justify-start" : "justify-end"
                  }`}
                >
                  {isAssistant ? (
                    <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-600/20 text-blue-400">
                      <RiRobot2Line size={18} />
                    </div>
                  ) : null}

                  <div
                    className={`max-w-4xl rounded-2xl border px-5 py-4 ${
                      isAssistant
                        ? "border-slate-700 bg-slate-900/70 text-slate-200"
                        : "border-blue-500/40 bg-blue-500/10 text-blue-100"
                    }`}
                  >
                    <p className="leading-relaxed">{message.content}</p>

                    {feedback ? (
                      <div className="mt-3 rounded-xl border border-slate-700/60 bg-slate-900/60 p-3 text-sm text-slate-300">
                        <p className="font-semibold text-white">
                          Score: {feedback.score ?? "N/A"}
                        </p>
                        {feedback.suggestions ? (
                          <p className="mt-1 text-slate-400">{feedback.suggestions}</p>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="border-t border-slate-800 p-4 md:p-5">
            {error ? <p className="mb-3 text-sm text-red-400">{error}</p> : null}

            <form onSubmit={handleSendAnswer} className="flex items-center gap-3">
              <div className="relative w-full">
                <input
                  value={answer}
                  onChange={(event) => setAnswer(event.target.value)}
                  placeholder="Type your answer..."
                  disabled={sessionEnded}
                  className="h-14 w-full rounded-xl border border-slate-700 bg-slate-900/70 px-5 pr-12 text-sm text-white placeholder:text-slate-500 outline-none focus:border-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={sessionEnded || isInterviewLoading || isSending}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md bg-blue-600 p-2 text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:bg-blue-600/50"
                  aria-label="Send answer"
                >
                  <RiSendPlaneFill size={16} />
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </section>
  );
}
