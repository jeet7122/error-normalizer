CREATE TABLE "error_analysis" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" text NOT NULL,
	"input_hash" text NOT NULL,
	"raw_stacktrace" text NOT NULL,
	"simple_actions" text NOT NULL,
	"action_steps" jsonb NOT NULL,
	"modified_code" jsonb DEFAULT 'null'::jsonb,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "error_user_idx" ON "error_analysis" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "error_hash_idx" ON "error_analysis" USING btree ("input_hash");