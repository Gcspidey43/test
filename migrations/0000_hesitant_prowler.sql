CREATE TABLE "content" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"title" text NOT NULL,
	"description" text,
	"type" text NOT NULL,
	"category" text,
	"subject" text NOT NULL,
	"grade" text NOT NULL,
	"chapter" text,
	"class" text,
	"teacher" text,
	"file_path" text,
	"youtube_url" text,
	"access_level" text DEFAULT 'public',
	"tags" text[],
	"views" integer DEFAULT 0,
	"downloads" integer DEFAULT 0,
	"created_at" timestamp DEFAULT now(),
	"updated_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" varchar PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"username" text NOT NULL,
	"password" text NOT NULL,
	CONSTRAINT "users_username_unique" UNIQUE("username")
);
