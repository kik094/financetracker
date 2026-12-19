import useCurrentUser from "../hooks/useCurrentUser";
import useLogout from "../hooks/useLogout.ts";

const DashboardPage = () => {
  const { data: user, isLoading } = useCurrentUser();
  const logout = useLogout();

  if (isLoading) {
    return <p className="p-6">Loading...</p>;
  }

  return (
    <div className="p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Hi, {user?.name}</h1>
        <button
          onClick={logout}
          className="rounded border px-3 py-1 hover:bg-gray-100"
        >
          Log out
        </button>
      </div>
    </div>
  );
};

export default DashboardPage;
