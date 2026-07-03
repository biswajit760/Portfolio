export async function getGithubProfile() {
  const username =
    process.env.NEXT_PUBLIC_GITHUB_USERNAME;

  const res = await fetch(
    `https://api.github.com/users/${username}`,
    {
      next: {
        revalidate: 3600,
      },
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch GitHub profile");
  }

  return res.json();
}