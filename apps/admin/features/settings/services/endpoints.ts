const team = "/settings/team-members"
export const settingsEndpoints = {
  roles: "/settings/roles",
  sections: "/settings/roles/sections",
  role: (id: string) => `/settings/roles/${encodeURIComponent(id)}`,
  teamStats: `${team}/stats`,
  team: team,
  member: (id: string) => `${team}/${encodeURIComponent(id)}`,
  activity: (id: string) => `${team}/${encodeURIComponent(id)}/activity`,
  resend: (id: string) => `${team}/${encodeURIComponent(id)}/resend-invitation`,
  reasons: `${team}/deactivation-reasons`,
  deactivate: (id: string) => `${team}/${encodeURIComponent(id)}/deactivate`,
  activate: (id: string) => `${team}/${encodeURIComponent(id)}/activate`,
}
