import { createFileRoute } from '@tanstack/react-router';
import { PageContainer } from '~/components/page-container';
import { useAuth } from '~/context/auth/context';

export const Route = createFileRoute('/_app/')({
  component: RouteComponent,
})

function RouteComponent() {
  const { user } = useAuth();
  // console.log(user)
  return (
    <PageContainer title="Home">
      <div className="p-10">
        <h1 className="text-2xl font-bold mb-4">Hi {user.account.name}, </h1>
        <div className="p-4">Welcome to Bharat Solar Planet Lead Management System</div>
      </div>
    </PageContainer>
  );
}
