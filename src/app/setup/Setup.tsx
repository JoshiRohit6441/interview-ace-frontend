"use client";

import {
  RiArrowLeftLine,
  RiArrowRightLine,
  RiBrainLine,
  RiCheckLine,
  RiCloudLine,
  RiCodeSSlashLine,
  RiDatabase2Line,
  RiServerLine,
  RiStackLine,
} from "@remixicon/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useMemo, useState } from "react";
import { socket } from "@/src/lib/socket";

const roleOptions = [
  { label: "Frontend Developer", icon: RiCodeSSlashLine },
  { label: "Backend Developer", icon: RiServerLine },
  { label: "MERN Stack", icon: RiStackLine },
  { label: "DSA", icon: RiBrainLine },
  { label: "System Design", icon: RiDatabase2Line },
  { label: "DevOps", icon: RiCloudLine },
];

const experienceOptions = ["Fresher", "1-3 yrs", "3-5 yrs", "5+ yrs"];
const difficultyOptions = ["Easy", "Medium", "Hard"];
const technologySuggestions = [
  "React",
  "Node.js",
  "TypeScript",
  "MongoDB",
  "PostgreSQL",
  "Docker",
  "AWS",
  "Python",
  "Go",
  "GraphQL",
  "Redis",
  "Kubernetes",
];

function Setup() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [role, setRole] = useState("");
  const [experience, setExperience] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [technologyInput, setTechnologyInput] = useState("");
  const [technologies, setTechnologies] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const isContinueDisabled = useMemo(() => {
    if (step === 1) return !role;
    if (step === 2) return !experience;
    if (step === 3) return !difficulty;
    return false;
  }, [difficulty, experience, role, step]);

  const toggleTechnology = (tech: string) => {
    setTechnologies((prev) =>
      prev.includes(tech) ? prev.filter((item) => item !== tech) : [...prev, tech],
    );
  };

  const addTechnology = () => {
    const trimmedValue = technologyInput.trim();
    if (!trimmedValue) return;
    if (!technologies.includes(trimmedValue)) {
      setTechnologies((prev) => [...prev, trimmedValue]);
    }
    setTechnologyInput("");
  };

  const handleContinue = () => {
    if (isContinueDisabled) return;
    if (step < 4) {
      setStep((prev) => prev + 1);
      return;
    }

    if (isSubmitting) return;

    setSubmitError("");
    setIsSubmitting(true);

    if (!socket.connected) {
      socket.connect();
    }

    socket.emit(
      "join_group",
      {
        role,
        difficulty,
        experience,
        techStack: technologies,
      },
      (response: {
        success: boolean;
        message?: string;
        data?: { _id?: string };
      }) => {
        setIsSubmitting(false);

        if (!response?.success || !response?.data?._id) {
          setSubmitError(response?.message || "Failed to create interview room");
          return;
        }

        const queryParams = new URLSearchParams({
          role,
          experience,
          difficulty,
          technologies: technologies.join(","),
          groupId: response.data._id,
        });

        router.push(`/interview?${queryParams.toString()}`);
      },
    );
  };

  const handleBack = () => {
    if (step > 1) {
      setStep((prev) => prev - 1);
    }
  };

  return (
    <section className="min-h-screen border-x border-slate-800 bg-[#0b1020] text-white">
      <div className="border-b border-slate-800">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 md:px-8">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-lg text-slate-300 transition hover:text-white"
          >
            <RiArrowLeftLine size={20} />
            Back
          </Link>

          <div className="flex items-center gap-3">
            {[1, 2, 3, 4].map((item) => (
              <span
                key={item}
                className={`h-2 w-10 rounded-full ${
                  item <= step ? "bg-blue-500" : "bg-slate-700"
                }`}
              />
            ))}
          </div>

          <p className="text-md text-slate-300">{step}/4</p>
        </div>
      </div>

      <div className="mx-auto w-full max-w-6xl px-5 pb-10 pt-14 md:px-8">
        {step === 1 && (
          <>
            <h1 className="text-xl font-bold">Choose your role</h1>
            <p className="mt-2 text-md text-slate-400">
              What position are you preparing for?
            </p>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              {roleOptions.map(({ label, icon: Icon }) => (
                <button
                  type="button"
                  key={label}
                  onClick={() => setRole(label)}
                  className={`rounded-md border p-6 text-left transition ${
                    role === label
                      ? "border-blue-500 bg-blue-500/10"
                      : "border-slate-700 bg-slate-900/50 hover:border-slate-500"
                  }`}
                >
                  <Icon size={20} className="text-slate-400" />
                  <p className="mt-3 text-md font-semibold">{label}</p>
                </button>
              ))}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h1 className="text-xl font-bold">Experience level</h1>
            <p className="mt-4 text-md text-slate-400">
              How many years of experience do you have?
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              {experienceOptions.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setExperience(item)}
                  className={`rounded-md border px-8 py-4 text-md font-semibold transition ${
                    experience === item
                      ? "border-blue-500 bg-blue-500/10 text-white"
                      : "border-slate-700 bg-slate-900/50 text-slate-300 hover:border-slate-500"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <h1 className="text-xl font-bold">Difficulty level</h1>
            <p className="mt-4 text-md text-slate-400">Choose the interview difficulty</p>

            <div className="mt-10 flex flex-wrap gap-4">
              {difficultyOptions.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setDifficulty(item)}
                  className={`rounded-md border px-8 py-4 text-md font-semibold transition ${
                    difficulty === item
                      ? "border-blue-500 bg-blue-500/10 text-white"
                      : "border-slate-700 bg-slate-900/50 text-slate-300 hover:border-slate-500"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </>
        )}

        {step === 4 && (
          <>
            <h1 className="text-xl font-bold">Focus technologies</h1>
            <p className="mt-4 text-md text-slate-400">
              Optionally specify technologies to focus on
            </p>

            <div className="mt-10 flex gap-3">
              <input
                value={technologyInput}
                onChange={(event) => setTechnologyInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    addTechnology();
                  }
                }}
                placeholder="Add a technology..."
                className="w-full rounded-xl border border-slate-700 bg-slate-900/60 px-5 py-3 text-md text-slate-200 outline-none placeholder:text-slate-500 focus:border-blue-500"
              />
              <button
                type="button"
                onClick={addTechnology}
                className="rounded-xl border border-slate-700 bg-slate-900/60 px-6 py-3 text-md font-semibold text-slate-300 transition hover:border-slate-500 hover:text-white"
              >
                Add
              </button>
            </div>

            <div className="mt-10">
              <p className="text-xl text-slate-400">Suggestions:</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {technologySuggestions.map((tech) => {
                  const isSelected = technologies.includes(tech);
                  return (
                    <button
                      key={tech}
                      type="button"
                      onClick={() => toggleTechnology(tech)}
                      className={`rounded-full border px-5 py-2 text-xl transition ${
                        isSelected
                          ? "border-blue-500 bg-blue-500/10 text-blue-300"
                          : "border-slate-700 text-slate-300 hover:border-slate-500"
                      }`}
                    >
                      + {tech}
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        )}

        <div className="mt-14 flex items-center justify-between">
          <div>
            {step > 1 && (
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex items-center gap-3 rounded-xl border border-slate-700 bg-[#0d1426] px-8 py-4 text-md font-semibold text-white transition hover:border-slate-500"
              >
                <RiArrowLeftLine size={22} />
                Back
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={handleContinue}
            disabled={isContinueDisabled || (step === 4 && isSubmitting)}
            className={`inline-flex items-center gap-3 rounded-xl px-8 py-4 text-md font-semibold transition ${
              isContinueDisabled || (step === 4 && isSubmitting)
                ? "cursor-not-allowed bg-blue-600/55 text-slate-300"
                : "bg-blue-600 text-white hover:bg-blue-500"
            }`}
          >
            {step === 4 ? (isSubmitting ? "Creating..." : "Enter Room") : "Continue"}
            {step === 4 ? <RiCheckLine size={24} /> : <RiArrowRightLine size={24} />}
          </button>
        </div>
        {submitError ? <p className="mt-4 text-sm text-red-400">{submitError}</p> : null}
      </div>
    </section>
  );
}

export default Setup;
