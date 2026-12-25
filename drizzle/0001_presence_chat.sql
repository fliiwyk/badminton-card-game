ALTER TABLE `matches` ADD `host_seen` integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `matches` ADD `guest_seen` integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `matches` ADD `messages` text DEFAULT '[]' NOT NULL;
--> statement-breakpoint
UPDATE matches SET host_seen=unixepoch()*1000, guest_seen=unixepoch()*1000 WHERE status='live';
