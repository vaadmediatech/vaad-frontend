"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@vaad/ui/components/accordion"
import {
  StatusBadge,
  type StatusDefinition,
} from "@vaad/ui/components/status-badge"
import { StatusSelect } from "@vaad/ui/components/status-select"
import { Switch } from "@vaad/ui/components/switch"
import { useState } from "react"

import { permissionLevelSchema } from "../../schemas/team"
import type { RolePermission, RoleSection } from "../../types"

export type PermissionChoice = RolePermission["permission"] | "NONE"
export type RoleGrantMap = Record<string, PermissionChoice>

const permissionDefinitions = {
  NONE: { label: "No access", tone: "neutral" },
  VIEW: { label: "View", tone: "info" },
  MANAGE: { label: "Full access", tone: "success-soft" },
  CUSTOM: { label: "Custom", tone: "neutral" },
} satisfies Record<PermissionChoice | "CUSTOM", StatusDefinition>

export type RolePermissionFieldsProps = {
  sections: RoleSection[]
  ceiling?: Set<string>
  grants: RoleGrantMap
  onChange: (section: string, permission: PermissionChoice) => void
  lockedSections?: Set<string>
  disabled?: boolean
  idPrefix?: string
}

export function RolePermissionFields({
  sections,
  ceiling,
  grants,
  onChange,
  lockedSections,
  disabled = false,
  idPrefix = "role-permissions",
}: RolePermissionFieldsProps) {
  const [setAllPermissions, setSetAllPermissions] = useState(false)
  const globalPermission = sections.reduce<PermissionChoice | "CUSTOM" | null>(
    (current, section) => {
      const value = grants[section.key] ?? "NONE"
      if (current === null) return value
      return current === value ? current : "CUSTOM"
    },
    null
  )
  const globalOptions = (["NONE", ...permissionLevelSchema.options] as const)
    .filter((permission) => {
      if (permission === "NONE") {
        return !sections.some((section) => lockedSections?.has(section.key))
      }
      return sections.every(
        (section) =>
          !ceiling ||
          ceiling.has(`${section.key}:${permission}`) ||
          ceiling.has(`${section.key}:MANAGE`)
      )
    })
    .map((permission) => ({
      value: permission,
      label: permissionDefinitions[permission].label,
    }))

  return (
    <Accordion defaultValue={["permissions"]}>
      <AccordionItem value="permissions" variant="filter">
        <AccordionTrigger variant="filter" className="">
          <div className="grid flex-1 grid-cols-2 text-sm font-semibold">
            <span>Permission</span>
            <span>Access</span>
          </div>
        </AccordionTrigger>
        <AccordionContent variant="filter">
          {!disabled && (
            <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-3">
              <div className="space-y-0.5">
                <label
                  htmlFor={`${idPrefix}-set-all`}
                  className="text-sm font-medium"
                >
                  Set all permissions
                </label>
                <p className="text-xs text-muted-foreground">
                  Apply one access level to every feature.
                </p>
              </div>
              <Switch
                id={`${idPrefix}-set-all`}
                checked={setAllPermissions}
                aria-label="Set all permissions"
                onCheckedChange={setSetAllPermissions}
              />
            </div>
          )}
          {!disabled && setAllPermissions ? (
            <div className="grid grid-cols-2 items-center gap-3 border-b py-3 last:border-b-0">
              <span className="text-sm font-medium">
                Access for all features
              </span>
              <StatusSelect
                value={globalPermission ?? "NONE"}
                options={globalOptions}
                definitions={permissionDefinitions}
                label="Set access for all features"
                disabled={disabled || globalOptions.length === 0}
                onChange={(permission) => {
                  sections.forEach((section) =>
                    onChange(section.key, permission)
                  )
                }}
              />
            </div>
          ) : (
            sections.map((section) => {
              const value = grants[section.key] ?? "NONE"
              const canSet = (permission: PermissionChoice) =>
                permission === "NONE" ||
                !ceiling ||
                ceiling.has(`${section.key}:${permission}`) ||
                ceiling.has(`${section.key}:MANAGE`)
              const options = [
                { value: "NONE" as const, label: "No access" },
                ...(canSet("VIEW") || value === "VIEW"
                  ? [{ value: "VIEW" as const, label: "View" }]
                  : []),
                ...(canSet("MANAGE") || value === "MANAGE"
                  ? [{ value: "MANAGE" as const, label: "Full access" }]
                  : []),
              ]

              return (
                <div
                  key={section.key}
                  className="-mx-3 grid grid-cols-2 items-center gap-3 border-b px-3 py-2.5 last:border-b-0"
                >
                  <span className="min-w-0 text-sm">{section.name}</span>
                  {disabled ? (
                    <StatusBadge
                      status={value}
                      definitions={permissionDefinitions}
                      size="sm"
                    />
                  ) : (
                    <StatusSelect
                      value={value}
                      options={options}
                      definitions={permissionDefinitions}
                      label={`${section.name} access`}
                      disabled={lockedSections?.has(section.key)}
                      onChange={(permission) =>
                        onChange(section.key, permission)
                      }
                    />
                  )}
                </div>
              )
            })
          )}
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
