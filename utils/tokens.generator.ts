import jwt from "jsonwebtoken";

export const accessTokenGenerate = (payload: object) => {
    return jwt.sign(payload, process.env.SECRET_KEY as string, { expiresIn: "20m" });
};

export const refreshTokenGenerate = (payload: object) => {
    return jwt.sign(payload, process.env.REFRESH_SECRET_KEY as string, { expiresIn: "7d" });
};
