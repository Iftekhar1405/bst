"use client"

import { useNavigate } from "@tanstack/react-router"
import {
  BadgeCheck,
  ChevronsUpDown,
  LogOut,
  Maximize,
  Minimize,
} from "lucide-react"
import { useState } from "react"

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "~/components/ui/avatar"
import { Button } from "~/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "~/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "~/components/ui/sidebar"
import { useAuth } from "~/context/auth/context"
import { AccountRoles, AccountType } from "~/utills"
import { useFullscreen } from "./fullscreen"

export function NavUser() {
  const { isMobile, open } = useSidebar()
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const { isFullscreen, toggle } = useFullscreen();

  const [openDialog, setOpenDialog] = useState(false)

  return (
    <div className="flex gap-0 items-center">
      {open ?
        <Button
          variant="outline"
          size="icon"
          onClick={(e) => toggle(e)}
        >
          {isFullscreen ? <Minimize /> : <Maximize />}
        </Button>
        : null}
      <SidebarMenu>
        <SidebarMenuItem>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <SidebarMenuButton
                size="lg"
                className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
              >
                <Avatar className="h-8 w-8 rounded-lg">
                  <AvatarImage src={user.account?.avatar} alt={
                    user?.account?.accountType == AccountType.CLIENT ? user?.account?.clientId?.clientName
                      : user?.account?.accountType == AccountType.VENDOR ? user?.account?.vendorId?.vendorName?.[0] : user.account?.name} />
                  <AvatarFallback className="rounded-lg">{user?.account?.accountType == AccountType.CLIENT ? user?.account?.clientId?.clientName?.[0]
                    :
                    user?.account?.accountType == AccountType.VENDOR && user?.account.role == AccountRoles.VENDOR_OWNER ? user?.account?.vendorId?.vendorName?.[0] : user.account?.name?.[0]}</AvatarFallback>
                </Avatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold">
                    {user?.account?.accountType == AccountType.CLIENT ? user?.account?.clientId?.clientName :
                      user?.account?.accountType == AccountType.VENDOR && user?.account.role == AccountRoles.VENDOR_OWNER ? user?.account?.vendorId?.vendorName?.[0] : user.account?.name}
                  </span>
                  <span className="truncate text-xs">{user.account?.contact}</span>
                </div>
                <ChevronsUpDown className="ml-auto size-4" />
              </SidebarMenuButton>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
              side={isMobile ? "bottom" : "right"}
              align="end"
              sideOffset={4}
            >
              <DropdownMenuLabel className="p-0 font-normal">
                <div className="flex items-center gap-2 px-1 py-1.5 text-left text-sm">
                  <Avatar className="h-8 w-8 rounded-lg">
                    <AvatarImage src={user.avatar} alt={
                      user?.account?.accountType == AccountType.CLIENT ? user?.account?.clientId?.clientName
                        : user?.account?.accountType == AccountType.VENDOR && user?.account.role == AccountRoles.VENDOR_OWNER ? user?.account?.vendorId?.vendorName?.[0] : user.account?.name} />
                    <AvatarFallback className="rounded-lg">{user?.account?.accountType == AccountType.CLIENT ? user?.account?.clientId?.clientName?.[0]
                      : user?.account?.accountType == AccountType.VENDOR && user?.account.role == AccountRoles.VENDOR_OWNER ? user?.account?.vendorId?.vendorName?.[0] : user.account?.name?.[0]}</AvatarFallback>
                  </Avatar>
                  <div className="grid flex-1 text-left text-sm leading-tight">
                    <span className="truncate font-semibold">{
                      user?.account?.accountType == AccountType.CLIENT ? user?.account?.clientId?.clientName
                        : user?.account?.accountType == AccountType.VENDOR && user?.account.role == AccountRoles.VENDOR_OWNER ? user?.account?.vendorId?.vendorName?.[0] : user.account?.name}</span>
                    <span className="truncate text-xs">{user.account?.email}</span>
                  </div>
                </div>
              </DropdownMenuLabel>

              <DropdownMenuSeparator />



              <DropdownMenuItem
                className="flex items-center gap-2"
                onSelect={(e) => {
                  e.preventDefault()
                  setOpenDialog(true)
                }}
              >
                <LogOut />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuItem>
      </SidebarMenu>

      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Are you sure you want to log out?</DialogTitle>
            <DialogDescription>
              You will have to log in again using your credentials.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpenDialog(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={logout}>
              Log out
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
