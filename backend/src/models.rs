use serde::{Deserialize, Serialize};
use uuid::Uuid;
use chrono::NaiveDateTime;

#[derive(Serialize, Deserialize)]
pub struct Certificate {
    pub id: Uuid,
    pub subject: String,
    pub issuer: String,
    pub expiration: NaiveDateTime,
    pub san_entries: Vec<String>,
}

#[derive(Deserialize)]
pub struct CreateCertificate {
    pub subject: String,
    pub issuer: String,
    pub expiration: NaiveDateTime,
    pub san_entries: Vec<String>,
}