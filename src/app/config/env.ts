import dotenv from "dotenv";

dotenv.config();

interface EnvConfig {
    PORT: number;
    USER: string;
    PASS: string;
    Node_ENV: 'development' | 'production'
}

const loadEnvVars = (): EnvConfig => {
    return {
        PORT: Number(process.env.PORT) || 3000,
        USER: process.env.DB_USER as string,
        PASS: process.env.PASS as string,
        Node_ENV: process.env.NODE_ENV as 'development' | 'production'
    }
}

export const envVars = loadEnvVars()