"use client"

import * as React from "react"
import { Minus, Plus, X } from "lucide-react"

import { Button } from "~/components/ui/button"
import {
    Drawer,
    DrawerClose,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
    type DrawerProps,
} from "~/components/ui/drawer"


export function DrawerDemo() {
    const [goal, setGoal] = React.useState(350)

    function onClick(adjustment: number) {
        setGoal(Math.max(200, Math.min(400, goal + adjustment)))
    }

    return (
        <Drawer shouldScaleBackground>
            <DrawerTrigger asChild>
                <Button variant="outline">Open Drawer</Button>
            </DrawerTrigger>
            <DrawerContent>
                <div className="mx-auto w-full max-w-sm">
                    <DrawerHeader>
                        <DrawerTitle>Move Goal</DrawerTitle>
                        <DrawerDescription>Set your daily activity goal.</DrawerDescription>
                    </DrawerHeader>
                    <div className="p-4 pb-0">
                        <div className="flex items-center justify-center space-x-2">
                            <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8 shrink-0 rounded-full"
                                onClick={() => onClick(-10)}
                                disabled={goal <= 200}
                            >
                                <Minus />
                                <span className="sr-only">Decrease</span>
                            </Button>
                            <div className="flex-1 text-center">
                                <div className="text-7xl font-bold tracking-tighter">
                                    {goal}
                                </div>
                                <div className="text-[0.70rem] uppercase text-muted-foreground">
                                    Calories/day
                                </div>
                            </div>
                            <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8 shrink-0 rounded-full"
                                onClick={() => onClick(10)}
                                disabled={goal >= 400}
                            >
                                <Plus />
                                <span className="sr-only">Increase</span>
                            </Button>
                        </div>
                        <div className="mt-3 h-[120px]">

                        </div>
                    </div>
                    <DrawerFooter>
                        <Button>Submit</Button>
                        <DrawerClose asChild>
                            <Button variant="outline">Cancel</Button>
                        </DrawerClose>
                    </DrawerFooter>
                </div>
            </DrawerContent>
        </Drawer>
    )
}

type DrawerXProps = DrawerProps & {
    trigger?: React.ReactNode,
    title?: string,
    contentClassName?: string,
    subtitle?: string,
    footer?: React.ReactNode,
    footerCloseButton?: boolean,
    triggerButton?: string,
    children?: React.ReactNode,
}

export const DrawerX = ({
    trigger,
    title,
    contentClassName,
    subtitle,
    footer,
    footerCloseButton = true,
    triggerButton,
    children,
    ...rest
}: DrawerXProps) => {

    const [open, setOpen] = React.useState(false)

    return (
        <Drawer
            shouldScaleBackground
            direction="bottom"
            open={open}
            onOpenChange={setOpen}
            {...rest}

        >
            <DrawerTrigger asChild>
                {trigger || <Button variant="outline" onClick={() => setOpen(true)}>{triggerButton || "Open"}</Button>}
            </DrawerTrigger>
            <DrawerContent className={contentClassName}>
                <DrawerHeader className="p-8">
                    <DrawerTitle>{title}</DrawerTitle>
                    {subtitle && <DrawerDescription>{subtitle}</DrawerDescription>}
                </DrawerHeader>
                <div className="px-5 ">
                    {children}
                </div>
                <DrawerFooter>
                    {footer}
                    {
                        footerCloseButton &&
                        <DrawerClose asChild>
                            <Button onClick={() => setOpen(false)} variant="outline">Cancel</Button>
                        </DrawerClose>
                    }
                </DrawerFooter>
                <div className="absolute top-4 left-[-20px]">
                    <Button variant="outline" size="icon" onClick={() => setOpen(false)} className="rounded-full" >
                        <X />
                    </Button>
                </div>
            </DrawerContent>
        </Drawer>
    )
}
