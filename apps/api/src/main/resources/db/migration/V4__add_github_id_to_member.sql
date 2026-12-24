ALTER TABLE member
    ADD COLUMN github_id BIGINT NOT NULL;

ALTER TABLE member
    ADD CONSTRAINT uk_member_github_id UNIQUE (github_id);