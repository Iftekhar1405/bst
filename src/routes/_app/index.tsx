import { createFileRoute } from '@tanstack/react-router';
import { PageContainer } from '~/components/page-container';
import { useAuth } from '~/context/auth/context';

export const Route = createFileRoute('/_app/')({
  component: RouteComponent,
})

function RouteComponent() {
  const { user } = useAuth();

  return (
    <PageContainer title="Home">
      <div className="p-10">
        <h1 className="text-2xl font-bold mb-4">Welcome, {user?.name || 'User'}</h1>
        <div className="p-4">Lead Dashboard Coming Soon</div>
      </div>
    </PageContainer>
  );
}
