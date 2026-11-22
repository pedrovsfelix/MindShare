import jwt, { Secret, SignOptions } from "jsonwebtoken";

export type JwtPayload = {
  id: string;
  email: string;
};

export const signJwt = (payload: JwtPayload, expiresIn?: string) => {
  const secret: Secret = process.env.JWT_SECRET as unknown as Secret;
  if (!secret) throw new Error("JWT_SECRET não configurado!");
  const options: SignOptions = {};
  if (expiresIn) {
    options.expiresIn = expiresIn as unknown as NonNullable<
      SignOptions["expiresIn"]
    >;
  }
  return jwt.sign(payload, secret, options);
};

export const verifyJwt = (token: string) => {
  const secret: Secret = process.env.JWT_SECRET as unknown as Secret;
  if (!secret) throw new Error("JWT_SECRET não configurado!");
  return jwt.verify(token, secret) as JwtPayload;
};
