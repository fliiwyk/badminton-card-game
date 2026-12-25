CREATE TABLE `matches` (
	`code` text PRIMARY KEY NOT NULL,
	`host` text NOT NULL,
	`guest` text,
	`host_key` text NOT NULL,
	`guest_key` text,
	`hidden` integer NOT NULL,
	`goal` integer NOT NULL,
	`updated` integer NOT NULL,
	`status` text NOT NULL,
	`revision` integer NOT NULL,
	`ready` integer NOT NULL,
	`data` text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `matches_host_key_unique` ON `matches` (`host_key`);--> statement-breakpoint
CREATE INDEX `match_list` ON `matches` (`hidden`,`status`,`updated`);--> statement-breakpoint
CREATE INDEX `match_age` ON `matches` (`updated`);