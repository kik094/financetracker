import { request } from "./request";
import type { Category, CategoryType } from "../types/category";

type CategoriesResponse = {
  categories: Category[];
};

type CreateCategoryRequest = {
  name: string;
  type: CategoryType;
};

type CategoryResponse = {
  category: Category;
};

type RenameCategoryRequest = {
  id: string;
  name: string;
};

export const getCategories = async () => {
  const result = await request<CategoriesResponse>("/categories");

  return result.categories;
};

export const createCategory = async (data: CreateCategoryRequest) => {
  const result = await request<CategoryResponse>("/categories", {
    method: "POST",
    body: data,
  });

  return result.category;
};

export const deleteCategory = async (id: string) => {
  await request<void>(`/categories/${id}`, { method: "DELETE" });
};

export const renameCategory = async ({ id, name }: RenameCategoryRequest) => {
  const result = await request<CategoryResponse>(`/categories/${id}`, {
    method: "PATCH",
    body: { name },
  });

  return result.category;
};
