import { useAuth } from "~/context/auth/context";

export const ProtectedRoutes = ({
  children,
  permissions,
  roleAllowed,
}: {
  children: React.ReactNode;
  permissions: string[];
  roleAllowed?: string[];
}) => {
  const { accountType, accountUser } = useAuth();
  const isAuthorized = permissions.includes(accountType);
  const isRoleAllowed = roleAllowed?.includes(accountUser?.role);
  return isAuthorized ? (
    roleAllowed?.length ? (
      isRoleAllowed ? (
        <div className="flex-1">{children}</div>
      ) : (
        <Unauthorized />
      )
    ) : (
      <div className="flex-1">{children}</div>
    )
  ) : (
    <Unauthorized />
  );
};

export const Unauthorized = () => {
  return (
    <div className="flex h-[100vh] md:min-h-min  items-center justify-center text-red-500 text-center">
      <img
        src="unauthorized.webp"
        alt="Unauthorized : You don't have permission to access this page"
        className="w-1/3"
      />
    </div>
  );
};
