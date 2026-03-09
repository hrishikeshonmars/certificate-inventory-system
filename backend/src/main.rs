use axum::{
    routing::get,
    Router,
    Extension,
};

use std::net::SocketAddr;

mod db;
mod models;
mod handlers;

use handlers::{create_certificate, get_certificate, list_certificates};

#[tokio::main]
async fn main() {

    dotenv::dotenv().ok();

    let pool = db::connect_db().await;

    let app = Router::new()
        .route("/certificates", get(list_certificates).post(create_certificate))
        .route("/certificates/:id", get(get_certificate))
        .layer(Extension(pool));

    let addr = SocketAddr::from(([0,0,0,0],8443));

    println!("Server running on https://{}", addr);

    let config = axum_server::tls_rustls::RustlsConfig::from_pem_file(
        "cert.pem",
        "key.pem",
    )
    .await
    .unwrap();

    axum_server::bind_rustls(addr, config)
        .serve(app.into_make_service())
        .await
        .unwrap();
}