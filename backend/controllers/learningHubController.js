import Resource from "../models/Resource.js";

export async function getLearningHubReferences(_req, res) {
  try {
    const rows = await Resource.find({
      status: "published",
      hubReference: { $type: "string", $ne: "" },
    }).select("title description category hubReference").sort({ updatedAt: -1, _id: 1 }).limit(100).maxTimeMS(3000).lean();
    const references = rows
      .filter(({ title, hubReference }) => title?.trim() && /^[a-z][a-z0-9-]{0,39}$/.test(hubReference))
      .map(({ _id, title, description, category, hubReference }) => ({
        id: String(_id), title: title.trim().slice(0, 120), description: (description ?? "").trim().slice(0, 300),
        category, reference: hubReference,
      }));
    res.json({ references });
  } catch {
    res.status(503).json({ message: "Learning references are temporarily unavailable." });
  }
}
