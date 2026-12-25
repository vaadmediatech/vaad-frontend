export type PermissionLevel = "VIEW" | "MANAGE"
export type RolePermission = { section: string; permission: PermissionLevel }
export type RoleSection = { key: string; name: string; description?: string }
export type AdminRole = {
  id: string
  name: string
  description: string | null
  isSystem: boolean
  permissions: RolePermission[]
  memberCount?: number
}
export type TeamMember = {
  id: string
  firstName: string
  lastName: string
  email: string
  role: { id: string; name: string }
  status: "ACTIVE" | "PENDING" | "DEACTIVATED"
  dateAdded: string
  lastActive: string | null
}
export type TeamStats = {
  totalMembers: number
  activeMembers: number
  pendingInvites: number
}
export type TeamList = {
  count: number
  limit: number
  totalPages: number
  nextPage: number | null
  currentPage: number
  foundItems: TeamMember[]
}
export type TeamActivity = {
  id: string
  action: string
  description: string
  createdAt: string
}
export type TeamDetail = TeamMember & {
  activities: TeamActivity[]
  deactivation?: { reason: string; note?: string | null } | null
}
export type CreateRoleInput = {
  name: string
  description?: string
  permissions: RolePermission[]
}
export type InviteTeamInput = {
  firstName: string
  lastName: string
  email: string
  roleId: string
}
