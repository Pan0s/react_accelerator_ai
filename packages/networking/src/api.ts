import { z } from 'zod';
import { api } from './apiClient';

export const UserSchema = z.object({
  id: z.string(),
  email: z.string().email(),
});
export type User = z.infer<typeof UserSchema>;

export async function getMe(): Promise<User> {
  const res = await api.get('/me');
  return UserSchema.parse(res.data);
}
