export interface Project {
  id: number;
  name: string;
  description: string;
  stars: number;
  language: string;
  url: string;
  updatedAt: string;
  readme?: string;
}

export async function getGithubProjects(): Promise<Project[]> {
  try {
    const response = await fetch('https://api.github.com/users/ademmoe/repos?sort=updated&per_page=10', {
      next: { revalidate: 3600 }
    });

    if (!response.ok) {
      throw new Error('Failed to fetch repositories');
    }

    const repos = await response.json();

    return repos
      .filter((repo: any) => !repo.fork)
      .map((repo: any) => ({
        id: repo.id,
        name: repo.name,
        description: repo.description || 'No description available',
        stars: repo.stargazers_count,
        language: repo.language || 'TypeScript',
        url: repo.html_url,
        updatedAt: repo.updated_at,
      }));
  } catch (error) {
    console.error('Error fetching projects:', error);
    return [];
  }
}

export async function getProjectReadme(repoName: string): Promise<string> {
  try {
    const response = await fetch(`https://api.github.com/repos/ademmoe/${repoName}/readme`, {
      headers: {
        'Accept': 'application/vnd.github.v3.raw'
      },
      next: { revalidate: 3600 }
    });

    if (!response.ok) return 'Readme not available';
    return await response.text();
  } catch (error) {
    return 'Failed to load readme';
  }
}
