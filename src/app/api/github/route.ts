import { NextResponse } from "next/server";

export async function GET() {
  const username = process.env.NEXT_PUBLIC_GITHUB_USERNAME;

  try {
    const response = await fetch(
      `https://api.github.com/users/${username}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch GitHub profile");
    }

    const data = await response.json();

    return NextResponse.json({
      publicRepos: data.public_repos,
      followers: data.followers,
      following: data.following,
      avatar: data.avatar_url,
      profileUrl: data.html_url,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch GitHub data" },
      { status: 500 }
    );
  }
}