import express from "express";
import cors from "cors";
import morgan from "morgan";
import ConnectionDb from "./config/ConnectionDB.js";
import Envs from "./utils/Envs.js";
import Cartroute from "./routes/Cartroute.js";
import Whichlistroute from "./routes/Whichlistroute.js";
import startGrpcServer from "./grpc/grpcServer.js";
import healthRouter from "./health/health.routes.js";
// Swagger imports
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger.js";


const app = express();
const PORT = Envs.PORT;

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
const allowedOrigins = [
    "https://livefarmering.vercel.app",
    "http://localhost:5173",
    "http://localhost:3000",
];
app.use(cors({
    origin: (origin, callback) => callback(null, !origin || allowedOrigins.includes(origin)),
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With", "Accept", "Origin"],
}));
app.use(morgan("dev"));

app.get("/", (req, res) => {
    return res.status(200).json({ success: true, message: "Cart service running from app" })
})

// Swagger documentation
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// routes 
app.use("/api/auth/v3", Cartroute);
app.use("/api/auth/v3", Whichlistroute);


app.use("/health", healthRouter); // HEALTH (before all other routes)

ConnectionDb().then(() => {
    app.listen(PORT, () => {
        console.log(`Cart service is running http://localhost:${PORT}`)
        console.log(`Swagger Docs: http://localhost:${PORT}/api-docs`)
    })
    // gRPC server (used by the payment / order service)
    startGrpcServer();
}) // reload

    .catch((error) => {
        console.log("cart service failed to start")
        process.exit(1);
    })