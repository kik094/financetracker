import { useState } from "react";
import { useDeleteCategory } from "../hooks/useDeleteCategory";
import { useRenameCategory } from "../hooks/useRenameCategory";
import type { Category } from "../types/category";

type CategoryItemProps = {
  category: Category;
};

export const CategoryItem = ({ category }: CategoryItemProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(category.name);

  const deleteCategory = useDeleteCategory();
  const renameCategory = useRenameCategory();

  const handleDelete = () => {
    if (window.confirm(`Delete "${category.name}"?`)) {
      deleteCategory.mutate(category.id);
    }
  };

  const startEditing = () => {
    setName(category.name);
    renameCategory.reset();
    setIsEditing(true);
  };

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    renameCategory.mutate(
      { id: category.id, name },
      { onSuccess: () => setIsEditing(false) },
    );
  };

  if (isEditing) {
    return (
      <li className="rounded border px-3 py-2">
        <form onSubmit={handleSave} className="flex items-center gap-2">
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            autoFocus
            className="flex-1 rounded border px-2 py-1"
          />
          <button
            type="submit"
            disabled={renameCategory.isPending}
            className="text-sm text-blue-600 hover:underline disabled:opacity-50"
          >
            {renameCategory.isPending ? "Saving..." : "Save"}
          </button>
          <button
            type="button"
            onClick={() => setIsEditing(false)}
            className="text-sm text-gray-500 hover:underline"
          >
            Cancel
          </button>
        </form>

        {renameCategory.error && (
          <p className="mt-1 text-sm text-red-600">
            {renameCategory.error.message}
          </p>
        )}
      </li>
    );
  }

  return (
    <li className="rounded border px-3 py-2">
      <div className="flex items-center justify-between">
        <span>{category.name}</span>

        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-500">{category.type}</span>
          <button
            onClick={startEditing}
            className="text-sm text-blue-600 hover:underline"
          >
            Edit
          </button>
          <button
            onClick={handleDelete}
            disabled={deleteCategory.isPending}
            className="text-sm text-red-600 hover:underline disabled:opacity-50"
          >
            {deleteCategory.isPending ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>

      {deleteCategory.error && (
        <p className="mt-1 text-sm text-red-600">
          {deleteCategory.error.message}
        </p>
      )}
    </li>
  );
};
