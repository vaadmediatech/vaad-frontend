export const settingsKeys = {
  all: ["settings"] as const,
  roles: ["settings", "roles"] as const,
  sections: ["settings", "role-sections"] as const,
  stats: ["settings", "team-stats"] as const,
  team: (params: object) => ["settings", "team", params] as const,
  member: (id: string) => ["settings", "member", id] as const,
  activity: (id: string, page: number) =>
    ["settings", "member-activity", id, page] as const,
  reasons: ["settings", "deactivation-reasons"] as const,
}
