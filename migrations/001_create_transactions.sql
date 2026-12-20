CREATE TABLE transactions (
    id UUID PRIMARY KEY,

    sender_id TEXT NOT NULL,

    recipient_id TEXT NOT NULL,

    amount BIGINT NOT NULL
        CHECK (
          amount > 0
          AND amount <= 9007199254740991
        ),

    currency VARCHAR(3) NOT NULL
        CHECK (currency ~ '^[A-Z]{3}$'),

    status TEXT NOT NULL DEFAULT 'pending'
        CHECK (
          status IN ('pending', 'successful', 'failed')
        ),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);