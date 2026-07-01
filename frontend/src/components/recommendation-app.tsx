"use client";

import { useState } from "react";
import { Loader2, ArrowRight, Film, FilmIcon } from "lucide-react";

import { MovieCard } from "@/components/movie-card";
import { MovieCardSkeleton } from "@/components/movie-card-skeleton";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Movie } from "@/types/movie";
import { fetchMovies } from "@/lib/api";

const GENRES = [
  "thriller",
  "comedy",
  "sci-fi",
  "drama",
  "action",
  "horror",
  "romance",
] as const;

const MOODS = [
  "relaxed",
  "excited",
  "curious",
  "happy",
  "thoughtful",
  "cozy",
] as const;

const COUNTS = ["3", "5", "10"] as const;

export function RecommendationApp() {
  const [userPrompt, setUserPrompt] = useState("");
  const [genre, setGenre] = useState<string>("comedy");
  const [mood, setMood] = useState<string>("happy");
  const [count, setCount] = useState<string>("3");
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  // NOTE: left untouched as requested
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!userPrompt.trim()) return;

    setLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      const data = await fetchMovies({
        userPrompt: userPrompt.trim(),
        genre,
        mood,
        count: Number(count),
      });

      setMovies(data.movies);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-svh bg-[#f7f4ee]">
      {/* Top bar */}
      <div className="border-b border-stone-900/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 sm:px-8">
          <div className="flex items-center gap-2.5">
            <div className="flex size-8 items-center justify-center rounded-md bg-stone-900">
              <Film className="size-4 text-[#f7f4ee]" />
            </div>
            <span className="font-serif text-lg tracking-tight text-stone-900">
              Reelwise
            </span>
          </div>
          <span className="hidden text-xs uppercase tracking-[0.18em] text-stone-400 sm:block">
            Movie recommendations, considered
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-12 sm:px-8">
        {/* Hero / prompt section */}
        <div className="mb-12 max-w-2xl">
          <h1 className="font-serif text-4xl leading-[1.1] tracking-tight text-stone-900 sm:text-[2.75rem]">
            What do you feel like
            <br />
            watching tonight?
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-stone-500">
            Describe the night you&apos;re having. We&apos;ll match it to
            something worth watching.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mb-14">
          <div className="rounded-2xl border border-stone-900/10 bg-white shadow-sm shadow-stone-900/[0.02]">
            <Textarea
              id="prompt"
              value={userPrompt}
              onChange={(e) => setUserPrompt(e.target.value)}
              placeholder="Suggest 3 thriller movies for a rainy night..."
              rows={3}
              className="resize-none rounded-2xl rounded-b-none border-0 bg-transparent px-5 py-4 text-[15px] text-stone-800 shadow-none placeholder:text-stone-400 focus-visible:ring-0"
            />

            <div className="flex flex-wrap items-center gap-3 border-t border-stone-900/10 px-4 py-3">
              <div className="flex flex-1 flex-wrap items-center gap-2">
                <Select value={genre} onValueChange={(v) => v && setGenre(v)}>
                  <SelectTrigger className="h-9 w-auto gap-1.5 rounded-full border-stone-900/15 bg-stone-50 px-3.5 text-xs font-medium text-stone-700 hover:bg-stone-100">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {GENRES.map((g) => (
                      <SelectItem key={g} value={g}>
                        {g.charAt(0).toUpperCase() + g.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={mood} onValueChange={(v) => v && setMood(v)}>
                  <SelectTrigger className="h-9 w-auto gap-1.5 rounded-full border-stone-900/15 bg-stone-50 px-3.5 text-xs font-medium text-stone-700 hover:bg-stone-100">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {MOODS.map((m) => (
                      <SelectItem key={m} value={m}>
                        {m.charAt(0).toUpperCase() + m.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={count} onValueChange={(v) => v && setCount(v)}>
                  <SelectTrigger className="h-9 w-auto gap-1.5 rounded-full border-stone-900/15 bg-stone-50 px-3.5 text-xs font-medium text-stone-700 hover:bg-stone-100">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {COUNTS.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c} movies
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <Button
                type="submit"
                disabled={loading || !userPrompt.trim()}
                className="h-9 rounded-full bg-stone-900 px-5 text-xs font-medium text-white hover:bg-stone-800 disabled:opacity-40"
              >
                {loading ? (
                  <>
                    <Loader2 className="size-3.5 animate-spin" />
                    Searching
                  </>
                ) : (
                  <>
                    Find movies
                    <ArrowRight className="size-3.5" />
                  </>
                )}
              </Button>
            </div>
          </div>
        </form>

        {/* Results */}
        {error && (
          <div className="mb-8 rounded-xl border border-red-900/10 bg-red-50 px-5 py-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {loading && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: Number(count) }).map((_, i) => (
              <MovieCardSkeleton key={i} />
            ))}
          </div>
        )}

        {!loading && movies.length > 0 && (
          <>
            <div className="mb-5 flex items-center justify-between border-b border-stone-900/10 pb-3">
              <h2 className="font-serif text-xl text-stone-900">
                Recommended for you
              </h2>
              <span className="text-xs text-stone-400">
                {movies.length} result{movies.length !== 1 ? "s" : ""}
              </span>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {movies.map((movie, i) => (
                <MovieCard
                  key={`${movie.title}-${i}`}
                  movie={movie}
                  index={i}
                />
              ))}
            </div>
          </>
        )}

        {!loading && !error && movies.length === 0 && !hasSearched && (
          <div className="flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-dashed border-stone-900/15 px-6 text-center">
            <p className="font-serif text-lg text-stone-700">
              Nothing here yet
            </p>
            <p className="mt-1.5 max-w-sm text-sm text-stone-400">
              Write a prompt above and pick your filters to get started.
            </p>
          </div>
        )}

        {!loading && !error && movies.length === 0 && hasSearched && (
          <div className="rounded-2xl border border-amber-900/10 bg-amber-50 px-6 py-10 text-center text-sm text-amber-800">
            No movies matched that. Try rephrasing your prompt.
          </div>
        )}
      </div>
    </div>
  );
}