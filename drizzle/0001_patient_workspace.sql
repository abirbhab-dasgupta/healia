CREATE TABLE "workspace_event" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"owner" text NOT NULL,
	"doc_id" uuid,
	"entry_id" uuid,
	"action" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "patient_document" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"owner" text NOT NULL,
	"name" text NOT NULL,
	"category" text NOT NULL,
	"mime" text NOT NULL,
	"size" integer NOT NULL,
	"status" text NOT NULL,
	"error" text,
	"digest" text,
	"lease" uuid,
	"pages" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"entries" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "patient" (
	"owner" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"language" text NOT NULL,
	"contact" text NOT NULL
);
--> statement-breakpoint
ALTER TABLE "workspace_event" ADD CONSTRAINT "workspace_event_owner_user_id_fk" FOREIGN KEY ("owner") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "patient_document" ADD CONSTRAINT "patient_document_owner_user_id_fk" FOREIGN KEY ("owner") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "patient" ADD CONSTRAINT "patient_owner_user_id_fk" FOREIGN KEY ("owner") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "workspace_event_owner_time" ON "workspace_event" USING btree ("owner","created_at");--> statement-breakpoint
CREATE INDEX "patient_doc_owner" ON "patient_document" USING btree ("owner");--> statement-breakpoint
CREATE UNIQUE INDEX "patient_doc_digest" ON "patient_document" USING btree ("owner","digest");