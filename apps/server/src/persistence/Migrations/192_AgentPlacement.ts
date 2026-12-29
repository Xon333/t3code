import * as Effect from "effect/Effect";
import * as SqlClient from "effect/sql/SqlClient";

export default Effect.gen(function* () {
  const sql = yield* SqlClient.SqlClient;
  yield* sql`CREATE TABLE agent_placements (
    request_key TEXT PRIMARY KEY,
    environment_id TEXT NOT NULL,
    project_id TEXT NOT NULL,
    base_commit TEXT
  )`;
});
