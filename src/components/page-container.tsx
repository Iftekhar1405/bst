
import { Link } from "@tanstack/react-router"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "./ui/breadcrumb"
import { Separator } from "./ui/separator"
import { SidebarTrigger } from "./ui/sidebar"

type IBreadcrumbItem = {
    title: string
    href?: string
}

export const PageContainer = ({ children, title, rightContent, breadcrumbs }: { children: React.ReactNode, title?: string, rightContent?: React.ReactNode, breadcrumbs?: IBreadcrumbItem[] }) => {
    return (
        <>
            <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
                <div className="flex items-center gap-2 px-4">
                    <SidebarTrigger className="-ml-1" />
                    <Separator orientation="vertical" className="mr-2 h-4" />
                    <Breadcrumb>
                        <BreadcrumbList>
                            {/* <BreadcrumbItem className="hidden md:block">
                                <BreadcrumbLink href="/">
                                    Home
                                </BreadcrumbLink>
                            </BreadcrumbItem>
                            <BreadcrumbSeparator className="hidden md:block" /> */}
                            {breadcrumbs?.map((breadcrumb, index) => (
                                <div key = {index} className="flex items-center gap-1">
                                    <BreadcrumbItem key={index}>
                                        {
                                            index !== breadcrumbs.length - 1 ?
                                                <BreadcrumbLink asChild >
                                                    <Link to={breadcrumb.href || "#"}>
                                                        {breadcrumb.title}
                                                    </Link>
                                                </BreadcrumbLink> :
                                                <BreadcrumbPage key={index}>{breadcrumb.title}</BreadcrumbPage>
                                        }
                                    </BreadcrumbItem>
                                    {index !== breadcrumbs.length - 1 && (
                                        <BreadcrumbSeparator key={index + "_separator"} className="hidden md:block" />
                                    )}
                                </div>
                            ))}
                        </BreadcrumbList>
                    </Breadcrumb>
                </div>
            </header>
            <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
                {/* <div className="grid auto-rows-min gap-4 md:grid-cols-3">
                    <div className="aspect-video rounded-xl bg-muted/50" />
                    <div className="aspect-video rounded-xl bg-muted/50" />
                    <div className="aspect-video rounded-xl bg-muted/50" />
                </div> */}
                {
                    title || rightContent ? 

                    <div className="flex items-center justify-between">
                    {
                        title ?
                            <h1 className="text-xl text-gray-800 mt-4 ml-4 font-semibold">{title}</h1> : <div />
                    }
                    {rightContent}
                </div> : null
                }
                <div className="min-h-[100vh] flex-1  md:min-h-min" >
                    {children}
                </div>
            </div>
        </>
    )

}