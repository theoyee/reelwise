import { Star, Users } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { Movie } from "@/types/movie";

type MovieCardProps = {
  movie: Movie;
  index: number;
};

export function MovieCard({ movie }: MovieCardProps) {
  return (
    <Card className="group rounded-2xl border-stone-900/10 bg-white shadow-none transition-colors hover:border-stone-900/25">
      <CardHeader className="pb-0">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-xs text-stone-400">{movie.year}</p>
            <h3 className="mt-0.5 font-serif text-xl leading-snug text-stone-900">
              {movie.title}
            </h3>
          </div>
          <div className="flex shrink-0 items-center gap-1 pt-1 text-sm font-medium text-stone-700">
            <Star className="size-3.5 fill-amber-500 text-amber-500" />
            {movie.rating.toFixed(1)}
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4 pt-4">
        <div className="flex flex-wrap gap-1.5">
          {movie.genre.map((g) => (
            <Badge
              key={g}
              variant="outline"
              className="rounded-full border-stone-900/15 bg-stone-50 px-2.5 py-0.5 text-[11px] font-medium text-stone-600"
            >
              {g}
            </Badge>
          ))}
        </div>

        <div className="flex items-start gap-2 text-sm text-stone-500">
          <Users className="mt-0.5 size-3.5 shrink-0 text-stone-400" />
          <p>{movie.cast.join(" · ")}</p>
        </div>

        <div className="border-t border-stone-900/10 pt-3">
          <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-stone-400">
            Why this matches you
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
            {movie.reason}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}