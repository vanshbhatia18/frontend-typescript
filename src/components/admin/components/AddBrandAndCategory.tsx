import React, { useState } from "react";
import { addBrand } from "../../../store/brand-slice";
import { addCategory } from "../../../store/category-slice";
import { useDispatch } from "react-redux";

interface FormValues {
  category: string;
  brand: string;
}

const initialValues: FormValues = { category: "", brand: "" };

export const AddBrandAndCategory: React.FC = () => {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Partial<FormValues>>({});
  const [success, setSuccess] = useState<string>("");
  const dispatch = useDispatch<any>();

  const validate = (v: FormValues) => {
    const errs: Partial<FormValues> = {};
    if (!v.category.trim()) errs.category = "Category is required";
    if (!v.brand.trim()) errs.brand = "Brand is required";
    return errs;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setSuccess("");
  };

  // If you prefer only event param → use (e)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const errs = validate(values);
    if (Object.keys(errs).length) {
      setErrors(errs);
      setSuccess("");
      return;
    }

    try {
      // Optional: unwrap if async thunk
      await dispatch(addBrand({ name: values.brand })).unwrap();
      await dispatch(addCategory({ name: values.category })).unwrap();

      setSuccess("Category and Brand added!");
      setValues(initialValues);
      setErrors({});
    } catch (error) {
      setSuccess("");
      alert("Error: Could not add category/brand");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-200 flex items-center justify-center">
      <form
        className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 space-y-6"
        onSubmit={handleSubmit}
      >
        <h2 className="text-2xl font-bold mb-6 text-blue-950">
          Add Category & Brand
        </h2>

        {/* Category */}
        <div>
          <label className="block text-sm font-semibold mb-1 text-gray-800" htmlFor="category">
            Category
          </label>
          <input
            className={`w-full rounded-lg p-3 border ${errors.category ? "border-red-400" : "border-gray-300"
              } focus:border-blue-500 focus:ring focus:ring-blue-100 outline-none`}
            type="text"
            id="category"
            name="category"
            placeholder="e.g. Electronics"
            value={values.category}
            onChange={handleChange}
          />
          {errors.category && <p className="text-xs text-red-600 mt-1">{errors.category}</p>}
        </div>

        {/* Brand */}
        <div>
          <label className="block text-sm font-semibold mb-1 text-gray-800" htmlFor="brand">
            Brand
          </label>
          <input
            className={`w-full rounded-lg p-3 border ${errors.brand ? "border-red-400" : "border-gray-300"
              } focus:border-blue-500 focus:ring focus:ring-blue-100 outline-none`}
            type="text"
            id="brand"
            name="brand"
            placeholder="e.g. Samsung"
            value={values.brand}
            onChange={handleChange}
          />
          {errors.brand && <p className="text-xs text-red-600 mt-1">{errors.brand}</p>}
        </div>

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition duration-150"
        >
          Add Category & Brand
        </button>

        {success && (
          <div className="bg-green-50 border border-green-300 text-green-700 rounded mt-4 p-3 text-center text-sm font-semibold">
            {success}
          </div>
        )}
      </form>
    </div>
  );
};

export default AddBrandAndCategory;
