# MongoDB Atlas Vector Search Setup

This project uses **MongoDB Atlas** with **Mongoose** as its primary persistence layer and utilizes **Atlas Vector Search** to perform semantic similarity queries over candidate resumes.

---

## 1. Connection String

Ensure `MONGODB_URI` is populated in your `.env.local`:

```bash
MONGODB_URI="mongodb+srv://<username>:<password>@cluster0.uaskp4z.mongodb.net/interviewforge?retryWrites=true&w=majority"
```

*Note: Special characters in passwords (such as `@`) must be URL percent-encoded (e.g. `@` becomes `%40`).*

---

## 2. Atlas Vector Search Index Configuration

To enable vector grounding for the Question Planner and Interviewer agents, configure an Atlas Search Index on the `resumes` collection:

1. Navigate to your **MongoDB Atlas Dashboard**.
2. Select your Cluster -> **Atlas Search** tab (or **Search Indexes**).
3. Click **Create Search Index** -> Select **JSON Editor**.
4. Choose the Database: `interviewforge` and Collection: `resumes`.
5. Name the index: `vector_index`.
6. Paste the following configuration:

```json
{
  "fields": [
    {
      "type": "vector",
      "path": "chunks.embedding",
      "numDimensions": 1536,
      "similarity": "cosine"
    }
  ]
}
```

7. Click **Create Search Index**. It will transition from *Building* to *Active* within 1-2 minutes.

---

## 3. Querying Vector Embeddings in Mongoose

When searching for resume chunks matching a specific interview topic or job description, execute a `$vectorSearch` aggregation:

```typescript
import { Resume } from "@/lib/db/models";

export async function findRelevantResumeChunks(
  userId: string,
  queryVector: number[],
  limit = 4
) {
  return Resume.aggregate([
    {
      $vectorSearch: {
        index: "vector_index",
        path: "chunks.embedding",
        queryVector: queryVector,
        numCandidates: 20,
        limit: limit,
        filter: { userId: userId },
      },
    },
    {
      $project: {
        "chunks.chunkText": 1,
        "chunks.sectionType": 1,
        score: { $meta: "vectorSearchScore" },
      },
    },
  ]);
}
```
