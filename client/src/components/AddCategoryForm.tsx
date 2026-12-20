import { useState } from "react";
import useCreateCategory from "../hooks/useCreateCategory";
import type { CategoryType } from "../types/category";

export const AddCategoryForm = () => {
  const [name, setName] = useState("");
  const [type, setType] = useState<CategoryType>("expense");

  const createCategory = useCreateCategory();

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    createCategory.mutate({ name, type }, { onSuccess: () => setName("") });
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4 space-y-2">
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="New category"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
          maxLength={50}
          className="flex-1 rounded border px-3 py-2"
        />

        <select
          value={type}
          onChange={(event) => setType(event.target.value as CategoryType)}
          className="rounded border px-3 py-2"
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>

        <button
          type="submit"
          disabled={createCategory.isPending}
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          Add
        </button>
      </div>

      {createCategory.error && (
        <p className="text-sm text-red-600">{createCategory.error.message}</p>
      )}
    </form>
  );
};
