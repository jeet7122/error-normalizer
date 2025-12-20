import {
    pgTable,
    uuid,
    text,
    timestamp,
    jsonb,
    index
} from "drizzle-orm/pg-core"

export const errorAnalysis = pgTable(
    "error_analysis",
    {
        id: uuid("id").defaultRandom().primaryKey(),
        userId: text("user_id").notNull(),
        inputHash: text("input_hash").notNull(),
        rawStackTrace: text("raw_stacktrace").notNull(),
        simpleActions: text("simple_actions").notNull(),
        actionSteps: jsonb("action_steps").$type<string[]>().notNull(),
        modifiedCode: jsonb("modified_code")
            .$type<{ language: string; code: string } | null>()
            .default(null),
        createdAt: timestamp("created_at").defaultNow().notNull(),
    },
    (table) => ({
        userIdx: index("error_user_idx").on(table.userId),
        hashIdx: index("error_hash_idx").on(table.inputHash)
    })
)