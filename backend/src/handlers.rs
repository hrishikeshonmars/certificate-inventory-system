use axum::{Json, extract::{Extension, Path}, http::StatusCode};
use uuid::Uuid;
use sqlx::PgPool;

use crate::models::{Certificate, CreateCertificate};

pub async fn create_certificate(
    Extension(pool): Extension<PgPool>,
    Json(payload): Json<CreateCertificate>,
) -> Json<Certificate> {

    let id = Uuid::new_v4();

    sqlx::query!(
    "INSERT INTO certificates (id, subject, issuer, expiration, san_entries)
     VALUES ($1,$2,$3,$4,$5)",
    id,
    payload.subject,
    payload.issuer,
    payload.expiration,
    &payload.san_entries
)
.execute(&pool)
.await
.unwrap();
    Json(Certificate {
    id,
    subject: payload.subject,
    issuer: payload.issuer,
    expiration: payload.expiration,
    san_entries: payload.san_entries,
})
}


pub async fn get_certificate(
    Path(id): Path<Uuid>,
    Extension(pool): Extension<PgPool>,
) -> Result<Json<Certificate>, StatusCode> {

    let record = sqlx::query!(
        "SELECT id, subject, issuer, expiration, san_entries FROM certificates WHERE id = $1",
        id
    )
    .fetch_optional(&pool)
    .await
    .map_err(|_| StatusCode::INTERNAL_SERVER_ERROR)?;

    match record {
        Some(r) => Ok(Json(Certificate {
            id: r.id,
            subject: r.subject,
            issuer: r.issuer,
            expiration: r.expiration,
            san_entries: r.san_entries.unwrap_or_default(),
        })),
        None => Err(StatusCode::NOT_FOUND),
    }
}

pub async fn list_certificates(
    Extension(pool): Extension<PgPool>,
) -> Json<Vec<Certificate>> {

    let records = sqlx::query!(
        "SELECT id, subject, issuer, expiration, san_entries FROM certificates"
    )
    .fetch_all(&pool)
    .await
    .unwrap();

    let certs = records
        .into_iter()
        .map(|r| Certificate {
            id: r.id,
            subject: r.subject,
            issuer: r.issuer,
            expiration: r.expiration,
            san_entries: r.san_entries.unwrap_or_default(),
        })
        .collect();

    Json(certs)
}