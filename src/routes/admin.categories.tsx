import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute('/admin/categories')({
  component: AdminCategoriesPage,
});

function AdminCategoriesPage() {
  return (
    <div className="animate-[fade-in_0.3s_ease-out]">
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-display font-bold text-3xl text-gray-800">Categories</h1>
        { 'Categories' !== 'Dashboard' && (
          <button className="bg-[color:var(--color-rose)] text-white px-5 py-2 rounded-lg font-medium shadow-sm hover:bg-[color:var(--color-rose-light)] transition-colors">
            + Create New
          </button>
        )}
      </div>
      
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center min-h-[400px] flex flex-col items-center justify-center">
        <div className="size-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
          <span className="text-4xl text-gray-300">🏗️</span>
        </div>
        <h2 className="text-2xl font-display font-bold text-gray-700 mb-2">Categories Management Module</h2>
        <p className="text-gray-500 max-w-md mx-auto">This module is part of the admin panel structure. It will feature data tables, CRUD forms, and reporting specific to categories.</p>
        <button className="mt-6 bg-[color:var(--color-rose)] text-white px-6 py-2 rounded-full font-serif font-semibold tracking-widest text-sm uppercase">Add New Categorie</button>
      </div>
    
    </div>
  );
}
