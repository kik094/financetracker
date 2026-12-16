import useCurrentUser from "../hooks/useCurrentUser";

const DashboardPage = () => {
  const { data: user, isLoading } = useCurrentUser();

  if (isLoading) {
    return <p className="p-6">Loading...</p>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Hi, {user?.name}</h1>
    </div>
  );
};

export default DashboardPage;
