"use client";

import Link from "next/link";
import {
  ArrowRight,
  Blocks,
  Bot,
  Braces,
  Cpu,
  FileJson,
  GitBranch,
  MessageSquare,
  Play,
  Sparkles,
  User,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

type ConceptCard = {
  id: string;
  section: string;
  title: string;
  description: string;
  analogy?: string;
  code?: string;
  flow?: string;
  icon: LucideIcon;
};

const CONCEPTS: ConceptCard[] = [
  {
    id: "what-is-langchain",
    section: "Foundation",
    title: "What is LangChain?",
    description:
      "A framework of composable AI building blocks for JavaScript/TypeScript. You stop calling LLMs with raw text blobs and start orchestrating pipelines — models, prompts, chains, parsers.",
    analogy: "Not just calling AI — orchestrating AI.",
    flow: "User Input → LangChain Pipeline → Usable App Data",
    icon: Sparkles,
  },
  {
    id: "building-blocks",
    section: "Foundation",
    title: "Core Building Blocks",
    description:
      "Every LangChain app combines: Model, Prompt Template, Chain (LCEL), Structured Output, and optional Memory. Our movie app uses all of these in the backend.",
    flow: "Prompt → Model → Parser → JSON → UI Cards",
    icon: Blocks,
  },
  {
    id: "models",
    section: "Models",
    title: "OpenAI + Gemini Integration",
    description:
      "LangChain wraps different providers behind one interface. We use ChatOpenAI (default) or ChatGoogle via LLM_PROVIDER in .env — same chain code, swap the model class.",
    code: "LLM_PROVIDER=openai | google\nChatOpenAI / ChatGoogle",
    icon: Cpu,
  },
  {
    id: "prompt-template",
    section: "Prompts",
    title: "Prompt Template",
    description:
      "ChatPromptTemplate = reusable prompt with {variables}. Same structure every request — fill in userPrompt, genre, mood, count dynamically instead of hardcoding strings.",
    analogy: "Fill-in-the-blank form for your AI instruction.",
    code: "ChatPromptTemplate.fromMessages([...])",
    icon: MessageSquare,
  },
  {
    id: "system-message",
    section: "Prompts",
    title: "System Message",
    description:
      "Defines WHO the AI is and HOW it should behave. Sent on every request before the user message. Sets rules: movie expert, intentional picks, no generic lists.",
    code: '["system", "You are a movie expert..."]',
    icon: Bot,
  },
  {
    id: "human-message",
    section: "Prompts",
    title: "Human Message",
    description:
      "The user's actual request with placeholders. LangChain replaces {userPrompt}, {genre}, {mood}, {count} at runtime from the API body or frontend form.",
    code: '["human", "User request: {userPrompt}..."]',
    icon: User,
  },
  {
    id: "lcel",
    section: "Chains",
    title: "LCEL — .pipe()",
    description:
      "LangChain Expression Language connects components into a pipeline. Each .pipe() passes output to the next step — like an assembly line for AI.",
    code: "promptTemplate.pipe(structuredModel)",
    flow: "Input → Prompt → Model → Output",
    icon: GitBranch,
  },
  {
    id: "invoke",
    section: "Chains",
    title: ".invoke()",
    description:
      "Runnable method — send one input, get one full response. Every chain and model supports .invoke(). Also: .stream() for chunks, .batch() for parallel runs.",
    code: "await chain.invoke({ userPrompt, genre, mood, count })",
    icon: Play,
  },
  {
    id: "structured-output",
    section: "Output",
    title: "Structured Output + Zod",
    description:
      "withStructuredOutput(schema) binds a Zod schema to the model. Gemini/OpenAI return typed JSON matching { movies: [...] } — no manual JSON.parse, no regex.",
    code: "model.withStructuredOutput(RecommendationsSchema)",
    flow: "AI text → validated JSON → Movie Cards",
    icon: FileJson,
  },
];

const SECTIONS = ["Foundation", "Models", "Prompts", "Chains", "Output"];

function ConceptCardItem({ concept }: { concept: ConceptCard }) {
  const Icon = concept.icon;

  return (
    <Card className="rounded-2xl border-stone-900/10 bg-white shadow-none transition-colors hover:border-stone-900/25">
      <CardHeader className="pb-0">
        <div className="flex items-start justify-between gap-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-stone-100">
            <Icon className="size-4 text-stone-700" />
          </div>
          <Badge
            variant="outline"
            className="rounded-full border-stone-900/15 bg-stone-50 px-2.5 py-0.5 text-[11px] font-medium text-stone-500"
          >
            {concept.section}
          </Badge>
        </div>
        <h3 className="mt-3 font-serif text-lg leading-snug text-stone-900">
          {concept.title}
        </h3>
        <p className="text-sm leading-relaxed text-stone-500">
          {concept.description}
        </p>
      </CardHeader>

      <CardContent className="space-y-3 pt-4">
        {concept.analogy && (
          <p className="border-l-2 border-amber-500/40 pl-3 text-xs italic leading-relaxed text-stone-500">
            &ldquo;{concept.analogy}&rdquo;
          </p>
        )}
        {concept.flow && (
          <div className="rounded-lg border border-stone-900/10 bg-stone-50 px-3 py-2">
            <p className="mb-1 text-[10px] font-medium uppercase tracking-[0.12em] text-stone-400">
              Flow
            </p>
            <p className="font-mono text-xs text-stone-700">{concept.flow}</p>
          </div>
        )}
        {concept.code && (
          <pre className="overflow-x-auto rounded-lg bg-stone-900 px-3 py-2.5 font-mono text-[11px] leading-relaxed text-stone-200">
            {concept.code}
          </pre>
        )}
      </CardContent>
    </Card>
  );
}

export function ConceptsShowcase() {
  return (
    <div className="min-h-svh bg-[#f7f4ee]">
      {/* Top bar */}
      <div className="border-b border-stone-900/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 sm:px-8">
          <div className="flex items-center gap-2.5">
            <div className="flex size-8 items-center justify-center rounded-md bg-stone-900">
              <Braces className="size-4 text-[#f7f4ee] " />
            </div>
            <span className="font-serif text-lg tracking-tight text-stone-900">
              Concepts Showcase
            </span>
          </div>
          <span className="hidden text-xs uppercase tracking-[0.18em] text-stone-400 sm:block">
            Ai-movie recommendation app
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-12 sm:px-8">
        {/* Hero */}
        <div className="mb-12 max-w-2xl">
          <h1 className="font-serif text-4xl leading-[1.1] tracking-tight text-stone-900 sm:text-[2.75rem]">
            From raw text
            <br />
            to structured movie cards
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-stone-500">
            Every card below maps to something built in the Node.js backend.
            Use this page during your demo to walk through the journey, step
            by step.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className={buttonVariants({
                className:
                  "h-9 rounded-full bg-stone-900 px-5 text-xs font-medium text-white hover:bg-stone-800",
              })}
            >
              Live App Demo
              <ArrowRight className="size-3.5" />
            </Link>
            <span className="text-xs text-stone-400">
              {CONCEPTS.length} concepts covered
            </span>
          </div>
        </div>

        {SECTIONS.map((section) => {
          const items = CONCEPTS.filter((c) => c.section === section);
          if (items.length === 0) return null;

          return (
            <section key={section} className="mb-12">
              <div className="mb-5 flex items-center gap-3 border-b border-stone-900/10 pb-3">
                <h2 className="font-serif text-xl text-stone-900">
                  {section}
                </h2>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((concept) => (
                  <ConceptCardItem key={concept.id} concept={concept} />
                ))}
              </div>
            </section>
          );
        })}

        {/* Architecture summary card */}
        <Card className="overflow-hidden rounded-2xl border-stone-900/10 bg-white shadow-none">
          <CardHeader className="pb-0">
            <div className="flex items-center gap-2.5">
              <div className="flex size-9 items-center justify-center rounded-lg bg-stone-100">
                <Braces className="size-4 text-stone-700" />
              </div>
              <div>
                <h3 className="font-serif text-xl text-stone-900">
                  Full App Architecture
                </h3>
                <p className="text-sm text-stone-500">
                  What viewers see in the live demo — separation of concerns
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-5">
            <pre className="overflow-x-auto rounded-xl bg-stone-900 p-5 font-mono text-xs leading-loose text-stone-200 sm:text-sm">
              {`User
  ↓
Next.js UI (no LangChain — fetch only)
  ↓
POST /api/recommend
  ↓
Express + langchain.service.ts
  ↓
ChatPromptTemplate (system + human)
  ↓
.pipe() → ChatOpenAI or ChatGoogle
  ↓
.withStructuredOutput(Zod schema)
  ↓
{ movies: [...] } JSON
  ↓
Movie cards in UI`}
            </pre>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}