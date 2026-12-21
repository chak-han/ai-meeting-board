ALTER TABLE task ADD COLUMN board_id BIGINT;

UPDATE task SET board_id = (SELECT MIN(id) FROM board);

ALTER TABLE task ALTER COLUMN board_id SET NOT NULL;

ALTER TABLE task
    ADD CONSTRAINT fk_task_board FOREIGN KEY (board_id) REFERENCES board (id);