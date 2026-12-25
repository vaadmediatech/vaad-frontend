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

export function useRoles(enabled = true) {
  return useQuery({ queryKey: settingsKeys.roles, queryFn: getRoles, enabled })
}
export function useRoleSections(enabled = true) {
  return useQuery({
    queryKey: settingsKeys.sections,
    queryFn: getSections,
    enabled,
  })
}
export function useTeamStats(enabled = true) {
  return useQuery({
    queryKey: settingsKeys.stats,
    queryFn: getTeamStats,
    enabled,
  })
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
export function useTeamMember(id: string, enabled = true) {
  return useQuery({
    queryKey: settingsKeys.member(id),
    queryFn: () => getMember(id),
    enabled: !!id && enabled,
  })
}
export function useTeamActivity(
  id: string,
  page: number,
  limit = 10,
  enabled = true
) {
  return useQuery({
    queryKey: settingsKeys.activity(id, page, limit),
    queryFn: () => getMemberActivity(id, page, limit),
    enabled: !!id && enabled,
  })
}
export function useDeactivationReasons(enabled: boolean) {
  return useQuery({
    queryKey: settingsKeys.reasons,
    queryFn: getDeactivationReasons,
    enabled,
  })
}
