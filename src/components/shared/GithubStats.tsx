"use client";

import { useEffect, useState } from "react";

interface GithubData {
  publicRepos: number;
  followers: number;
  following: number;
  avatar: string;
  profileUrl: string;
}

const GithubStats = () => {
  const [githubData, setGithubData] =
    useState<GithubData | null>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGithubData = async () => {
      try {
        const response = await fetch("/api/github");
        const data = await response.json();

        setGithubData(data);
      } catch (error) {
        console.error(
          "Failed to fetch GitHub data:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

    fetchGithubData();
  }, []);

  if (loading) {
    return (
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="h-32 animate-pulse rounded-2xl border border-zinc-200 bg-zinc-100"
          />
        ))}
      </div>
    );
  }

  if (!githubData) return null;

  const stats = [
    {
      value: `${githubData.publicRepos}+`,
      label: "Repositories",
    },
    {
      value: `${githubData.followers}+`,
      label: "Followers",
    },
    {
      value: "193+",
      label: "Contributions",
    },
    {
      value: "3+",
      label: "Years Building",
    },
  ];

  return (
    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-2xl border border-zinc-200 bg-white p-6"
        >
          <h3 className="font-[var(--font-instrument-serif)] text-4xl">
            {stat.value}
          </h3>

          <p className="mt-2 text-sm text-zinc-500">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
};

export default GithubStats;