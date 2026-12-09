const API_URLS = {
    local: "http://localhost:3000",
    production: "https://blogsphere-backend-ckn4.onrender.com"
};

// Change this value depending on where you want to run the app.
const ACTIVE_ENV = "production";

const API_URL = API_URLS[ACTIVE_ENV];

export default API_URL;