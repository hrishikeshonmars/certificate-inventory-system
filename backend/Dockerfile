# Build stage
FROM rust:latest AS builder

WORKDIR /app

COPY . .

ENV SQLX_OFFLINE=true

RUN cargo build --release


# Runtime stage
FROM debian:bookworm-slim

WORKDIR /app

COPY --from=builder /app/target/release/cert_service .

ENV SQLX_OFFLINE=true

EXPOSE 3000

CMD ["./cert_service"]