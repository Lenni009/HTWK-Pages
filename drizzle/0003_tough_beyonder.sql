ALTER TABLE `projects` ADD `created_at` integer DEFAULT (unixepoch()) NOT NULL;--> statement-breakpoint
ALTER TABLE `projects` ADD `updated_at` integer DEFAULT (unixepoch()) NOT NULL;