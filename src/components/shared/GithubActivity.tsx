"use client";

import { GitHubCalendar } from "react-github-calendar";




const GithubActivity = () => {
  const username = process.env.NEXT_PUBLIC_GITHUB_USERNAME!;
  

  return (
    <div className="overflow-x-auto rounded-3xl border border-zinc-200 bg-white p-8">
      <GitHubCalendar
  username={username}
  colorScheme="light"
  blockSize={15}
  blockMargin={8}
  fontSize={14}
  hideColorLegend
  hideMonthLabels
/>
    </div>
    
  );
};

export default GithubActivity;