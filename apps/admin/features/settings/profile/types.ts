export type AdminProfile = {
  adminId: string
  userId: string
  firstName: string
  lastName: string
  email: string
  phoneNumber: string | null
  bio: string | null
  avatarUrl: string | null
  role: {
    roleId: string
    name: string
  }
  superAdmin: boolean
  permissions: Array<{
    section: string
    access: "VIEW" | "MANAGE"
  }>
  status: string
  lastActive: string | null
}

export type UpdateAdminProfileInput = {
  firstName: string
  lastName: string
  phoneNumber: string | null
  bio: string | null
  avatarUrl: string | null
}

export type ChangeAdminPasswordInput = {
  currentPassword: string
  newPassword: string
  confirmPassword: string
}
