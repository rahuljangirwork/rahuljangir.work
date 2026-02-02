"use client";

import {
  SplitCard,
  SplitCardContent,
  SplitCardHeader,
  SplitCardBody,
} from "@/app/components/cards/split-card";
import EmailToast from "@/app/components/ui/email-toast";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { AnimatedTabs } from "./ui/animated-tabs";

export default function About() {
  const [activeTab, setActiveTab] = useState("tldr");

  const variants = {
    enter: { opacity: 0, y: 20 },
    center: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  const tabs = [
    { id: "tldr", label: "TL;DR" },
    { id: "long-story", label: "Long Story" },
  ];

  return (
    <SplitCard className="my-24 text-palette-2">
      <SplitCardContent side="all">
        <SplitCardHeader className="flex flex-col md:flex-row md:justify-between md:items-center mb-4 gap-4">
          <motion.h1
            className="text-left md:text-center font-bold text-3xl"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            About the site<span className="text-palette-4">.</span>
          </motion.h1>

          {/* Use your animated tabs instead of plain buttons */}
          <AnimatedTabs
            tabs={tabs}
            defaultTab="tldr"
            onChange={(tabId) => setActiveTab(tabId)}
          />
        </SplitCardHeader>

        <SplitCardBody className="flex flex-col gap-3 min-h-[200px]">
          <AnimatePresence mode="wait">
            {activeTab === "tldr" ? (
              <motion.div
                key="tldr"
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-2 text-md text-left text-pretty"
              >
                <p>
                  <strong>Rahul Jangir</strong> — Infrastructure &amp; Software Engineer from{" "}
                  <span className="text-palette-4">Rajasthan, India</span>. I manage machines, automate deployments, and build scalable systems from ground up.
                </p>
                <p>
                  My core expertise: Infrastructure, DevOps, CI/CD pipelines, and system maintenance. I also build frontend &amp; backend — so I understand the full picture.
                </p>
                <p>
                  <strong>Tech stack:</strong> Linux, Docker, Kubernetes, CI/CD, AWS, Next.js, Angular, TypeScript. Always learning, always shipping.
                </p>
                <p>
                  Built with{" "}
                  <Link
                    href="https://nextjs.org/"
                    className="text-palette-4 hover:underline"
                  >
                    Next.js
                  </Link>
                  , TypeScript, Tailwind CSS &amp;{" "}
                  <Link
                    href="https://ui.shadcn.com/"
                    className="text-palette-4 hover:underline"
                  >
                    shadcn
                  </Link>
                  . View the{" "}
                  <Link
                    href="https://github.com/rahuljangirwork/rahuljangir.work"
                    className="text-palette-4 hover:underline"
                  >
                    source code
                  </Link>
                  .
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="long-story"
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-3 text-md text-left text-pretty"
              >
                <p>
                  I&apos;m <strong>Rahul Jangir</strong> — an Infrastructure & Software Engineer from{" "}
                  <span className="text-palette-4">Rajasthan, India</span>. The warm earthy tones of this site are inspired by my homeland — the desert state that shaped my curiosity and discipline.
                </p>

                <p>
                  <strong>My core expertise:</strong> DevOps, infrastructure management, CI/CD pipelines, server maintenance, and automated deployments. I work with machines daily — setting them up, keeping them running, and scaling them efficiently.
                </p>

                <p>
                  I also build full-stack applications. Frontend, backend, databases — I understand the complete picture. This helps me deploy and maintain systems better because I know how the code works under the hood.
                </p>

                <p>
                  <strong>Tech I work with:</strong> Linux, Docker, Kubernetes, Jenkins, AWS, Next.js, Angular, TypeScript, Supabase, and more. Always learning, always improving.
                </p>

                <p>
                  Here, I share my work: real projects, deployment setups, infrastructure configs, and lessons from the field. No fluff — just practical knowledge.
                </p>

                <p>
                  If you value engineers who understand both code and infrastructure, let&apos;s connect.
                </p>

                <p>
                  Built with{" "}
                  <Link href="https://nextjs.org/" className="text-palette-4 hover:underline">
                    Next.js
                  </Link>
                  , TypeScript, Tailwind CSS &amp;{" "}
                  <Link href="https://ui.shadcn.com/" className="text-palette-4 hover:underline">
                    shadcn
                  </Link>
                  . The source code is available{" "}
                  <Link
                    href="https://github.com/rahuljangirwork/rahuljangir.work"
                    className="text-palette-4 hover:underline"
                  >
                    here
                  </Link>
                  .
                </p>
              </motion.div>

            )}
          </AnimatePresence>
        </SplitCardBody>
      </SplitCardContent>
    </SplitCard>
  );
}
