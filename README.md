# Premier Card Co.

A fixed-price trading card storefront with a React/Vite frontend and Java/Spring Boot API.

## Local development

Requirements: Java 21+, Maven 3.9+, Node 20+.

Start the API:

```bash
mvn -pl backend spring-boot:run
```

Start the frontend in a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. The frontend uses `http://localhost:8080/api` when configured with:

```bash
cp frontend/.env.example frontend/.env
```

Without the API, the storefront automatically uses the same bundled demo inventory so the UI remains previewable.

## Production configuration

- `VITE_API_URL`: public API base URL used by the frontend.
- `PORT`: backend HTTP port (defaults to `8080`).
- `APP_ALLOWED_ORIGIN`: allowed frontend origin for CORS.

The current order endpoint validates the cart and calculates the server-side total. Payment processing, persistence, authentication, and AWS infrastructure are intentionally left for the next phase.
# premiercard
