"use client"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "@vaad/ui/components/notify"

import { settingsKeys } from "../../constants/queries"
import { profileKeys } from "../../profile/constants/queries"
import {
  activateMember,
  createRole,
  deactivateMember,
  deleteMember,
  deleteRole,
  inviteTeamMember,
  resendInvitation,
  updateMember,
  updateRole,
} from "../../services/api"
export function useSettingsMutation<TData, TVariables>(
  mutationFn: (value: TVariables) => Promise<TData>
) {
  const client = useQueryClient()
  return useMutation({
    mutationFn,
    onSuccess: async () => {
      await client.invalidateQueries({ queryKey: settingsKeys.all })
      await client.invalidateQueries({ queryKey: profileKeys.detail() })
      toast.success("Settings updated.")
    },
    onError: (error) =>
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to save this Settings change. Please try again."
      ),
  })
}
export const useCreateRole = () => useSettingsMutation(createRole)
export const useUpdateRole = () =>
  useSettingsMutation(
    ({ id, ...input }: Parameters<typeof updateRole>[1] & { id: string }) =>
      updateRole(id, input)
  )
export const useDeleteRole = () => useSettingsMutation(deleteRole)
export const useInviteMember = () => useSettingsMutation(inviteTeamMember)
export const useUpdateMember = () =>
  useSettingsMutation(
    ({ id, ...input }: Parameters<typeof updateMember>[1] & { id: string }) =>
      updateMember(id, input)
  )
export const useDeactivateMember = () =>
  useSettingsMutation(
    ({
      id,
      ...input
    }: Parameters<typeof deactivateMember>[1] & { id: string }) =>
      deactivateMember(id, input)
  )
export const useActivateMember = () => useSettingsMutation(activateMember)
export const useDeleteMember = () => useSettingsMutation(deleteMember)
export const useResendInvitation = () => useSettingsMutation(resendInvitation)
