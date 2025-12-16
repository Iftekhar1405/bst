import { Outlet, createRootRoute } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import { NuqsAdapter } from 'nuqs/adapters/react'
import { Toaster } from 'sonner'
import { ModeProvider } from '~/app-sidebar/mode'
import { Loader } from '~/components/loader'
import { AuthProvider } from '~/context/auth'
import NotFoundComp from '~/features/not-found'




export const Route = createRootRoute({
  component: () => (
    <>
      <div>
        <div className="fixed inset-0 z-[-1] p-2 flex flex-col items-center justify-center">
          <p><Loader /></p>
        </div>
      </div>

      <div className="bg-white overscroll-none">
        <NuqsAdapter>
          <Toaster />
          <AuthProvider>
            <ModeProvider>
              <Outlet />
            </ModeProvider>
          </AuthProvider>
        </NuqsAdapter>
      </div>
      <TanStackRouterDevtools position="bottom-right" />
    </>
  ),
  errorComponent: () => <div><NotFoundComp isError={true} /></div>,
})
