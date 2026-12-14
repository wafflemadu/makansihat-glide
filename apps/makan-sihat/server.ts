import { Hono } from "hono";
import { neon, types } from "@neondatabase/serverless";
import { auth } from "./auth";

types.setTypeParser(types.builtins.NUMERIC, (v) => Number(v));
types.setTypeParser(types.builtins.INT8, (v) => Number(v));
types.setTypeParser(types.builtins.DATE, (v) => v);

type Env = { DATABASE_URL: string };
const app = new Hono<{ Bindings: Env }>();

// Foods are shared by everyone. Food values are edited by the team in the Data tab; the app only reads them.
app.get("/app-api/foods", async (c) => {
	const sql = neon(c.env.DATABASE_URL);
	return c.json(await sql`SELECT "id"::text AS "id", "name", "name_bm" AS "nameBm", "portion", "grams", "calories", "sodium_mg" AS "sodiumMg", "sugar_g" AS "sugarG", "sat_fat_g" AS "satFatG", "total_fat_g" AS "totalFatG", "carbs_g" AS "carbsG", "share", "share_diabetes" AS "shareDiabetes", "photo", "portion_bm" AS "portionBm", "better_for" AS "betterFor", "description", "description_bm" AS "descriptionBm" FROM "foods" ORDER BY "id" ASC`);
});

// Rate MakanSihat: one row per answer, stamped with the signed-in user.
app.post("/app-api/feedback", async (c) => {
	const user = auth(c).user();
	if (!user) return c.json({ error: "no user" }, 200);
	const b = await c.req.json();
	const stars = (v: unknown) => Math.min(5, Math.max(1, Math.round(Number(v) || 0)));
	const sql = neon(c.env.DATABASE_URL);
	const [row] = await sql`INSERT INTO "feedback" ("user_id", "user_email", "overall", "easy", "useful", "comment") VALUES (${user.id}, ${user.email}, ${stars(b.overall)}, ${stars(b.easy)}, ${stars(b.useful)}, ${typeof b.comment === "string" ? b.comment.slice(0, 1000) : null}) RETURNING "id"::text AS "id"`;
	return c.json(row, 201);
});

// Meals and profiles belong to the signed-in user: every read is scoped by user.id and every write stamps it.
// A request with no signed-in user sees nothing and writes nothing.
app.get("/app-api/meals", async (c) => {
	const user = auth(c).user();
	if (!user) return c.json([]);
	const sql = neon(c.env.DATABASE_URL);
	return c.json(await sql`SELECT "id"::text AS "id", "user_email" AS "userEmail", "food", "portion", "meal_type" AS "mealType", "date", "result" FROM "meals" WHERE "user_id" = ${user.id} ORDER BY "id" DESC`);
});
app.post("/app-api/meals", async (c) => {
	const user = auth(c).user();
	if (!user) return c.json({ error: "no user" }, 200);
	const b = await c.req.json();
	const sql = neon(c.env.DATABASE_URL);
	const [row] = await sql`INSERT INTO "meals" ("user_id", "user_email", "food", "portion", "meal_type", "date", "result") VALUES (${user.id}, ${user.email}, ${b.food ?? null}, ${b.portion === "" ? null : b.portion ?? null}, ${b.mealType === "" ? null : b.mealType ?? null}, ${b.date === "" ? null : b.date ?? null}, ${b.result === "" ? null : b.result ?? null}) RETURNING "id"::text AS "id", "user_email" AS "userEmail", "food", "portion", "meal_type" AS "mealType", "date", "result"`;
	return c.json(row, 201);
});
app.patch("/app-api/meals/:id", async (c) => {
	const user = auth(c).user();
	if (!user) return c.json({ error: "not found" }, 404);
	const b = await c.req.json();
	const sql = neon(c.env.DATABASE_URL);
	const [row] = await sql`UPDATE "meals" SET "food" = CASE WHEN ${"food" in b} THEN ${b.food ?? null} ELSE "food" END, "portion" = CASE WHEN ${"portion" in b} THEN ${b.portion === "" ? null : b.portion ?? null} ELSE "portion" END, "meal_type" = CASE WHEN ${"mealType" in b} THEN ${b.mealType === "" ? null : b.mealType ?? null} ELSE "meal_type" END, "date" = CASE WHEN ${"date" in b} THEN ${b.date === "" ? null : b.date ?? null} ELSE "date" END, "result" = CASE WHEN ${"result" in b} THEN ${b.result === "" ? null : b.result ?? null} ELSE "result" END WHERE "id" = ${c.req.param("id")}::bigint AND "user_id" = ${user.id} RETURNING "id"::text AS "id", "user_email" AS "userEmail", "food", "portion", "meal_type" AS "mealType", "date", "result"`;
	return row ? c.json(row) : c.json({ error: "not found" }, 404);
});
app.delete("/app-api/meals/:id", async (c) => {
	const user = auth(c).user();
	if (!user) return c.body(null, 204);
	const sql = neon(c.env.DATABASE_URL);
	await sql`DELETE FROM "meals" WHERE "id" = ${c.req.param("id")}::bigint AND "user_id" = ${user.id}`;
	return c.body(null, 204);
});

app.get("/app-api/profiles", async (c) => {
	const user = auth(c).user();
	if (!user) return c.json([]);
	const sql = neon(c.env.DATABASE_URL);
	return c.json(await sql`SELECT "id"::text AS "id", "email", "name", "age", "high_blood_pressure" AS "highBloodPressure", "diabetes", "high_cholesterol" AS "highCholesterol", "none_or_not_sure" AS "noneOrNotSure" FROM "profiles" WHERE "user_id" = ${user.id} ORDER BY "id" DESC LIMIT 1`);
});
app.post("/app-api/profiles", async (c) => {
	const user = auth(c).user();
	if (!user) return c.json({ error: "no user" }, 200);
	const b = await c.req.json();
	const sql = neon(c.env.DATABASE_URL);
	const [row] = await sql`INSERT INTO "profiles" ("user_id", "email", "name", "age", "high_blood_pressure", "diabetes", "high_cholesterol", "none_or_not_sure") VALUES (${user.id}, ${user.email}, ${b.name ?? null}, ${b.age === "" ? null : b.age ?? null}, ${b.highBloodPressure ?? false}, ${b.diabetes ?? false}, ${b.highCholesterol ?? false}, ${b.noneOrNotSure ?? false}) RETURNING "id"::text AS "id", "email", "name", "age", "high_blood_pressure" AS "highBloodPressure", "diabetes", "high_cholesterol" AS "highCholesterol", "none_or_not_sure" AS "noneOrNotSure"`;
	return c.json(row, 201);
});
app.patch("/app-api/profiles/:id", async (c) => {
	const user = auth(c).user();
	if (!user) return c.json({ error: "not found" }, 404);
	const b = await c.req.json();
	const sql = neon(c.env.DATABASE_URL);
	const [row] = await sql`UPDATE "profiles" SET "name" = CASE WHEN ${"name" in b} THEN ${b.name ?? null} ELSE "name" END, "age" = CASE WHEN ${"age" in b} THEN ${b.age === "" ? null : b.age ?? null} ELSE "age" END, "high_blood_pressure" = CASE WHEN ${"highBloodPressure" in b} THEN ${b.highBloodPressure ?? false} ELSE "high_blood_pressure" END, "diabetes" = CASE WHEN ${"diabetes" in b} THEN ${b.diabetes ?? false} ELSE "diabetes" END, "high_cholesterol" = CASE WHEN ${"highCholesterol" in b} THEN ${b.highCholesterol ?? false} ELSE "high_cholesterol" END, "none_or_not_sure" = CASE WHEN ${"noneOrNotSure" in b} THEN ${b.noneOrNotSure ?? false} ELSE "none_or_not_sure" END WHERE "id" = ${c.req.param("id")}::bigint AND "user_id" = ${user.id} RETURNING "id"::text AS "id", "email", "name", "age", "high_blood_pressure" AS "highBloodPressure", "diabetes", "high_cholesterol" AS "highCholesterol", "none_or_not_sure" AS "noneOrNotSure"`;
	return row ? c.json(row) : c.json({ error: "not found" }, 404);
});
app.delete("/app-api/profiles/:id", async (c) => {
	const user = auth(c).user();
	if (!user) return c.body(null, 204);
	const sql = neon(c.env.DATABASE_URL);
	await sql`DELETE FROM "profiles" WHERE "id" = ${c.req.param("id")}::bigint AND "user_id" = ${user.id}`;
	return c.body(null, 204);
});

export default app;
