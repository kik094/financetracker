import useCurrentUser from "../hooks/useCurrentUser";
import useLogout from "../hooks/useLogout.ts";
import useCategories from "../hooks/useCategories.ts";
import { AddCategoryForm } from "../components/AddCategoryForm.tsx";
import { CategoryItem } from "../components/CategoryItem.tsx";

const DashboardPage = () => {
  const { data: user, isLoading } = useCurrentUser();
  const logout = useLogout();
  const { data: categories, error } = useCategories();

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

      <section className="mt-6">
        <h2 className="mb-2 text-lg font-semibold">Categories</h2>
        <AddCategoryForm />

        {isLoading && <p>Loading categories...</p>}
        {error && <p className="text-red-600">{error.message}</p>}

        <ul className="space-y-1">
          {categories?.map((category) => (
            <CategoryItem key={category.id} category={category} />
          ))}
        </ul>
      </section>
    </div>
  );
};

export default DashboardPage;
