import type { GitHubRepo } from '@/lib/github';
import { getLastActivity } from '@/lib/github';
import { getLanguageColor, getRelativeTime } from '@/lib/constants';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GitFork } from 'lucide-react';
import { MagicCard } from './ui/magic-card';
import { Tooltip, TooltipContent, TooltipTrigger } from './ui/tooltip';
import { getRepoSummary } from '@/lib/repo-summaries';

interface RepoCardProps {
  repo: GitHubRepo;
}

export function RepoCard({ repo }: RepoCardProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <a
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={repo.name}
          className="group/link block h-full cursor-pointer rounded-xl outline-none focus-visible:ring-3 focus-visible:ring-ring"
        >
          <Card className="h-full border-none bg-transparent p-0 shadow-none ring-0">
            <MagicCard
              gradientColor="#D9D9D955"
              className="flex h-full flex-col rounded-xl p-0 transition-shadow hover:shadow-md"
            >
              <CardHeader className="pb-3 px-5 pt-6">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <CardTitle className="min-w-0 flex-1 text-lg">
                      <span className="block truncate group-hover/link:underline">
                        {repo.name}
                      </span>
                    </CardTitle>
                    {repo.fork && (
                      <Badge variant="outline" className="shrink-0 text-xs gap-1">
                        <GitFork className="h-3 w-3" />
                        Fork
                      </Badge>
                    )}
                  </div>
                </div>
                {repo.description && (
                  <CardDescription className="mt-2 line-clamp-3 text-sm leading-relaxed">
                    {repo.description}
                  </CardDescription>
                )}
              </CardHeader>

              <CardContent className="mt-auto px-5 pt-2 pb-6">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <div className="flex items-center gap-3">
                    {repo.language && (
                      <span className="flex items-center gap-1">
                        <span
                          className="inline-block h-3 w-3 rounded-full"
                          style={{
                            backgroundColor: getLanguageColor(repo.language),
                          }}
                        />
                        {repo.language}
                      </span>
                    )}
                  </div>
                  <span>{getRelativeTime(getLastActivity(repo))}</span>
                </div>

                {repo.topics.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1">
                    {repo.topics.slice(0, 4).map((topic) => (
                      <Badge
                        key={topic}
                        variant="secondary"
                        className="text-xs px-1.5 py-0"
                      >
                        {topic}
                      </Badge>
                    ))}
                    {repo.topics.length > 4 && (
                      <span className="text-xs text-muted-foreground">
                        +{repo.topics.length - 4}
                      </span>
                    )}
                  </div>
                )}
              </CardContent>
            </MagicCard>
          </Card>
        </a>
      </TooltipTrigger>
      <TooltipContent>{getRepoSummary(repo)}</TooltipContent>
    </Tooltip>
  );
}
