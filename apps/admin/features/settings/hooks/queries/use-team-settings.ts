"use client"
import { useQuery } from "@tanstack/react-query"

import { settingsKeys } from "../../constants/queries"
import {
  getDeactivationReasons,
  getMember,
  getMemberActivity,
  getRoles,
  getSections,
  getTeam,
  getTeamStats,
} from "../../services/api"
export function useRoles() {
  return useQuery({ queryKey: settingsKeys.roles, queryFn: getRoles })
}
export function useRoleSections() {
  return useQuery({ queryKey: settingsKeys.sections, queryFn: getSections })
}
export function useTeamStats() {
  return useQuery({ queryKey: settingsKeys.stats, queryFn: getTeamStats })
}
export function useTeam(
  params: { page: number; limit: number; search?: string; status?: string },
  enabled = true
) {
  return useQuery({
    queryKey: settingsKeys.team(params),
    queryFn: () => getTeam(params),
    enabled,
  })
}
export function useTeamMember(id: string) {
  return useQuery({
    queryKey: settingsKeys.member(id),
    queryFn: () => getMember(id),
    enabled: !!id,
  })
}
export function useTeamActivity(id: string, page: number) {
  return useQuery({
    queryKey: settingsKeys.activity(id, page),
    queryFn: () => getMemberActivity(id, page),
    enabled: !!id,
  })
}
export function useDeactivationReasons(enabled: boolean) {
  return useQuery({
    queryKey: settingsKeys.reasons,
    queryFn: getDeactivationReasons,
    enabled,
  })
}
