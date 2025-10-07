import { registerAs } from '@nestjs/config';
import { Env } from './schema';

export default registerAs('app', (): Env => {
  // This function will be overridden by ConfigModule's validate
  // We simply cast process.env here to keep typing consistent
  return process.env as unknown as Env;
});
