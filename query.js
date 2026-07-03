import { allowedCollections } from "./schema.js";

const WRITE_OPERATIONS = /\.(?:insertOne|insertMany|updateOne|updateMany|replaceOne|deleteOne|deleteMany|findOneAndUpdate|findOneAndReplace|findOneAndDelete|bulkWrite|drop|createIndex|dropIndex|renameCollection)\s*\(/i;
const DANGEROUS_STAGES = /\$(?:out|merge|function|accumulator)\b/i;

export function cleanQuery(value) {
  if (typeof value !== "string") return "";

  return value
    .trim()
    .replace(/^```(?:javascript|js|mongodb|json)?\s*/i, "")
    .replace(/\s*```$/, "")
    .replace(/;\s*$/, "")
    .trim();
}

export function assertReadOnlyQuery(value) {
  const query = cleanQuery(value);
  if (!query) throw new Error("Gemini returned an empty query.");
  if (!query.startsWith("db.")) {
    throw new Error("Gemini did not return a Mongo shell query.");
  }
  if (WRITE_OPERATIONS.test(query) || DANGEROUS_STAGES.test(query)) {
    throw new Error("Only read-only MongoDB queries are allowed.");
  }

  const collection = query.match(/^db\.([A-Za-z0-9_]+)/)?.[1];
  if (!allowedCollections.includes(collection)) {
    throw new Error("Gemini selected a collection outside the provided schema.");
  }

  return query;
}
