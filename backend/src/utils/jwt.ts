import jwt, { Secret, SignOptions } from 'jsonwebtoken';

const JWT_SECRET: Secret = (process.env.JWT_SECRET || 'dev_secret_change_me') as Secret;

export interface JwtPayload {
  userId: string;
  role: 'USER' | 'MERCHANT';
}

export function signToken(
  payload: JwtPayload,
  expiresIn: SignOptions['expiresIn'] = '7d' as any
) {
  const options: SignOptions = {};
  (options as any).expiresIn = expiresIn;
  return jwt.sign(payload, JWT_SECRET, options);
}

export function verifyToken(token: string): JwtPayload {
  return jwt.verify(token, JWT_SECRET) as JwtPayload;
}
