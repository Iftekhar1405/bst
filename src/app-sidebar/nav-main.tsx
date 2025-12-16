"use client"

import { Link } from "@tanstack/react-router"
import { ChevronRight, type LucideIcon } from "lucide-react"
import { useQueryState } from "nuqs"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "~/components/ui/collapsible"
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "~/components/ui/sidebar"
import { useAuth } from "~/context/auth/context"
import { AccountRoles, AccountType } from "~/utills"
import { Tabs, TabsList } from "~/components/ui/tabs"
import { TabsTrigger } from "~/components/ui/tabs"
import { Mode, useMode } from "./mode"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "~/components/ui/dialog"
import { Button } from "~/components/ui/button"
import { useState } from "react"

type Item = {
  title: string
  url: string
  icon?: LucideIcon
  isActive?: boolean
  items?: {
    title: string
    url: string
  }[]
}

export function NavMain({
  items,
}: {
  items: Item[]
}) {
  const { accountType, accountUser, } = useAuth();
  const isVendorAdmin = accountType === AccountType.VENDOR && accountUser.role === AccountRoles.VENDOR_OWNER && (accountUser.vendorId.isSelfModeAllowed ?? true);
  const { mode, } = useMode()
  const [newMode, setNewMode] = useState(mode)
  const [confirmModelOpen, setConfirmModelOpen] = useState(false)

  const onModeChange = (value: string) => {
    setNewMode(value as Mode)
    setConfirmModelOpen(true)
  }

  return (
    <SidebarGroup className={isVendorAdmin ? "gap-6" : ''}>
      <SidebarGroupLabel>
        {isVendorAdmin && (
          <div className="w-full mt-20 px-2 py-3">
            <div className="flex flex-col gap-3 p-3 rounded-lg border bg-card/50 backdrop-blur-sm shadow-sm">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                <span className="text-xs font-semibold tracking-wide uppercase text-muted-foreground">
                  Active Mode
                </span>
              </div>
              <Tabs value={mode} onValueChange={onModeChange} className="w-full">
                <TabsList className="w-full h-10 p-1 bg-muted/50">
                  <TabsTrigger
                    value={Mode.Vendor}
                    className="flex-1 data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all duration-200"
                  >
                    <span className="font-medium">Vendor</span>
                  </TabsTrigger>
                  <TabsTrigger
                    value={Mode.Self}
                    className="flex-1 data-[state=active]:bg-background data-[state=active]:shadow-sm transition-all duration-200"
                  >
                    <span className="font-medium text-blue-900">Self</span>
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </div>
        )}
      </SidebarGroupLabel>
      <SidebarMenu className={isVendorAdmin ? "mt-16" : ''}>
        {items.map((item) => {
          return (
            <ItemView key={item.title} item={item} />
          )
        })}
      </SidebarMenu>
      <ConfirmModeChange open={confirmModelOpen} setOpen={setConfirmModelOpen} newMode={newMode} />
    </SidebarGroup>
  )
}

const ItemView = ({ item }: { item: Item }) => {
  return item.items?.length ? (
    <Collapsible
      asChild
      defaultOpen={item.isActive}
      className="group/collapsible"
    >
      <SidebarMenuItem>
        <CollapsibleTrigger asChild>
          <SidebarMenuButton tooltip={item.title}>
            {item.icon && <item.icon />}
            <span>{item.title}</span>
            <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
          </SidebarMenuButton>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <SidebarMenuSub>
            {item.items?.map((subItem) => (
              <SidebarMenuSubItem key={subItem.title}>
                <SidebarMenuSubButton asChild>
                  <Link to={subItem.url}>
                    <span>{subItem.title}</span>
                  </Link>
                </SidebarMenuSubButton>
              </SidebarMenuSubItem>
            ))}
          </SidebarMenuSub>
        </CollapsibleContent>
      </SidebarMenuItem>
    </Collapsible>
  ) : (
    <SidebarMenuItem key={item.title} >
      <Link to={item.url}>
        <SidebarMenuButton tooltip={item.title} className="cursor-pointer">
          {item.icon && <item.icon />}
          <span>{item.title}</span>
        </SidebarMenuButton>
      </Link>
    </SidebarMenuItem>
  )
}

const ConfirmModeChange = ({ open, setOpen, newMode }: { open: boolean, setOpen: (open: boolean) => void, newMode: Mode }) => {
  const { setMode } = useMode()

  const onModeChange = () => {
    setMode(newMode)
    setOpen(false)
  }
  return (
    <>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Mode Change</DialogTitle>
          </DialogHeader>
          <DialogDescription>
            Are you sure you want to change the mode?
          </DialogDescription>
          <DialogFooter>
            <Button onClick={onModeChange}>Confirm</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}