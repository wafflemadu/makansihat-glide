// MakanSihat data: each hook reads or changes one table of the project database.
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { session } from "../auth";

/** The signed-in person's email. Meals and profiles from the server are already only theirs. */
export function useMyEmail(): string {
	const { data } = useQuery({ queryKey: ["me"], queryFn: () => session.get(), staleTime: 5 * 60 * 1000 });
	return data?.email ?? "";
}

export const TODAY = new Date().toISOString().slice(0, 10);

export interface Profile {
  id: string;
  email: string;
  name: string;
  age: number;
  highBloodPressure: boolean;
  diabetes: boolean;
  highCholesterol: boolean;
  noneOrNotSure: boolean;
}
export interface Food {
  id: string;
  name: string;
  nameBm: string;
  portion: string;
  grams: number;
  calories: number;
  sodiumMg: number;
  sugarG: number | null; // null = no data in the expert-review sources
  satFatG: number | null;
  totalFatG: number;
  carbsG: number;
  share: number;
  shareDiabetes: number;
  photo: string;
  portionBm: string | null;
  betterFor: string[];
  description: string | null;
  descriptionBm: string | null;
}
export interface Meal {
  id: string;
  userEmail: string;
  food: string;
  portion: number;
  mealType: "Breakfast" | "Lunch" | "Dinner" | "Snack";
  date: string;
  result: "Good" | "Eat less" | "Avoid";
}

function useRecords<T>(table: string): T[] {
	const { data } = useQuery({ queryKey: [table], queryFn: () => fetch(`/app-api/${table}`).then((r) => r.json()) });
	return (data as T[] | undefined) ?? [];
}

/** A write to one table's routes, then a refresh of that table's reads (the platform refreshes every read on its next change event too). */
function useWrite(table: string): (method: "POST" | "PATCH" | "DELETE", id: string | null, body?: unknown) => Promise<unknown> {
	const client = useQueryClient();
	return async (method, id, body) => {
		const r = await fetch(`/app-api/${table}${id === null ? "" : `/${encodeURIComponent(id)}`}`, {
			method,
			...(body === undefined ? {} : { headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }),
		});
		if (!r.ok) throw new Error(`${method} /app-api/${table} failed: ${r.status}`);
		await client.invalidateQueries({ queryKey: [table] });
		return r.status === 204 ? null : r.json();
	};
}

export function useFoods(): Food[] {
	// Same order as the food list in the Figma design and the Floot app (food id 1, 2, 3 ...).
	return [...useRecords<Food>("foods")].sort((a, b) => Number(a.id) - Number(b.id));
}
export function useCreateFood(): (input: Omit<Food, "id">) => Promise<Food> {
	const write = useWrite("foods");
	return (input) => write("POST", null, input) as Promise<Food>;
}
export function useUpdateFood(): (id: string, changes: Partial<Food>) => Promise<void> {
	const write = useWrite("foods");
	return async (id, changes) => {
		await write("PATCH", id, changes);
	};
}
export function useDeleteFood(): (id: string) => Promise<void> {
	const write = useWrite("foods");
	return async (id) => {
		await write("DELETE", id);
	};
}

export function useMeals(): Meal[] {
	return useRecords<Meal>("meals");
}
export function useCreateMeal(): (input: Omit<Meal, "id">) => Promise<Meal> {
	const write = useWrite("meals");
	return (input) => write("POST", null, input) as Promise<Meal>;
}
export function useUpdateMeal(): (id: string, changes: Partial<Meal>) => Promise<void> {
	const write = useWrite("meals");
	return async (id, changes) => {
		await write("PATCH", id, changes);
	};
}
export function useDeleteMeal(): (id: string) => Promise<void> {
	const write = useWrite("meals");
	return async (id) => {
		await write("DELETE", id);
	};
}

export function useSendFeedback(): (input: { overall: number; easy: number; useful: number; comment: string }) => Promise<unknown> {
	const write = useWrite("feedback");
	return (input) => write("POST", null, input);
}

/** True until the first answer for a table arrives (for loading skeletons). */
export function useLoading(table: string): boolean {
	const { isPending } = useQuery({ queryKey: [table], queryFn: () => fetch(`/app-api/${table}`).then((r) => r.json()) });
	return isPending;
}

export function useProfiles(): Profile[] {
	return useRecords<Profile>("profiles");
}
export function useCreateProfile(): (input: Omit<Profile, "id">) => Promise<Profile> {
	const write = useWrite("profiles");
	return (input) => write("POST", null, input) as Promise<Profile>;
}
export function useUpdateProfile(): (id: string, changes: Partial<Profile>) => Promise<void> {
	const write = useWrite("profiles");
	return async (id, changes) => {
		await write("PATCH", id, changes);
	};
}
export function useDeleteProfile(): (id: string) => Promise<void> {
	const write = useWrite("profiles");
	return async (id) => {
		await write("DELETE", id);
	};
}
